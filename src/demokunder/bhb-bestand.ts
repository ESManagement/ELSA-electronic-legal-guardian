/**
 * DEM-BHB · Björkhamnsbostäder Demo AB: reproducerbart bestånd ner till lägenhets- och rumsnivå,
 * kontrakt och mätserier, genererat enligt bilagans regler ("Reproducerbart bestånd ner till
 * lägenhetsnivå", "Objektmall per hus" och "Generera mätvärden"). Allt är syntetiskt.
 */
import { fordelaAndelar, fordelaHeltal } from './berakning.js';
import type { Kontrakt, Matvarde, Objekt } from './typer.js';

const K = 'DEM-BHB' as const;

export interface BhbFastighet {
  id: string;
  namn: string;
  byggar: number;
  ventilation: 'S' | 'F' | 'FT' | 'FTX';
  skick: number;
  /** Köpt fjärrvärme och fastighetsel 2026, kWh/m² Atemp. */
  energi2026: number;
  signal: string;
}

export const BHB_FASTIGHETER: readonly BhbFastighet[] = [
  { id: 'F01', namn: 'Kvarnängen', byggar: 1965, ventilation: 'F', skick: 5, energi2026: 165, signal: 'Stam, fukt och kalla gavlar' },
  { id: 'F02', namn: 'Sälgbacken', byggar: 1968, ventilation: 'F', skick: 4, energi2026: 160, signal: 'Stam, otäta fönster, lekplats' },
  { id: 'F03', namn: 'Tegelporten', byggar: 1928, ventilation: 'S', skick: 4, energi2026: 155, signal: 'Varsam fönsterrenovering, tak, tillgänglighet' },
  { id: 'F04', namn: 'Tallgläntan', byggar: 1972, ventilation: 'F', skick: 4, energi2026: 150, signal: 'Ventilation, balkongbetong, buller' },
  { id: 'F05', namn: 'Åsbrinken', byggar: 1974, ventilation: 'F', skick: 4, energi2026: 145, signal: 'Dränering, skyfall och undercentral' },
  { id: 'F06', namn: 'Havsviken', byggar: 1976, ventilation: 'F', skick: 3, energi2026: 145, signal: 'Saltutsatt plåt, tak och fasad' },
  { id: 'F07', namn: 'Lindallén', byggar: 1980, ventilation: 'FT', skick: 3, energi2026: 140, signal: 'Hiss, trapphus och elcentral' },
  { id: 'F08', namn: 'Kustlyktan', byggar: 1984, ventilation: 'FT', skick: 3, energi2026: 135, signal: 'Effekttoppar, styrning, lokalhyresgäster' },
  { id: 'F09', namn: 'Frötorget', byggar: 1988, ventilation: 'FT', skick: 3, energi2026: 130, signal: 'Avfall, tillgänglighet och återbruk' },
  { id: 'F10', namn: 'Ängslyckan', byggar: 1992, ventilation: 'FTX', skick: 2, energi2026: 125, signal: 'Aggregat, styrning och gård' },
];

/** Areamodell per hus: 5 000 m² Atemp, 3 900 m² BOA, 300 m² LOA (resterande Atemp i gemensamma utrymmen). */
export const BHB_HUS_AREA = { Atemp: 5000, BOA: 3900, LOA: 300 } as const;

/** Lägenhetstyper per våningsplan: två av varje, i ordningen 2, 3, 4 ROK. */
export const BHB_LAGENHETSTYPER = [
  { rok: 2, boa: 45, hyra: 5625 },
  { rok: 3, boa: 65, hyra: 8125 },
  { rok: 4, boa: 85, hyra: 10625 },
] as const;

export const BHB_LOKALHYRA = 17500;
export const BHB_PARKERINGSHYRA = 600;
export const BHB_KONTRAKTSSTART = '2024-01-01';

/** Hus med hiss: A och B på F04–F09. */
const HAR_HISS = (fastighet: string) => ['F04', 'F05', 'F06', 'F07', 'F08', 'F09'].includes(fastighet);

export const husIdn = () => BHB_FASTIGHETER.flatMap((f) => [`H${f.id.slice(1)}A`, `H${f.id.slice(1)}B`]);

const obj = (o: Omit<Objekt, 'kund_id' | 'kalla' | 'revision' | 'status'> & Partial<Pick<Objekt, 'kalla' | 'status'>>): Objekt => ({
  kund_id: K,
  kalla: 'SRC-01',
  revision: 1,
  status: 'aktiv',
  ...o,
});

/** Lägenhetens löpnummer 1–60 → entré, våning och typ enligt bilagans numreringsregel. */
export function lagenhetsplacering(lopnr: number) {
  const index = lopnr - 1;
  const entre = index < 30 ? 1 : 2;
  const iEntre = index % 30;
  const vaning = Math.floor(iEntre / 6) + 1;
  const typ = BHB_LAGENHETSTYPER[Math.floor((iEntre % 6) / 2)]!;
  const stam = lopnr <= 20 ? 'S1' : lopnr <= 40 ? 'S2' : 'S3';
  return { entre, vaning, typ, stam };
}

