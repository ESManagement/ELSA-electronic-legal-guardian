/**
 * Importfiler för en testmiljö: semikolonseparerad UTF-8 med ISO-datum, en fil per register,
 * i bilagornas beroendeordning (kund → objekt → kontrakt → mätvärden → ärenden → beslut → tester).
 * Allt genereras ur samma källrader som vyn och kontrollerna, så att exporten går att stämma av.
 */
import { BHB } from './bhb.js';
import { bhbBestand, bhbKontrakt, bhbMatserier } from './bhb-bestand.js';
import { BHK, bhkBestand, bhkMatserier } from './bhk.js';
import { HINDER_BHB, HINDERGRUPPER_BHK, TESTFAMILJER } from './hinderdata.js';
import { korDemokontroller } from './kontroller.js';
import type { Demokund, KundId, Tabell } from './typer.js';

export const DEMOKUNDER: Record<KundId, Demokund> = { 'DEM-BHB': BHB, 'DEM-BHK': BHK };

const cell = (v: unknown): string => {
  if (v === null || v === undefined) return '';
  const s = typeof v === 'object' ? JSON.stringify(v) : String(v);
  return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function csv(kolumner: readonly string[], rader: readonly (readonly unknown[])[]): string {
  return [kolumner.join(';'), ...rader.map((r) => r.map(cell).join(';'))].join('\n') + '\n';
}

const tabellCsv = (t: Tabell) => csv(t.kolumner, t.rader);

/** Filnamn → innehåll. Numreringen följer importordningen. */
export function demokundfiler(kund: KundId): Record<string, string> {
  const d = DEMOKUNDER[kund];
  const objekt = kund === 'DEM-BHB' ? bhbBestand() : bhkBestand();
  const mat = kund === 'DEM-BHB' ? bhbMatserier() : bhkMatserier();
  const filer: Record<string, string> = {};
  filer['01_kund.csv'] = csv(['kund_id', 'namn', 'typ', 'agare', 'datarum', 'version', 'kalla'], [[d.id, d.namn, d.typ, d.agare, d.datarum.map((r) => r.id).join(','), d.version, d.kalla]]);
  filer['02_objekt.csv'] = csv(
    ['kund_id', 'objekt_id', 'parent_id', 'objekttyp', 'namn', 'area_m2', 'areatyp', 'atemp_m2', 'boa_m2', 'loa_m2', 'ar', 'verksamhet', 'attribut', 'kalla', 'revision', 'status'],
    objekt.map((o) => [o.kund_id, o.objekt_id, o.parent_id, o.objekttyp, o.namn, o.area_m2, o.areatyp, o.areor?.Atemp, o.areor?.BOA, o.areor?.LOA, o.ar, o.verksamhet, o.attribut, o.kalla, o.revision, o.status]),
  );
  if (kund === 'DEM-BHB')
    filer['03_kontrakt.csv'] = csv(['kund_id', 'kontrakt_id', 'objekt_id', 'typ', 'hushall_id', 'start', 'manadshyra_sek', 'status'], bhbKontrakt().map((k) => [k.kund_id, k.kontrakt_id, k.objekt_id, k.typ, k.hushall_id, k.start, k.manadshyra_sek, k.status]));
  filer['04_matvarden.csv'] = csv(['kund_id', 'hus_id', 'matar_id', 'period', 'medium', 'varde', 'enhet', 'kalla', 'status', 'matgrans'], mat.map((m) => [m.kund_id, m.hus_id, m.matar_id, m.period, m.medium, m.varde, m.enhet, m.kalla, m.status, m.matgrans]));
  filer['05_pilot_handelser.csv'] = csv(['kund_id', 'datum', 'id', 'objekt', 'fas', 'text'], d.pilot.handelser.map((h) => [d.id, h.datum, h.id, h.objekt, h.fas, h.text]));
  filer['06_styrning.csv'] = tabellCsv(d.styrning);
  filer['07_beslut.csv'] = tabellCsv(d.beslut);
  filer['08_grindar.csv'] = tabellCsv(d.grindar);
  d.program.forEach((t, i) => (filer[`09_program_${String(i + 1).padStart(2, '0')}_${t.id}.csv`] = tabellCsv(t)));
  d.ekonomi.forEach((t, i) => (filer[`10_ekonomi_${String(i + 1).padStart(2, '0')}_${t.id}.csv`] = tabellCsv(t)));
  d.energi.forEach((t, i) => (filer[`11_energi_${String(i + 1).padStart(2, '0')}_${t.id}.csv`] = tabellCsv(t)));
  filer['12_risker.csv'] = tabellCsv(d.risker);
  filer['13_scenarier.csv'] = tabellCsv(d.scenarier);
  filer['14_modulmatris.csv'] = csv(['modul', 'namn', 'spar', 'krav', 'indata', 'facit', 'kontroll'], d.modulmatris.map((m) => [m.modul, m.namn, m.spar, m.krav, m.indata, m.facit, m.kontroll]));
  filer['15_tester.csv'] = csv(
    ['test_id', 'typ', 'rubrik', 'indata', 'forvantat', 'moduler', 'granskare', 'korstatus_i_elsa'],
    [...d.tester.map((t) => ['test', t]), ...d.felvarianter.map((t) => ['felvariant', t])].map(([typ, t]) => {
      const x = t as Demokund['tester'][number];
      return [x.id, typ, x.rubrik, x.indata, x.forvantat, x.moduler?.join(','), x.granskare, 'Ej kört'];
    }),
  );
  filer['16_kontroller_i_demodata.csv'] = csv(['kontroll_id', 'rubrik', 'facit', 'beraknat', 'stammer'], korDemokontroller(kund).map((k) => [k.id, k.rubrik, k.facit, k.beraknat, k.stammer ? 'ja' : 'nej']));
  if (kund === 'DEM-BHB') {
    filer['17_testfamiljer.csv'] = csv(['familj', 'fran', 'till', 'tema', 'underlag', 'beviskrav'], TESTFAMILJER.map((f) => [f.id, f.fran, f.till, f.tema, f.underlag, f.beviskrav]));
    filer['18_hinder.csv'] = csv(['hinder', 'familj', 'testvariant', 'status', 'beviskrav'], HINDER_BHB.map((h) => [`H-${String(h.nr).padStart(3, '0')}`, h.familj, h.variant, h.status, h.beviskrav]));
  } else {
    filer['17_hindergrupper.csv'] = csv(['fran', 'till', 'grupp', 'moduler', 'prov', 'ansvar'], HINDERGRUPPER_BHK.map((g) => [g.fran, g.till, g.namn, g.moduler.join(','), g.prov, g.ansvar]));
  }
  d.fordjupning.forEach((t, i) => (filer[`19_fordjupning_${String(i + 1).padStart(2, '0')}_${t.id}.csv`] = tabellCsv(t)));
  filer['20_importformat.csv'] = tabellCsv(d.importformat);
  return filer;
}
