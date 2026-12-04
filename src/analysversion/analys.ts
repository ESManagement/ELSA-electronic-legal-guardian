import { createHash } from 'node:crypto';
import type { Granskningslogg } from '../audit/granskningslogg.js';
import { harBeslutsratt, type Delegation } from '../arende/status.js';
import type { Aktor, IsoDatum, Kontrollresultat, Kontrollutfall } from '../domain/typer.js';
import { korKontroller, type Motorkorning, type Sammanstallning } from '../engine/kontroller.js';
import type { Granskningsparametrar, Redovisning } from '../engine/redovisning.js';
import { andraUppgift, type NyttUppgiftsvarde, type Uppgiftsandring, type Uppgiftsreferens } from './uppgifter.js';

/**
 * Analysversioner och analysstatus (krav VÖ-04 och VÖ-05).
 *
 * En analys är en serie versioner av samma redovisning. Varje omräkning skapar
 * en ny version; tidigare versioner ändras aldrig. Status sätts per version:
 * utkast → under granskning → godkänd. Bara den senaste versionen kan byta
 * status, och en godkänd version kan inte ändras. En ny ändring efter
 * godkännande ger en ny version i status utkast.
 */

export type Analysstatus = 'utkast' | 'under_granskning' | 'godkand';

export const ANALYSSTATUSTEXT: Record<Analysstatus, string> = {
  utkast: 'Utkast',
  under_granskning: 'Under granskning',
  godkand: 'Godkänd',
};

export type Versionsgrund = 'forsta_korning' | 'uppgiftsandring' | 'parameterandring';

export interface Statushandelse {
  fran: Analysstatus | null;
  till: Analysstatus;
  aktorId: string;
  tid: string;
  kommentar?: string;
}

export interface Analysversion {
  analysId: string;
  nummer: number;
  skapad: string;
  skapadAv: string;
  grund: Versionsgrund;
  motivering: string;
  /** Ändringar sedan föregående version. */
  andringar: Uppgiftsandring[];
  indata: Redovisning;
  parametrar: Granskningsparametrar;
  korning: Motorkorning;
  /** SHA-256 över indata och parametrar; visar att en export bygger på exakt denna version. */
  indataHash: string;
  status: Analysstatus;
  statushistorik: Statushandelse[];
  /** Avvikelser som godkännaren uttryckligen kvitterat, med motivering. */
  kvitteradeAvvikelser?: { nyckel: string; motivering: string }[];
}

/**
 * Kontroller vars avvikelse alltid blockerar godkännande. Samma kontroller som
 * granskningen klassar som kritiska (src/granskning/granskning.ts).
 */
export const KRITISKA_KONTROLLER: readonly string[] = ['K-KONTOBALANS', 'K-AGANDE', 'K-INTERN-OVERFORING'];

export interface Godkannandeinstallningar {
  /**
   * Fyra ögon: den som skapade versionen eller skickade den till granskning får
   * inte godkänna den. Förslag, inte beslutat av verksamheten (öppen fråga
   * om slutgodkännande).
   */
  fyraOgon: boolean;
}

export const STANDARD_GODKANNANDE: Godkannandeinstallningar = { fyraOgon: true };

export function resultatnyckel(r: Pick<Kontrollresultat, 'kontrollId' | 'avser'>): string {
  return `${r.kontrollId}|${r.avser ?? ''}`;
}

function nycklar(resultat: readonly Kontrollresultat[]): Map<string, Kontrollresultat> {
  const ut = new Map<string, Kontrollresultat>();
  const raknare = new Map<string, number>();
  for (const r of resultat) {
    const bas = resultatnyckel(r);
    const n = (raknare.get(bas) ?? 0) + 1;
    raknare.set(bas, n);
    ut.set(n === 1 ? bas : `${bas}#${n}`, r);
  }
  return ut;
}

function hashIndata(r: Redovisning, p: Granskningsparametrar): string {
  return createHash('sha256').update(JSON.stringify([r, p])).digest('hex');
}

// ---------------------------------------------------------------- jämförelse