/** Vakanta lägenheter: L60 i alla hus, L59 dessutom i A-husen (30 vakanta, 1 170 uthyrda). */
export const arVakant = (husId: string, lopnr: number) => lopnr === 60 || (lopnr === 59 && husId.endsWith('A'));
/** Vakanta lokaler: C02 i H09B och H10B. */
export const arVakantLokal = (husId: string, nr: number) => nr === 2 && (husId === 'H09B' || husId === 'H10B');

const tva = (n: number) => String(n).padStart(2, '0');

export function bhbBestand(): Objekt[] {
  const ut: Objekt[] = [];
  for (const f of BHB_FASTIGHETER) {
    ut.push(
      obj({
        objekt_id: f.id,
        parent_id: null,
        objekttyp: 'fastighet',
        namn: `${f.id} ${f.namn}`,
        area_m2: 2 * BHB_HUS_AREA.Atemp,
        areatyp: 'Atemp',
        areor: { Atemp: 2 * BHB_HUS_AREA.Atemp, BOA: 2 * BHB_HUS_AREA.BOA, LOA: 2 * BHB_HUS_AREA.LOA },
        ar: f.byggar,
        attribut: { ventilation: f.ventilation, skick: f.skick, energi2026_kwh_m2: f.energi2026, signal: f.signal, fastighetsbeteckning: 'ingen verklig beteckning' },
      }),
    );
    for (const sida of ['A', 'B'] as const) {
      const hus = `H${f.id.slice(1)}${sida}`;
      ut.push(
        obj({
          objekt_id: hus,
          parent_id: f.id,
          objekttyp: 'hus',
          namn: `${f.namn} hus ${sida}`,
          area_m2: BHB_HUS_AREA.Atemp,
          areatyp: 'Atemp',
          areor: { ...BHB_HUS_AREA },
          ar: f.byggar,
          attribut: { ventilation: f.ventilation, skick: f.skick, hiss: HAR_HISS(f.id) },
        }),
      );
      for (const e of [1, 2]) ut.push(obj({ objekt_id: `${hus}-E${e}`, parent_id: hus, objekttyp: 'entre', ar: f.byggar, attribut: { vaningsplan: 5 } }));
      for (let s = 1; s <= 3; s++) {
        const fran = (s - 1) * 20 + 1;
        ut.push(obj({ objekt_id: `${hus}-S${s}`, parent_id: hus, objekttyp: 'stam', ar: f.byggar, kalla: 'SRC-02', attribut: { betjanar: `L${tva(fran)}–L${tva(fran + 19)}` } }));
      }
      for (let nr = 1; nr <= 60; nr++) {
        const p = lagenhetsplacering(nr);
        const lgh = `${hus}-L${tva(nr)}`;
        ut.push(
          obj({
            objekt_id: lgh,
            parent_id: `${hus}-E${p.entre}`,
            objekttyp: 'lagenhet',
            area_m2: p.typ.boa,
            areatyp: 'BOA',
            ar: f.byggar,
            status: arVakant(hus, nr) ? 'vakant' : 'uthyrd',
            attribut: { rok: p.typ.rok, vaning: p.vaning, stam: `${hus}-${p.stam}`, hyra_sek_manad: p.typ.hyra },
          }),
        );
        const rum = ['KOK', 'BAD', 'VARD', 'HALL', ...Array.from({ length: p.typ.rok - 1 }, (_, i) => `SOV${i + 1}`)];
        for (const r of rum) ut.push(obj({ objekt_id: `${lgh}-${r}`, parent_id: lgh, objekttyp: 'rum', kalla: 'SRC-02', attribut: { rumstyp: r.replace(/\d+$/, '') } }));
      }
      for (const c of [1, 2])
        ut.push(obj({ objekt_id: `${hus}-C${tva(c)}`, parent_id: hus, objekttyp: 'lokal', area_m2: 150, areatyp: 'LOA', status: arVakantLokal(hus, c) ? 'vakant' : 'uthyrd' }));
      for (let pp = 1; pp <= 30; pp++)
        ut.push(obj({ objekt_id: `${hus}-P${tva(pp)}`, parent_id: hus, objekttyp: 'parkering', status: pp <= 28 ? 'uthyrd' : 'vakant' }));
      const komp = (kod: string, n: number, ar: number, attribut: Record<string, string | number> = {}) =>
        ut.push(obj({ objekt_id: `${hus}-${kod}-${tva(n)}`, parent_id: hus, objekttyp: 'komponent', ar, kalla: 'SRC-02', attribut: { typkod: kod, ...attribut } }));
      komp('TAK', 1, f.byggar, { mangd: 1100, enhet: 'm²' });
      komp('FAS', 1, f.byggar, { mangd: 2000, enhet: 'm²' });
      komp('FON', 1, f.byggar, { mangd: 240, enhet: 'st' });
      komp('BAL', 1, f.byggar, { mangd: 48, enhet: 'st' });
      komp('UC', 1, 2008);
      komp('VENT', 1, f.byggar);
      komp('VENT', 2, f.byggar);
      komp('ELC', 1, f.byggar);
      komp('ELC', 2, f.byggar);
      komp('TVATT', 1, 2016);
      komp('TVATT', 2, 2016);
      if (HAR_HISS(f.id)) komp('HISS', 1, f.byggar);
      for (const [kod, medium] of [['VAR', 'VARME'], ['EL', 'EL'], ['VAT', 'VATTEN']] as const)
        ut.push(obj({ objekt_id: `${hus}-${kod}-01`, parent_id: hus, objekttyp: 'matare', kalla: 'SRC-03', attribut: { medium } }));
    }
  }
  // Pilotens rum vid schaktet och tre inventerade provytor med saneringskrav i H01A.
  for (let i = 1; i <= 3; i++)
    ut.push(obj({ objekt_id: `H01A-MP-${tva(i)}`, parent_id: 'H01A', objekttyp: 'komponent', kalla: 'SRC-08', status: 'saneringskrav', attribut: { typkod: 'PROVYTA', krav: 'Godkänd miljöinventering före projektering och beställning' } }));
  return ut;
}

