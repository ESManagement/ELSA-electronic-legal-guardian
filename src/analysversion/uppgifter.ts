import type { Aktor, Kallposition, Ore, Uppgift, Uppgiftsstatus } from '../domain/typer.js';
import type { Redovisning } from '../engine/redovisning.js';

/**
 * Ändringsspårning per uppgift (krav VÖ-03).
 *
 * Varje uppgift i en redovisning har en stabil referens, t.ex.
 * "transaktioner/T7/belopp". En ändring skapar en ny redovisning; den gamla
 * lämnas orörd. Originalvärdet och källpositionen i handlingen ändras aldrig,
 * så det som stod i originalet finns alltid kvar bredvid det nya värdet.
 */

export type Uppgiftsreferens = string;

export interface UppgiftIRedovisning {
  referens: Uppgiftsreferens;
  /** Läsbar benämning, t.ex. "Belopp T7 (Tandvård)". */
  benamning: string;
  uppgift: Uppgift<Ore | string>;
}

/** Listar alla uppgifter i redovisningen med referens. Ordningen är stabil. */
export function listaUppgifter(r: Redovisning): UppgiftIRedovisning[] {
  const ut: UppgiftIRedovisning[] = [];
  for (const s of r.saldon) {
    ut.push({ referens: `saldon/${s.kontoId}/ingaende`, benamning: `Ingående saldo ${s.kontoId}`, uppgift: s.ingaende });
    ut.push({ referens: `saldon/${s.kontoId}/utgaende`, benamning: `Utgående saldo ${s.kontoId}`, uppgift: s.utgaende });
    if (s.enligtBankbesked) {
      ut.push({ referens: `saldon/${s.kontoId}/enligtBankbesked`, benamning: `Saldo enligt bankbesked ${s.kontoId}`, uppgift: s.enligtBankbesked });
    }
  }
  for (const t of r.transaktioner) {
    ut.push({ referens: `transaktioner/${t.id}/datum`, benamning: `Datum ${t.id} (${t.text})`, uppgift: t.datum });
    ut.push({ referens: `transaktioner/${t.id}/belopp`, benamning: `Belopp ${t.id} (${t.text})`, uppgift: t.belopp });
  }
  for (const o of r.ovrigaTillgangar) ut.push({ referens: `ovrigaTillgangar/${o.id}/varde`, benamning: `Värde ${o.beskrivning}`, uppgift: o.varde });
  for (const s of r.skulder) ut.push({ referens: `skulder/${s.id}/belopp`, benamning: `Skuld ${s.borgenar}`, uppgift: s.belopp });
  return ut;
}

export function hittaUppgift(r: Redovisning, referens: Uppgiftsreferens): UppgiftIRedovisning | undefined {
  return listaUppgifter(r).find((u) => u.referens === referens);
}

export interface NyttUppgiftsvarde {
  varde: Ore | string | null;
  status: Uppgiftsstatus;
}

export interface Uppgiftsandring {
  referens: Uppgiftsreferens;
  benamning: string;
  fore: Uppgift<Ore | string>;
  efter: Uppgift<Ore | string>;
  aktorId: string;
  aktortyp: Aktor['typ'];
  tid: string;
  motivering: string;
}

/**
 * Ändrar en uppgift och returnerar en ny redovisning plus ändringsposten.
 *
 * Regler:
 * - motivering krävs alltid;
 * - bara en människa får sätta status "verifierad" (system och AI får bara föreslå);
 * - ett värde måste finnas när status är "verifierad" och får inte finnas när
 *   uppgiften är "saknas", "olaslig" eller "ej_tillampligt" (saknat ≠ noll).
 */
export function andraUppgift(
  r: Redovisning,
  referens: Uppgiftsreferens,
  nytt: NyttUppgiftsvarde,
  aktor: Aktor,
  motivering: string,
  tid: Date,
): { redovisning: Redovisning; andring: Uppgiftsandring } {
  if (!motivering.trim()) throw new Error('En ändring av en uppgift kräver motivering');
  if (nytt.status === 'verifierad' && aktor.typ !== 'manniska') {
    throw new Error('Bara en människa får verifiera en uppgift mot originalet');
  }
  if (nytt.status === 'verifierad' && nytt.varde === null) throw new Error('En verifierad uppgift måste ha ett värde');
  if ((nytt.status === 'saknas' || nytt.status === 'olaslig' || nytt.status === 'ej_tillampligt') && nytt.varde !== null) {
    throw new Error(`Status "${nytt.status}" får inte ha ett värde. Saknad uppgift räknas aldrig som noll.`);
  }

  const kopia = structuredClone(r);
  const traff = hittaUppgift(kopia, referens);
  if (!traff) throw new Error(`Okänd uppgift ${referens}`);
  const fore = structuredClone(traff.uppgift);
  const u = traff.uppgift; // pekar in i kopian
  if (typeof fore.varde === 'number' && nytt.varde !== null && typeof nytt.varde !== 'number') {
    throw new Error(`${referens} är ett belopp i öre och kräver ett heltal`);
  }
  if (typeof nytt.varde === 'number' && !Number.isSafeInteger(nytt.varde)) throw new Error('Belopp anges som heltal i öre');

  u.varde = nytt.varde;
  u.status = nytt.status;
  const tidIso = tid.toISOString();
  if (nytt.status === 'verifierad') {
    u.verifieradAv = aktor.id;
    u.verifieradTid = tidIso;
  } else {
    delete u.verifieradAv;
    delete u.verifieradTid;
  }
  // originalvarde och kalla lämnas oförändrade: originalet bevaras.

  return {
    redovisning: kopia,
    andring: {
      referens,
      benamning: traff.benamning,
      fore,
      efter: structuredClone(u),
      aktorId: aktor.id,
      aktortyp: aktor.typ,
      tid: tidIso,
      motivering: motivering.trim(),
    },
  };
}

export function sammaKalla(a: Kallposition, b: Kallposition): boolean {
  return a.handlingId === b.handlingId && a.sida === b.sida && a.plats === b.plats;
}