export interface Kontrollskillnad {
  nyckel: string;
  kontrollId: string;
  avser?: string;
  fore: Kontrollutfall | null;
  efter: Kontrollutfall | null;
  foreBeskrivning?: string;
  efterBeskrivning?: string;
}

export interface Versionsjamforelse {
  fran: number;
  till: number;
  uppgiftsandringar: Uppgiftsandring[];
  parameterandringar: { parameter: string; fore: unknown; efter: unknown }[];
  /** Kontroller vars utfall eller beskrivning har ändrats, tillkommit eller försvunnit. */
  kontroller: Kontrollskillnad[];
  sammanstallning: { falt: keyof Sammanstallning; fore: number | null; efter: number | null }[];
  oforandradeKontroller: number;
}

export function jamforVersioner(a: Analysversion, b: Analysversion, mellanliggande: readonly Analysversion[] = []): Versionsjamforelse {
  const fore = nycklar(a.korning.resultat);
  const efter = nycklar(b.korning.resultat);
  const kontroller: Kontrollskillnad[] = [];
  let oforandrade = 0;
  for (const nyckel of new Set([...fore.keys(), ...efter.keys()])) {
    const f = fore.get(nyckel);
    const e = efter.get(nyckel);
    if (f && e && f.utfall === e.utfall && f.beskrivning === e.beskrivning) {
      oforandrade++;
      continue;
    }
    const k = (f ?? e)!;
    kontroller.push({
      nyckel,
      kontrollId: k.kontrollId,
      avser: k.avser,
      fore: f?.utfall ?? null,
      efter: e?.utfall ?? null,
      foreBeskrivning: f?.beskrivning,
      efterBeskrivning: e?.beskrivning,
    });
  }
  const parameterandringar = (Object.keys({ ...a.parametrar, ...b.parametrar }) as (keyof Granskningsparametrar)[])
    .filter((k) => a.parametrar[k] !== b.parametrar[k])
    .map((k) => ({ parameter: k, fore: a.parametrar[k], efter: b.parametrar[k] }));
  const sammanstallning = (Object.keys(a.korning.sammanstallning) as (keyof Sammanstallning)[])
    .filter((f) => a.korning.sammanstallning[f] !== b.korning.sammanstallning[f])
    .map((f) => ({ falt: f, fore: a.korning.sammanstallning[f], efter: b.korning.sammanstallning[f] }));
  const uppgiftsandringar = [...new Map([...mellanliggande, b].map((v) => [v.nummer, v])).values()].sort((x, y) => x.nummer - y.nummer).filter((v) => v.nummer > a.nummer && v.nummer <= b.nummer).flatMap((v) => v.andringar);
  return { fran: a.nummer, till: b.nummer, uppgiftsandringar, parameterandringar, kontroller, sammanstallning, oforandradeKontroller: oforandrade };
}

// ---------------------------------------------------------------- analysen

export type Godkannanderesultat = { ok: true } | { ok: false; hinder: string[] };

export class Analys {
  readonly #versioner: Analysversion[] = [];

  constructor(
    readonly id: string,
    redovisning: Redovisning,
    parametrar: Granskningsparametrar,
    aktor: Aktor,
    private readonly logg: Granskningslogg,
    private readonly klocka: () => Date = () => new Date(),
    readonly installningar: Godkannandeinstallningar = STANDARD_GODKANNANDE,
  ) {
    this.#skapaVersion(redovisning, parametrar, aktor, 'forsta_korning', 'Första körningen av redovisningsmotorn.', []);
  }