export function bhbKontrakt(): Kontrakt[] {
  const ut: Kontrakt[] = [];
  for (const hus of husIdn()) {
    for (let nr = 1; nr <= 60; nr++) {
      if (arVakant(hus, nr)) continue;
      const lgh = `${hus}-L${tva(nr)}`;
      ut.push({ kund_id: K, kontrakt_id: `HY-${lgh}`, objekt_id: lgh, typ: 'bostad', hushall_id: `HH-${lgh}`, start: BHB_KONTRAKTSSTART, manadshyra_sek: lagenhetsplacering(nr).typ.hyra, status: 'UTHYRD' });
    }
    for (const c of [1, 2])
      if (!arVakantLokal(hus, c))
        ut.push({ kund_id: K, kontrakt_id: `LO-${hus}-${tva(c)}`, objekt_id: `${hus}-C${tva(c)}`, typ: 'lokal', start: BHB_KONTRAKTSSTART, manadshyra_sek: BHB_LOKALHYRA, status: 'UTHYRD' });
    // Kontrakts-ID för p-platser anges inte i bilagan; PK-<objekt> är demots konvention.
    for (let pp = 1; pp <= 28; pp++)
      ut.push({ kund_id: K, kontrakt_id: `PK-${hus}-P${tva(pp)}`, objekt_id: `${hus}-P${tva(pp)}`, typ: 'parkering', start: BHB_KONTRAKTSSTART, manadshyra_sek: BHB_PARKERINGSHYRA, status: 'UTHYRD' });
  }
  return ut;
}

/** Månadsandelar för värme jan–dec, procent. */
export const BHB_VARMEANDELAR = [15, 13, 12, 9, 6, 4, 3, 4, 6, 8, 9, 11] as const;

/** Årsvärden per hus enligt bilagans formel. Avvikelsen avser fastighetskortets värde mot 145. */
export function bhbArsvarden(husId: string) {
  const f = BHB_FASTIGHETER.find((x) => x.id === `F${husId.slice(1, 3)}`)!;
  const avvikelse = f.energi2026 - 145;
  return {
    2026: { VARME: (120 + avvikelse) * 5000, EL: 125000, VATTEN: 9500 },
    2032: { VARME: (67 + avvikelse / 2) * 5000, EL: 90000, VATTEN: 7350 },
  } as const;
}

/** 20 hus × 3 medier × 12 månader × 2 år = 1 440 månadsrader. */
export function bhbMatserier(): Matvarde[] {
  const ut: Matvarde[] = [];
  for (const ar of [2026, 2032] as const) {
    for (const hus of husIdn()) {
      const v = bhbArsvarden(hus)[ar];
      const serier: [Matvarde['medium'], string, number[], Matvarde['enhet']][] = [
        ['VARME', 'VAR-01', fordelaAndelar(v.VARME, BHB_VARMEANDELAR), 'kWh'],
        ['EL', 'EL-01', fordelaHeltal(v.EL), 'kWh'],
        ['VATTEN', 'VAT-01', fordelaHeltal(v.VATTEN), 'm³'],
      ];
      for (const [medium, kod, manader, enhet] of serier)
        manader.forEach((varde, i) =>
          ut.push({ kund_id: K, hus_id: hus, matar_id: `${hus}-${kod}`, period: `${ar}-${tva(i + 1)}`, medium, varde, enhet, kalla: 'SRC-03', status: 'SIM_MÄTT' }),
        );
    }
  }
  return ut;
}
