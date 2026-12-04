import type { Kallposition, Kontrollresultat, Ore, Uppgiftsstatus } from '../domain/typer.js';
import type { Motorkorning, Sammanstallning } from '../engine/kontroller.js';
import type { Redovisning } from '../engine/redovisning.js';
import { listaUppgifter, sammaKalla, type Uppgiftsreferens } from './uppgifter.js';

/**
 * Källspårning (krav VÖ-06) och värdetyper (krav VÖ-07).
 *
 * VÖ-06: från varje kontrollutfall ska man nå källpositionen och beloppet.
 * VÖ-07: varje värde som visas bär sin typ, så att en uppskattning aldrig läses
 * som ett mätt värde.
 */

export interface Underlagspost {
  kalla: Kallposition;
  /** Uppgiften i årets redovisning, eller förra årets verifierade balans. */
  ursprung: 'uppgift' | 'foregaende_verifierad_balans';
  referens: Uppgiftsreferens;
  benamning: string;
  originalvarde: string;
  varde: Ore | string | null;
  status: Uppgiftsstatus;
}

export interface Sparning {
  kontrollId: string;
  avser?: string;
  underlag: Underlagspost[];
  /** Belägg som inte kunde knytas till någon uppgift. Ska vara tomt; annars är spårningen bruten. */
  ejSparbara: Kallposition[];
}

/** Knyter varje belägg i ett kontrollresultat till uppgiften det pekar på. */
export function sparaResultat(r: Redovisning, resultat: Kontrollresultat): Sparning {
  const uppgifter = listaUppgifter(r);
  const underlag: Underlagspost[] = [];
  const ejSparbara: Kallposition[] = [];
  for (const kalla of resultat.belagg) {
    const traffar = uppgifter.filter((u) => sammaKalla(u.uppgift.kalla, kalla));
    for (const t of traffar) {
      underlag.push({
        kalla,
        ursprung: 'uppgift',
        referens: t.referens,
        benamning: t.benamning,
        originalvarde: t.uppgift.originalvarde,
        varde: t.uppgift.varde,
        status: t.uppgift.status,
      });
    }
    for (const [kontoId, fb] of Object.entries(r.foregaendeVerifieradBalans ?? {})) {
      if (!sammaKalla(fb.kalla, kalla)) continue;
      underlag.push({
        kalla,
        ursprung: 'foregaende_verifierad_balans',
        referens: `foregaendeVerifieradBalans/${kontoId}`,
        benamning: `Föregående verifierade utgående saldo ${kontoId}`,
        originalvarde: '',
        varde: fb.belopp,
        status: 'verifierad',
      });
    }
    if (!underlag.some((u) => sammaKalla(u.kalla, kalla))) ejSparbara.push(kalla);
  }
  // Kontobalansen bygger på alla transaktioner på kontot, inte bara de som pekas ut som belägg.
  if (resultat.kontrollId === 'K-KONTOBALANS' && resultat.avser) {
    for (const t of r.transaktioner.filter((x) => x.kontoId === resultat.avser)) {
      const referens = `transaktioner/${t.id}/belopp`;
      if (underlag.some((u) => u.referens === referens)) continue;
      underlag.push({
        kalla: t.belopp.kalla,
        ursprung: 'uppgift',
        referens,
        benamning: `Belopp ${t.id} (${t.text})`,
        originalvarde: t.belopp.originalvarde,
        varde: t.belopp.varde,
        status: t.belopp.status,
      });
    }
  }
  return { kontrollId: resultat.kontrollId, avser: resultat.avser, underlag, ejSparbara };
}

/** Spårar alla resultat i en körning. */
export function sparaKorning(r: Redovisning, korning: Motorkorning): Sparning[] {
  return korning.resultat.map((res) => sparaResultat(r, res));
}

// ---------------------------------------------------------------- VÖ-07

/**
 * - uppmatt: hämtat ur en handling (status visar om det är verifierat mot originalet)
 * - beraknat: räknat deterministiskt av motorn ur uppmätta värden
 * - prognos: framskrivning (motorn producerar inga i dag)
 * - bedomning: en människas skriftliga bedömning
 */
export type Vardetyp = 'uppmatt' | 'beraknat' | 'prognos' | 'bedomning';

export const VARDETYPTEXT: Record<Vardetyp, string> = {
  uppmatt: 'Uppmätt',
  beraknat: 'Beräknat',
  prognos: 'Prognos',
  bedomning: 'Bedömning',
};

export interface Typatvarde {
  namn: string;
  varde: number | string | null;
  enhet: 'ore' | 'antal' | 'datum' | 'text';
  typ: Vardetyp;
  /** Var värdet kommer ifrån: uppgiftsreferens, kontroll-id eller beräkningsnamn. */
  grund: string;
  /** Bara för uppmätta värden. Allt utom "verifierad" är inte styrkt mot originalet. */
  uppgiftsstatus?: Uppgiftsstatus;
}

const SAMMANSTALLNINGSNAMN: Record<keyof Sammanstallning, { namn: string; enhet: Typatvarde['enhet'] }> = {
  externaInbetalningar: { namn: 'Externa inbetalningar', enhet: 'ore' },
  externaUtbetalningar: { namn: 'Externa utbetalningar', enhet: 'ore' },
  interntOverfort: { namn: 'Internt överfört', enhet: 'ore' },
  ingaendeTotalt: { namn: 'Ingående saldon totalt', enhet: 'ore' },
  utgaendeTotalt: { namn: 'Utgående saldon totalt', enhet: 'ore' },
  ovrigaTillgangar: { namn: 'Övriga tillgångar', enhet: 'ore' },
  skulder: { namn: 'Skulder', enhet: 'ore' },
  ejMedraknadePoster: { namn: 'Poster som inte räknats med', enhet: 'antal' },
};

/** Alla centrala värden i en analysversion, var och ett märkt med sin typ. */
export function typadeVarden(r: Redovisning, korning: Motorkorning): Typatvarde[] {
  const ut: Typatvarde[] = [];
  for (const u of listaUppgifter(r)) {
    ut.push({
      namn: u.benamning,
      varde: u.uppgift.varde,
      enhet: u.referens.endsWith('/datum') ? 'datum' : 'ore',
      typ: 'uppmatt',
      grund: u.referens,
      uppgiftsstatus: u.uppgift.status,
    });
  }
  for (const [nyckel, meta] of Object.entries(SAMMANSTALLNINGSNAMN) as [keyof Sammanstallning, (typeof SAMMANSTALLNINGSNAMN)[keyof Sammanstallning]][]) {
    ut.push({ namn: meta.namn, varde: korning.sammanstallning[nyckel], enhet: meta.enhet, typ: 'beraknat', grund: `sammanstallning.${nyckel}` });
  }
  for (const res of korning.resultat) {
    for (const [namn, varde] of Object.entries(res.berakning ?? {})) {
      ut.push({
        namn: `${res.kontrollId}${res.avser ? ` ${res.avser}` : ''}: ${namn}`,
        varde,
        enhet: typeof varde === 'number' ? 'ore' : 'text',
        typ: 'beraknat',
        grund: res.kontrollId,
      });
    }
  }
  return ut;
}

/** Text för vy och rapport, t.ex. "Beräknat" eller "Uppmätt, inte verifierat". */
export function vardetypEtikett(v: Typatvarde): string {
  if (v.typ === 'uppmatt' && v.uppgiftsstatus && v.uppgiftsstatus !== 'verifierad') {
    return `${VARDETYPTEXT.uppmatt}, inte verifierat (${v.uppgiftsstatus})`;
  }
  return VARDETYPTEXT[v.typ];
}