  get senaste(): Analysversion {
    return structuredClone(this.#versioner.at(-1)!);
  }

  version(nummer: number): Analysversion {
    const v = this.#versioner.find((x) => x.nummer === nummer);
    if (!v) throw new Error(`Version ${nummer} finns inte`);
    return structuredClone(v);
  }

  versioner(): Analysversion[] {
    return this.#versioner.map((v) => structuredClone(v));
  }

  /**
   * Ändrar en eller flera uppgifter och räknar om. Skapar en ny version.
   * Varje ändring kräver motivering och loggas för sig (VÖ-03).
   */
  andraUppgifter(
    andringar: readonly { referens: Uppgiftsreferens; nytt: NyttUppgiftsvarde; motivering: string }[],
    aktor: Aktor,
  ): Analysversion {
    if (andringar.length === 0) throw new Error('Inga ändringar angivna');
    const tid = this.klocka();
    let r = structuredClone(this.#versioner.at(-1)!.indata);
    const poster: Uppgiftsandring[] = [];
    for (const a of andringar) {
      const res = andraUppgift(r, a.referens, a.nytt, aktor, a.motivering, tid);
      r = res.redovisning;
      poster.push(res.andring);
    }
    const motivering = poster.map((p) => `${p.benamning}: ${p.motivering}`).join(' ');
    return this.#skapaVersion(r, this.#versioner.at(-1)!.parametrar, aktor, 'uppgiftsandring', motivering, poster);
  }

  /** Ändrar beslutade parametrar (t.ex. tolerans) och räknar om. Motivering krävs. */
  andraParametrar(nya: Partial<Granskningsparametrar>, aktor: Aktor, motivering: string): Analysversion {
    if (aktor.typ !== 'manniska') throw new Error('Bara en människa får ändra granskningsparametrar');
    if (!motivering.trim()) throw new Error('Ändrade parametrar kräver motivering');
    const senaste = this.#versioner.at(-1)!;
    const p = { ...senaste.parametrar, ...nya };
    return this.#skapaVersion(structuredClone(senaste.indata), p, aktor, 'parameterandring', motivering.trim(), []);
  }

  /** Jämför två versioner. Utan argument: senaste mot föregående. */
  jamfor(franNummer?: number, tillNummer?: number): Versionsjamforelse {
    const till = tillNummer ?? this.#versioner.at(-1)!.nummer;
    const fran = franNummer ?? till - 1;
    if (fran < 1) throw new Error('Det finns ingen tidigare version att jämföra med');
    return jamforVersioner(this.version(fran), this.version(till), this.#versioner);
  }

  skickaTillGranskning(aktor: Aktor, kommentar?: string): void {
    if (aktor.typ !== 'manniska') throw new Error('Bara en människa får skicka en analys till granskning');
    this.#bytStatus('utkast', 'under_granskning', aktor, kommentar);
  }

  /** Granskaren skickar tillbaka versionen till utkast, med skäl. */
  aterforTillUtkast(aktor: Aktor, skal: string): void {
    if (aktor.typ !== 'manniska') throw new Error('Bara en människa får återföra en analys');
    if (!skal.trim()) throw new Error('Återföring kräver skäl');
    this.#bytStatus('under_granskning', 'utkast', aktor, skal);
  }

  /** Vad som hindrar att senaste versionen godkänns av aktören. Ändrar ingenting. */
  godkannandehinder(
    aktor: Aktor,
    datum: IsoDatum,
    delegationer: readonly Delegation[],
    kvitteringar: readonly { nyckel: string; motivering: string }[] = [],
  ): string[] {
    const v = this.#versioner.at(-1)!;
    const hinder: string[] = [];
    if (v.status !== 'under_granskning') hinder.push(`Version ${v.nummer} har status "${ANALYSSTATUSTEXT[v.status]}". Bara en version under granskning kan godkännas.`);
    if (aktor.typ !== 'manniska') hinder.push('Bara en människa kan godkänna en analys.');
    else if (!harBeslutsratt(aktor, 'redovisningsgranskning', datum, delegationer)) {
      hinder.push(`${aktor.id} saknar giltig delegation för redovisningsgranskning ${datum} (G-02).`);
    }
    if (this.installningar.fyraOgon) {
      const skickadAv = [...v.statushistorik].reverse().find((h) => h.till === 'under_granskning')?.aktorId;
      if (aktor.id === v.skapadAv || aktor.id === skickadAv) {
        hinder.push('Fyra ögon: den som skapat versionen eller skickat den till granskning får inte godkänna den.');
      }
    }
    for (const [nyckel, r] of nycklar(v.korning.resultat)) {
      if (r.utfall === 'kan_inte_bedomas') {
        hinder.push(`${nyckel}: kontrollen kunde inte genomföras. ${r.beskrivning}`);
      } else if (r.utfall === 'avvikelse' && KRITISKA_KONTROLLER.includes(r.kontrollId)) {
        hinder.push(`${nyckel}: kritisk avvikelse. ${r.beskrivning}`);
      } else if (r.utfall === 'avvikelse') {
        const kv = kvitteringar.find((k) => k.nyckel === nyckel);
        if (!kv?.motivering.trim()) hinder.push(`${nyckel}: avvikelsen måste kvitteras med motivering. ${r.beskrivning}`);
      }
    }
    return hinder;
  }

  godkann(
    aktor: Aktor,
    datum: IsoDatum,
    delegationer: readonly Delegation[],
    kvitteringar: readonly { nyckel: string; motivering: string }[] = [],
  ): Godkannanderesultat {
    const hinder = this.godkannandehinder(aktor, datum, delegationer, kvitteringar);
    const v = this.#versioner.at(-1)!;
    if (hinder.length > 0) {
      this.logg.registrera(aktor, 'analys_godkannande_nekat', this.id, { version: v.nummer, hinder });
      return { ok: false, hinder };
    }
    const avvikande = new Set([...nycklar(v.korning.resultat)].filter(([, r]) => r.utfall === 'avvikelse').map(([n]) => n));
    v.kvitteradeAvvikelser = kvitteringar.filter((k) => avvikande.has(k.nyckel)).map((k) => ({ ...k }));
    this.#bytStatus('under_granskning', 'godkand', aktor, undefined, { kvitteradeAvvikelser: v.kvitteradeAvvikelser });
    return { ok: true };
  }

  #bytStatus(fran: Analysstatus, till: Analysstatus, aktor: Aktor, kommentar?: string, extra: Record<string, unknown> = {}): void {
    const v = this.#versioner.at(-1)!;
    if (v.status !== fran) throw new Error(`Version ${v.nummer} har status "${ANALYSSTATUSTEXT[v.status]}", inte "${ANALYSSTATUSTEXT[fran]}"`);
    v.status = till;
    v.statushistorik.push({ fran, till, aktorId: aktor.id, tid: this.klocka().toISOString(), kommentar });
    this.logg.registrera(aktor, 'analysstatus_andrad', this.id, { version: v.nummer, fran, till, kommentar: kommentar ?? null, ...extra });
  }

  #skapaVersion(
    r: Redovisning,
    p: Granskningsparametrar,
    aktor: Aktor,
    grund: Versionsgrund,
    motivering: string,
    andringar: Uppgiftsandring[],
  ): Analysversion {
    const foregaende = this.#versioner.at(-1);
    if (foregaende?.status === 'under_granskning') {
      throw new Error(`Version ${foregaende.nummer} är under granskning. Återför den till utkast innan något ändras.`);
    }
    const tid = this.klocka();
    const nummer = this.#versioner.length + 1;
    for (const a of andringar) {
      this.logg.registrera(aktor, 'uppgift_andrad', this.id, {
        version: nummer,
        referens: a.referens,
        fore: { varde: a.fore.varde, status: a.fore.status },
        efter: { varde: a.efter.varde, status: a.efter.status },
        originalvarde: a.efter.originalvarde,
        motivering: a.motivering,
      });
    }
    const indata = structuredClone(r);
    const parametrar = structuredClone(p);
    const v: Analysversion = {
      analysId: this.id,
      nummer,
      skapad: tid.toISOString(),
      skapadAv: aktor.id,
      grund,
      motivering,
      andringar,
      indata,
      parametrar,
      korning: korKontroller(indata, parametrar, tid),
      indataHash: hashIndata(indata, parametrar),
      status: 'utkast',
      statushistorik: [{ fran: null, till: 'utkast', aktorId: aktor.id, tid: tid.toISOString() }],
    };
    this.#versioner.push(v);
    this.logg.registrera(aktor, 'analysversion_skapad', this.id, {
      version: nummer,
      grund,
      motivering,
      regelversion: parametrar.regelversion,
      indataHash: v.indataHash,
    });
    return structuredClone(v);
  }
}
