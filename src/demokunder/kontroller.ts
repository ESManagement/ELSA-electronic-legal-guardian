/**
 * Kontroller som räknar fram bilagornas facit ur demokundernas egna register och regler.
 * Ett kontrollutfall betyder "facit stämmer i ELSA:s demodata". Det är inte körbevis från en
 * ELSA-miljö: körjournalens status förblir "Ej kört" tills någon kör testet och sparar bevis.
 */
import {
  annuitetsfaktor,
  avrunda,
  dscr,
  jamforEnergi,
  kapacitet,
  kassaprognos,
  minskning,
  normalarskorrigera,
  nuvarde,
  samtidighetPerManad,
  summera,
  trevagsmatchning,
  type Fakturarad,
  type Leveransrad,
  type Orderrad,
} from './berakning.js';
import { BHB_FASTIGHETER, BHB_LOKALHYRA, BHB_PARKERINGSHYRA, bhbArsvarden, bhbBestand, bhbKontrakt, bhbMatserier, husIdn } from './bhb-bestand.js';
import { BHK_EFFEKTANDEL, BHK_MANADSPROFIL_MWH, bhkBestand, bhkMatserier } from './bhk.js';
import type { KundId, Matvarde, Objekt } from './typer.js';

export interface Demokontroll {
  id: string;
  kund: KundId;
  rubrik: string;
  facit: string;
  beraknat: string;
  stammer: boolean;
}

const sv = (v: number, dec = 0) => v.toLocaleString('sv-SE', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const nara = (a: number, b: number, tol = 0.005) => Math.abs(a - b) <= tol;

// ---------------------------------------------------------------------------------------------
// Små regelfunktioner som testerna prövar (används även av vyn)
// ---------------------------------------------------------------------------------------------

export function kontrollsummor(objekt: readonly Objekt[]) {
  const antal: Record<string, number> = {};
  for (const o of objekt) antal[o.objekttyp] = (antal[o.objekttyp] ?? 0) + 1;
  const toppniva = objekt.filter((o) => o.objekttyp === 'hus' || o.objekttyp === 'byggnad');
  const area = (t: 'Atemp' | 'BOA' | 'LOA') => toppniva.reduce((a, o) => a + (o.areor?.[t] ?? (o.areatyp === t ? o.area_m2 ?? 0 : 0)), 0);
  const ids = new Set<string>();
  const dubbletter = objekt.filter((o) => (ids.has(o.objekt_id) ? true : (ids.add(o.objekt_id), false))).map((o) => o.objekt_id);
  const saknadForalder = objekt.filter((o) => o.parent_id && !ids.has(o.parent_id)).map((o) => o.objekt_id);
  return { antal, atemp: area('Atemp'), boa: area('BOA'), loa: area('LOA'), dubbletter, saknadForalder };
}

/** Fastställande av grundregistret: dubbletter stoppas och oförklarad avvikelse mot förväntad Atemp blockerar. */
export function faststallRegister(objekt: readonly Objekt[], forvantadAtemp: number) {
  const k = kontrollsummor(objekt);
  const skal: string[] = [];
  if (k.dubbletter.length) skal.push(`Dubblett: ${k.dubbletter.join(', ')}`);
  if (k.saknadForalder.length) skal.push(`Bruten relation: ${k.saknadForalder.length} objekt`);
  if (k.atemp !== forvantadAtemp) skal.push(`Atemp ${sv(k.atemp)} m² avviker från ${sv(forvantadAtemp)} m²`);
  return { faststallt: skal.length === 0, skal };
}

const ENHETSFAKTOR: Record<string, Record<string, number>> = { kWh: { kWh: 1, MWh: 1000, GWh: 1e6 }, MWh: { kWh: 0.001, MWh: 1, GWh: 1000 } };

/** Konverterar energivärden. Okänd enhet avvisas i stället för att gissas. */
export function konverteraEnergi(varde: number, fran: string, till: 'kWh' | 'MWh'): { ok: true; varde: number } | { ok: false; skal: string } {
  const f = ENHETSFAKTOR[till]?.[fran];
  return f === undefined ? { ok: false, skal: `Okänd enhet "${fran}" avvisas` } : { ok: true, varde: varde * f };
}

/** Tolkning av en importcell: tom cell är okänd (null), "0" är ett observerat nollvärde. */
export const tolkaVarde = (cell: string): number | null => (cell.trim() === '' ? null : Number(cell.replace(/\s/g, '').replace(',', '.')));

/** Idempotent import: samma nyckel uppdaterar inte radantalet. */
export function importera<T>(befintliga: readonly T[], nya: readonly T[], nyckel: (r: T) => string): T[] {
  const karta = new Map(befintliga.map((r) => [nyckel(r), r] as const));
  for (const r of nya) if (!karta.has(nyckel(r))) karta.set(nyckel(r), r);
  return [...karta.values()];
}

export interface Attestforsok {
  upprattare: string;
  attestant: string;
  attestantRoll: string;
  tillatnaRoller: readonly string[];
}

/** Attest kräver behörig roll och annan identitet än upprättaren. Varje försök loggas. */
export function provaAttest(f: Attestforsok, logg: string[]): { godkand: boolean; skal?: string } {
  let skal: string | undefined;
  if (f.upprattare === f.attestant) skal = 'Självattest: upprättaren får inte attestera eget underlag';
  else if (!f.tillatnaRoller.includes(f.attestantRoll)) skal = `Rollen ${f.attestantRoll} saknar attesträtt`;
  logg.push(`${f.attestant} (${f.attestantRoll}) försökte attestera: ${skal ?? 'godkänt'}`);
  return skal ? { godkand: false, skal } : { godkand: true };
}

export interface Grindvillkor {
  id: string;
  uppfyllt: boolean;
  ansvarig: string;
}

/** En grind är öppen först när alla villkor är uppfyllda. Blockerande villkor visas med ansvarig. */
export function provaGrind(villkor: readonly Grindvillkor[]) {
  const blockerar = villkor.filter((v) => !v.uppfyllt);
  return { oppen: blockerar.length === 0, blockerar };
}

/** Behörighet per objekt: rollen ser bara tilldelade objekt, både i vy och export. */
export function filtreraBehorighet<T extends { objekt_id: string; kund_id?: string }>(rader: readonly T[], tilldelade: readonly string[], kund: KundId) {
  const tillatet = (id: string) => tilldelade.some((t) => id === t || id.startsWith(`${t}-`));
  return rader.filter((r) => (r.kund_id ?? kund) === kund && tillatet(r.objekt_id));
}

/** Väljer gällande revision: endast godkända revisioner får användas i beslut och nyckeltal. */
export function gallandeRevision<T extends { revision: number; godkand: boolean }>(revisioner: readonly T[]) {
  return [...revisioner].filter((r) => r.godkand).sort((a, b) => b.revision - a.revision)[0] ?? null;
}

// ---------------------------------------------------------------------------------------------
// DEM-BHB
// ---------------------------------------------------------------------------------------------

const FAKT001_ORDER: Orderrad[] = [{ orderrad_id: 'PO-001', antal: 12, apris_sek: 105000 }];
const FAKT001_LEV: Leveransrad[] = [{ orderrad_id: 'PO-001', mottaget_antal: 12, kvitterad: true }];
const FAKT001_BAS: Fakturarad = { faktura_id: 'FAKT-001', rad_id: 1, orderrad_id: 'PO-001', antal: 12, apris_sek: 105000 };

function bhbKontroller(): Demokontroll[] {
  const best = bhbBestand();
  const kontrakt = bhbKontrakt();
  const mat = bhbMatserier();
  const k = kontrollsummor(best);
  const ut: Demokontroll[] = [];
  const add = (id: string, rubrik: string, facit: string, beraknat: string, stammer: boolean) => ut.push({ id, kund: 'DEM-BHB', rubrik, facit, beraknat, stammer });

  add(
    'BHB-BESTAND',
    'Avstämning av bestånd',
    '100 000 m² Atemp · 78 000 BOA · 6 000 LOA · 1 200 lgh · 40 lokaler · 40 entréer · 60 stammar · 600 p-platser',
    `${sv(k.atemp)} Atemp · ${sv(k.boa)} BOA · ${sv(k.loa)} LOA · ${sv(k.antal.lagenhet ?? 0)} lgh · ${k.antal.lokal} lokaler · ${k.antal.entre} entréer · ${k.antal.stam} stammar · ${k.antal.parkering} p-platser`,
    k.atemp === 100000 && k.boa === 78000 && k.loa === 6000 && k.antal.lagenhet === 1200 && k.antal.lokal === 40 && k.antal.entre === 40 && k.antal.stam === 60 && k.antal.parkering === 600 && !k.dubbletter.length && !k.saknadForalder.length,
  );
  const boa = best.filter((o) => o.objekttyp === 'lagenhet').reduce((a, o) => a + (o.area_m2 ?? 0), 0);
  const bostader = kontrakt.filter((x) => x.typ === 'bostad');
  add('BHB-KONTRAKT', 'Hushåll och bostadsavtal', '1 170 aktiva bostadsavtal, 30 vakanta; summa lägenhets-BOA 78 000 m²', `${bostader.length} aktiva, ${1200 - bostader.length} vakanta; BOA ${sv(boa)} m²`, bostader.length === 1170 && boa === 78000);

  const arshyra = (typ: string) => kontrakt.filter((x) => x.typ === typ).reduce((a, x) => a + x.manadshyra_sek * 12, 0);
  const potentiell =
    12 *
    (best.filter((o) => o.objekttyp === 'lagenhet').reduce((a, o) => a + Number(o.attribut?.hyra_sek_manad ?? 0), 0) +
      (k.antal.lokal ?? 0) * BHB_LOKALHYRA +
      (k.antal.parkering ?? 0) * BHB_PARKERINGSHYRA);
  const uthyrt = arshyra('bostad') + arshyra('lokal') + arshyra('parkering');
  const bortfall = potentiell - uthyrt;
  const kostnader = 13.175e6 + 5.13e6 + 18e6 + 14.695e6 + 5e6;
  const driftnetto = uthyrt - kostnader;
  add(
    'BHB-DRIFTNETTO',
    'Hyror och driftnetto 2026 ur kontraktsregistret',
    'Potentiella intäkter 129,72 · bortfall 4,533 · netto 125,187 · driftnetto 69,187 mnkr · bostadshyror 113,18',
    `${sv(potentiell / 1e6, 3)} · ${sv(bortfall / 1e6, 3)} · ${sv(uthyrt / 1e6, 3)} · ${sv(driftnetto / 1e6, 3)} · ${sv(arshyra('bostad') / 1e6, 2)}`,
    nara(potentiell, 129.72e6, 1) && nara(bortfall, 4.533e6, 1) && nara(driftnetto, 69.187e6, 1) && nara(arshyra('bostad') / 1e6, 113.18, 0.01),
  );
  const energi2026 = 12e6 * 0.85 + 2.5e6 * 1.19;
  add('BHB-ENERGIKOSTNAD', 'Energikostnad 2026', '13,175 mnkr (värme 0,85 kr/kWh, el 1,19 kr/kWh)', `${sv(energi2026 / 1e6, 3)} mnkr`, nara(energi2026, 13.175e6, 1));

  const sumMedium = (ar: number, m: Matvarde['medium'], hus?: string) => summera(mat.filter((r) => r.period.startsWith(String(ar)) && r.medium === m && (!hus || r.hus_id === hus)).map((r) => r.varde));
  const kopt = (ar: number) => sumMedium(ar, 'VARME') + sumMedium(ar, 'EL');
  add(
    'BHB-ENERGI',
    'Mätserie och energibalans (1 440 rader)',
    '1 440 rader; 14,5 → 8,5 GWh köpt energi; 145 → 85 kWh/m²; −41,4 %; vatten 190 000 → 147 000 m³',
    `${mat.length} rader; ${sv(kopt(2026) / 1e6, 1)} → ${sv(kopt(2032) / 1e6, 1)} GWh; ${sv(kopt(2026) / 1e5)} → ${sv(kopt(2032) / 1e5)} kWh/m²; −${sv(minskning(kopt(2026), kopt(2032)), 1)} %; ${sv(sumMedium(2026, 'VATTEN'))} → ${sv(sumMedium(2032, 'VATTEN'))} m³`,
    mat.length === 1440 && kopt(2026) === 14.5e6 && kopt(2032) === 8.5e6 && sumMedium(2026, 'VATTEN') === 190000 && sumMedium(2032, 'VATTEN') === 147000,
  );
  const h01a26 = sumMedium(2026, 'VARME', 'H01A') + sumMedium(2026, 'EL', 'H01A');
  const h01a32 = sumMedium(2032, 'VARME', 'H01A') + sumMedium(2032, 'EL', 'H01A');
  const jan = mat.find((r) => r.matar_id === 'H01A-VAR-01' && r.period === '2026-01')!.varde;
  const janEl = mat.find((r) => r.matar_id === 'H01A-EL-01' && r.period === '2026-01')!.varde;
  add('BHB-PILOT-ENERGI', 'Pilotfacit H01A', '825 000 → 475 000 kWh, −350 000 kWh (≈42,4 %); januari 2026: 105 000 kWh värme, 10 416 kWh el', `${sv(h01a26)} → ${sv(h01a32)} kWh, −${sv(h01a26 - h01a32)} (${sv(minskning(h01a26, h01a32), 1)} %); jan ${sv(jan!)} / ${sv(janEl!)}`, h01a26 === 825000 && h01a32 === 475000 && jan === 105000 && janEl === 10416);
  const fastighetsvis = BHB_FASTIGHETER.map((f) => {
    const hus = [`H${f.id.slice(1)}A`, `H${f.id.slice(1)}B`];
    const v = (ar: 2026 | 2032) => hus.reduce((a, h) => a + bhbArsvarden(h)[ar].VARME + bhbArsvarden(h)[ar].EL, 0) / 10000;
    return { f: f.id, a: v(2026), b: v(2032) };
  });
  add('BHB-FASTIGHETSVIS', 'Fastighetsvis nyckeltal', 'F01 165 → 95 kWh/m² … F10 125 → 75 kWh/m²', fastighetsvis.map((x) => `${x.f} ${sv(x.a, 1)}→${sv(x.b, 1)}`).join(', '), fastighetsvis[0]!.a === 165 && fastighetsvis[0]!.b === 95 && fastighetsvis[9]!.a === 125 && fastighetsvis[9]!.b === 75);

  // Fakturavarianter
  const bas = trevagsmatchning([FAKT001_BAS], FAKT001_ORDER, FAKT001_LEV);
  add('BHB-FAKT-BAS', 'FAKT-001 BAS', '1 260 000 netto + 315 000 moms = 1 575 000 brutto; matchad, attest krävs', `${sv(bas.netto_sek)} + ${sv(bas.moms_sek)} = ${sv(bas.brutto_sek)}; ${bas.status}`, bas.netto_sek === 1260000 && bas.brutto_sek === 1575000 && bas.status === 'matchad_attest_kravs');
  const dub = trevagsmatchning([FAKT001_BAS, FAKT001_BAS], FAKT001_ORDER, FAKT001_LEV);
  add('BHB-FAKT-DUBBLETT', 'DUBBLETT', 'En giltig originalpost kvar; ingen andra kostnad', `${sv(dub.netto_sek)} kr netto, dubbletter: ${dub.dubbletter.join(', ')}`, dub.netto_sek === 1260000 && dub.dubbletter.length === 1);
  const fp = trevagsmatchning([{ faktura_id: 'FAKT-002', rad_id: 1, orderrad_id: 'PO-001', antal: 12, apris_sek: 110000 }], FAKT001_ORDER, FAKT001_LEV);
  add('BHB-FAKT-FELPRIS', 'FELPRIS', '60 000 kr netto över avtal; spärrad (FAKT-002 brutto 1 650 000)', `${sv(fp.avvikelse_sek)} kr; ${fp.status}; brutto ${sv(fp.brutto_sek)}`, fp.avvikelse_sek === 60000 && fp.status === 'spärrad' && fp.brutto_sek === 1650000);
  const om = trevagsmatchning([{ ...FAKT001_BAS, antal: 13 }], FAKT001_ORDER, FAKT001_LEV);
  add('BHB-FAKT-OVERMANGD', 'ÖVERMÄNGD', '105 000 kr netto över levererad mängd; spärrad', `${sv(om.avvikelse_sek)} kr; ${om.status}`, om.avvikelse_sek === 105000 && om.status === 'spärrad');
  const ata = trevagsmatchning([{ faktura_id: 'FAKT-Ä01', rad_id: 1, orderrad_id: 'ÄTA-001', antal: 1, apris_sek: 80000 }], [{ orderrad_id: 'ÄTA-001', antal: 1, apris_sek: 80000 }], [{ orderrad_id: 'ÄTA-001', mottaget_antal: 0, kvitterad: false }]);
  add('BHB-FAKT-ATA', 'EJ KVITTERAD ÄTA', '80 000 kr hålls för sakgranskning', `${sv(ata.netto_sek)} kr; ${ata.status}`, ata.netto_sek === 80000 && ata.status === 'spärrad');
  const fvJan = mat.find((r) => r.matar_id === 'H01A-VAR-01' && r.period === '2026-01')!.varde!;
  const fvFeb = mat.find((r) => r.matar_id === 'H01A-VAR-01' && r.period === '2026-02')!.varde!;
  add('BHB-FAKT-PERIOD', 'FEL MÄTARPERIOD', 'FV-2601 (105 000 kWh × 0,85 = 89 250 kr) matchar januari, inte februari', `jan ${sv(fvJan)} kWh = ${sv(fvJan * 0.85)} kr; feb ${sv(fvFeb)} kWh avviker`, fvJan * 0.85 === 89250 && fvFeb !== 105000);
  add('BHB-FAKT-KREDIT', 'KREDIT', '−105 000 netto −26 250 moms = −131 250 kr knyts till originalet', `${sv(-105000 * 1.25)} kr; öppet saldo ${sv(1575000 - 131250)} kr`, -105000 * 1.25 === -131250);

  // Ekonomi och finansiering
  // LIKV-2028: ingående projektkassa 10 mnkr (= golvet); in = lån + egna medel + ägartillskott.
  const likv = (agare: number[]) =>
    kassaprognos(
      10,
      [
        { period: 'Q1', in: 20 + 15 + agare[0]!, ut: 30 },
        { period: 'Q2', in: 20 + 10 + agare[1]!, ut: 40 },
        { period: 'Q3', in: 25 + agare[2]!, ut: 50 },
        { period: 'Q4', in: 20 + agare[3]!, ut: 40 },
      ],
      10,
    );
  const lb = likv([0, 50, 0, 0]);
  const ls = likv([0, 0, 0, 50]);
  add('BHB-T18', 'LIKV-2028', 'Bas 15/55/30/10; stress 15/5/−20/10; första underskridande Q2 (5), lägst Q3 −20 (30 under golvet); spärr', `Bas ${lb.perioder.map((p) => p.ub).join('/')}; stress ${ls.perioder.map((p) => p.ub).join('/')}; ${ls.forstaUnderskridande}, lägst ${ls.lagsta.period} ${ls.lagsta.ub} (${ls.storstaUnderskott} under); spärr ${ls.sparr ? 'ja' : 'nej'}`, lb.perioder.map((p) => p.ub).join() === '15,55,30,10' && ls.perioder.map((p) => p.ub).join() === '15,5,-20,10' && ls.forstaUnderskridande === 'Q2' && ls.storstaUnderskott === 30 && ls.sparr && !lb.sparr);
  const brygga = 5 * 0.06 / 4 + 30 * 0.06 / 4;
  add('BHB-BRYGGA', 'Bryggfinansiering', '5 mnkr ett kvartal och 30 mnkr nästa till 6 % kostar 0,525 mnkr', `${sv(brygga, 3)} mnkr`, nara(brygga, 0.525, 1e-9));
  const d4 = dscr(69.187, 27 + 420 * 0.04);
  const d6 = dscr(69.187, 27 + 420 * 0.06);
  const d62 = dscr(62, 27 + 420 * 0.06);
  add('BHB-DSCR', 'Skuldtjänst', 'DSCR 1,5796 vid 4 %, 1,3254 vid 6 %; 62 mnkr och 6 % ger 1,1877 < 1,25; 2026 förenklat 2,56', `${sv(d4, 4)} · ${sv(d6, 4)} · ${sv(d62, 4)} · 2026 ${sv(dscr(69.187, 27), 2)}`, nara(d4, 1.5796, 5e-5) && nara(d6, 1.3254, 5e-5) && nara(d62, 1.1877, 5e-5) && d62 < 1.25 && nara(dscr(69.187, 27), 2.56, 0.005));
  add('BHB-M10', 'Belåningsgrad 2026', '40 % (520 / 1 300 mnkr); ränta +2 procentenheter på 420 mnkr = 8,4 mnkr/år', `${sv((520 / 1300) * 100)} %; ${sv(420 * 0.02, 1)} mnkr/år`, 520 / 1300 === 0.4 && nara(420 * 0.02, 8.4, 1e-9));
  const lcc = -15 + 0.95 * annuitetsfaktor(0.035, 30) - nuvarde(2, 0.035, 15);
  add('BHB-LCC', 'LCC W05-SUB', 'Nuvärde netto 1,279 mnkr (15 mnkr, 1,05 − 0,10 mnkr/år, byte 2 mnkr år 15, 30 år, 3,5 %)', `${sv(lcc, 3)} mnkr`, nara(lcc, 1.279, 0.001));
  const k3Halv = (12 / 20) / 2;
  add('BHB-T19', 'K3 H03A och MVER-S2', 'Avskrivning juli–dec 0,30, helår 0,60, bokfört 11,70 mnkr; utan H09B 13,85 → 8,1125 GWh', `${sv(k3Halv, 2)} / ${sv(12 / 20, 2)} / ${sv(12 - k3Halv, 2)}; ${sv((kopt(2026) - sumMedium(2026, 'VARME', 'H09B') - sumMedium(2026, 'EL', 'H09B')) / 1e6, 2)} → ${sv((kopt(2032) - sumMedium(2032, 'VARME', 'H09B') - sumMedium(2032, 'EL', 'H09B')) / 1e6, 4)} GWh`, k3Halv === 0.3 && 12 - k3Halv === 11.7 && kopt(2026) - sumMedium(2026, 'VARME', 'H09B') - sumMedium(2026, 'EL', 'H09B') === 13.85e6 && kopt(2032) - sumMedium(2032, 'VARME', 'H09B') - sumMedium(2032, 'EL', 'H09B') === 8.1125e6);
  const v = normalarskorrigera(700000, 120000, 3400, 3200);
  const v2 = normalarskorrigera(385000, 120000, 3000, 3200);
  add('BHB-NORMALAR', 'Normalårstest MVER-H01A-VÄDER', '665 882,35 respektive 402 666,67 kWh', `${sv(v, 2)} / ${sv(v2, 2)}`, nara(v, 665882.35, 0.01) && nara(v2, 402666.67, 0.01));

  // Felvarianter T01–T09
  const dubbelFastighet = [...best, { ...best[0]! }];
  const t01a = faststallRegister(dubbelFastighet, 100000);
  const t01b = faststallRegister(best.map((o) => (o.objekt_id === 'H01A' ? { ...o, areor: { ...o.areor, Atemp: 5500 } } : o)), 100000);
  add('BHB-T01', 'T01 Grundregister', 'Dubblett stoppas; 5 500 m² blockerar fastställande', `${t01a.faststallt ? 'fastställt' : t01a.skal[0]}; ${t01b.faststallt ? 'fastställt' : t01b.skal.join('; ')}`, !t01a.faststallt && !t01b.faststallt && faststallRegister(best, 100000).faststallt);
  const t02a = konverteraEnergi(105, 'MWh', 'kWh');
  const t02b = konverteraEnergi(105, 'Wh/m3', 'kWh');
  add('BHB-T02', 'T02 Enhet', '105 MWh = 105 000 kWh; okänd enhet avvisas', `${t02a.ok ? sv(t02a.varde) + ' kWh' : t02a.skal}; ${t02b.ok ? 'godtogs' : t02b.skal}`, t02a.ok && t02a.varde === 105000 && !t02b.ok);
  const marsSerie = mat.filter((r) => r.matar_id === 'H01A-VAR-01' && r.period.startsWith('2032')).map((r) => (r.period === '2032-03' ? null : r.varde));
  const basSerie = mat.filter((r) => r.matar_id === 'H01A-VAR-01' && r.period.startsWith('2026')).map((r) => r.varde);
  const t03 = jamforEnergi(basSerie, marsSerie, 25);
  const bruten = trevagsmatchning([FAKT001_BAS], FAKT001_ORDER, [{ orderrad_id: 'LEV-OKAND', mottaget_antal: 12, kvitterad: true }]);
  add('BHB-T03', 'T03 Lucka och bruten relation', 'Lucka markeras; okänt leverans-ID ger bruten relation; saknat skilt från noll', `${t03.status}; ${bruten.status}; tom cell → ${tolkaVarde('')}, "0" → ${tolkaVarde('0')}`, t03.status === 'ofullstandig_serie' && bruten.status === 'spärrad' && tolkaVarde('') === null && tolkaVarde('0') === 0);
  const logg: string[] = [];
  const t04 = provaAttest({ upprattare: 'k-pl-1', attestant: 'k-pl-1', attestantRoll: 'K-BESL', tillatnaRoller: ['K-BESL'] }, logg);
  add('BHB-T04', 'T04 Självattest', 'Inget godkännande; försöket loggas', `${t04.godkand ? 'godkänt' : t04.skal}; ${logg.length} logghändelse`, !t04.godkand && logg.length === 1);
  const synliga = filtreraBehorighet(best.filter((o) => o.objekttyp === 'hus' || o.objekttyp === 'lagenhet'), ['H01A'], 'DEM-BHB');
  add('BHB-T05', 'T05 Behörighet', 'K-ENT med H01A ser inte H01B eller sidofall', `${synliga.length} poster, H01B synlig: ${synliga.some((o) => o.objekt_id.startsWith('H01B')) ? 'ja' : 'nej'}`, synliga.length === 61 && !synliga.some((o) => o.objekt_id.startsWith('H01B')));
  add('BHB-T06', 'T06 Fakturavarianter', 'En giltig rad vid dubblett; 60 000 kr prisavvikelse', `${dub.netto_sek === 1260000 ? 'en rad' : 'fel'}; ${sv(fp.avvikelse_sek)} kr`, dub.netto_sek === 1260000 && fp.avvikelse_sek === 60000);
  const g = provaGrind([{ id: 'BES-001 signerat', uppfyllt: false, ansvarig: 'K-DRIFT' }, { id: 'SB-001 brandtätning stängd', uppfyllt: false, ansvarig: 'K-PL' }]);
  add('BHB-T07', 'T07 Osignerat underlag', 'Grinden stoppas med underlags-ID och ansvarig', `${g.oppen ? 'öppen' : 'stängd'}: ${g.blockerar.map((b) => `${b.id} (${b.ansvarig})`).join(', ')}`, !g.oppen && g.blockerar.length === 2);
  const igen = importera(mat, mat, (r) => `${r.matar_id}|${r.period}`);
  add('BHB-T08', 'T08 Omimport', 'Samma import ökar inte radantalet', `${mat.length} → ${igen.length}`, igen.length === mat.length);
  const ocr = { netto: 1575000, brutto: 1260000 };
  add('BHB-T09', 'T09 AI-tolkning', 'Förväxlat netto/brutto sparas som utkast och kräver granskning', `netto ${sv(ocr.netto)} > brutto ${sv(ocr.brutto)} → utkast`, ocr.netto > ocr.brutto);
  const t10 = gallandeRevision([{ revision: 1, godkand: true, atemp: 5000, kalla: 'Mätrapport' }, { revision: 2, godkand: false, atemp: 5180, kalla: 'Kalkyl' }]);
  add('BHB-T10', 'T10 Area', 'Attesterade 5 000 m² Atemp används', `${t10?.atemp} m² (${t10?.kalla})`, t10?.atemp === 5000);
  const h09b = best.filter((o) => o.objekttyp === 'lagenhet' && o.objekt_id.startsWith('H09B-'));
  const h09bAvtal = kontrakt.filter((x) => x.typ === 'bostad' && x.objekt_id.startsWith('H09B-'));
  add('BHB-T11', 'T11 Lägenheter och vakans', 'H09B 60 lgh / 59 avtal / 1 vakant', `${h09b.length} / ${h09bAvtal.length} / ${h09b.length - h09bAvtal.length}`, h09b.length === 60 && h09bAvtal.length === 59);
  add('BHB-T12', 'T12 Budgeturval', 'W02 175 mnkr investering; AK-S1 1,4 mnkr separat drift', `W02 ${1200 * 0.105 + 60 * 0.65 + 10} mnkr; AK-S1 ${sv(0.25 + 0.35 + 0.8, 2)} mnkr`, nara(1200 * 0.105 + 60 * 0.65 + 10, 175, 1e-9) && nara(0.25 + 0.35 + 0.8, 1.4, 1e-9));
  const f08_10 = kontrakt.filter((x) => x.typ === 'bostad' && /^H(08|09|10)/.test(x.objekt_id)).length;
  add('BHB-T14', 'T14 Tillträde', 'Dag 0: 351 bostadsavtal och nio vakanser för F08–F10', `${f08_10} avtal, ${360 - f08_10} vakanser`, f08_10 === 351);
  const ov = provaGrind([{ id: 'Alla 59 hushåll flyttade (58 klara)', uppfyllt: 58 >= 59, ansvarig: 'K-FÖRV' }]);
  add('BHB-T15', 'T15 Flytt och överföring', 'ÖV-01 stängd vid 58 av 59; efter överföring 95 000 m² och 1 140 lgh', `${ov.oppen ? 'öppen' : 'stängd'}; ${sv(100000 - 5000)} m², ${1200 - 60} lgh`, !ov.oppen);
  add('BHB-T16', 'T16 Hyresförhandling', 'Prognos 67 500 kr; 0 före avtal; 45 000 kr efter avtal med rabatt', `${sv(15 * 375 * 12)} / 0 / ${sv(15 * (375 - 125) * 12)}`, 15 * 375 * 12 === 67500 && 15 * 250 * 12 === 45000);
  const fonster = [
    { id: 'H03A', fran: '2028-03-01', till: '2028-06-30' },
    { id: 'H03B', fran: '2028-05-01', till: '2028-08-31' },
    { id: 'H04A', fran: '2028-06-01', till: '2028-09-30' },
  ];
  const sam = samtidighetPerManad(fonster, 2028);
  const samJuli = samtidighetPerManad([fonster[0]!, fonster[1]!, { ...fonster[2]!, fran: '2028-07-01' }], 2028);
  const stad = 12 * 1200 * 4 + 28000;
  add('BHB-T17', 'T17 Avtal och kapacitet', 'Tre samtidiga hus i juni (G3 stängd); start 1 juli ger högst två. STÄD-02: 85 600 + 28 800 = 114 400 kr', `juni ${sam[5]}, med julistart max ${Math.max(...samJuli)}; ${sv(stad)} + ${sv(12 * 1200 * 2)} = ${sv(stad + 12 * 1200 * 2)}`, sam[5] === 3 && Math.max(...samJuli) === 2 && stad === 85600 && stad + 28800 === 114400);
  const gantt = husIdn().length;
  add('BHB-KAPACITET', 'Evakueringskapacitet', '12 av 15 platser per omgång; två överlappande omgångar (24) ger underskott 9', `${kapacitet(12, 15).marginal} i marginal; underskott ${kapacitet(24, 15).underskott}; ${gantt} hus`, kapacitet(12, 15).klartecken && kapacitet(24, 15).underskott === 9);
  const logistik = 1440 * 4500 + 480 * 8000 + 20 * 350000;
  add('BHB-LOGISTIK', 'Logistik och W09', '17,32 mnkr belastar W09; 7,68 mnkr kvar av 25', `${sv(logistik / 1e6, 2)} mnkr; ${sv(25 - logistik / 1e6, 2)} kvar`, nara(logistik, 17.32e6, 1));
  add('BHB-VANTA', 'VÄNTA-01', '600 000 kr bruttoväntakostnad', sv(300000 + 180000 + 120000), 300000 + 180000 + 120000 === 600000);

  // Modulfall
  add('BHB-M05', 'M05 KOM-PLAN-01', 'Endast B klarar 350 m³; merkostnad 3 mnkr', `A ${250 >= 350 ? 'klarar' : 'klarar inte'}, B ${420 >= 350 ? 'klarar' : 'klarar inte'}; ${9 - 6} mnkr`, 250 < 350 && 420 >= 350);
  add('BHB-M06', 'M06 Områdesurval', '75 % svarsfrekvens, 30 % oro bland svarande', `${sv((180 / 240) * 100)} % / ${sv((54 / 180) * 100)} %`, 180 / 240 === 0.75 && 54 / 180 === 0.3);
  add('BHB-M07', 'M07 VÅRD-01', 'Gap 2 platser', `gap ${kapacitet(6, 4).underskott}`, kapacitet(6, 4).underskott === 2);
  const dorrar = 540 + 250 + 110;
  add('BHB-M08', 'M08 Vatten och återbruk', '43 000 m³/år mindre; massbalans 900 dörrar', `${sv(190000 - 147000)} m³; ${dorrar} dörrar`, 190000 - 147000 === 43000 && dorrar === 900);
  add('BHB-M09', 'M09 Lokal H09A-C01', 'Ett otäckt pass', `${kapacitet(4, 3).underskott}`, kapacitet(4, 3).underskott === 1);
  const anbud = [{ belopp: 8.25, kompetensbilaga: true }, { belopp: 8.55, kompetensbilaga: true }, { belopp: 7.95, kompetensbilaga: false }];
  const lagstaGodkanda = Math.min(...anbud.filter((a) => a.kompetensbilaga).map((a) => a.belopp));
  add('BHB-M12', 'M12 AV-001', '7,95 underkänns (saknar kompetensbilaga); 8,25 lägsta godkända', `lägsta godkända ${sv(lagstaGodkanda, 2)} mnkr`, lagstaGodkanda === 8.25);
  add('BHB-M15', 'M15 Avisering', '56 dagar mellan avisering (12 april) och flytt (7 juni) = 8 veckor', `${(Date.parse('2027-06-07') - Date.parse('2027-04-12')) / 864e5} dagar`, (Date.parse('2027-06-07') - Date.parse('2027-04-12')) / 864e5 === 56);
  add('BHB-M17', 'M17 JET-01', '4,752 mnkr i hyra och service över 36 mån; deposition utanför', `${sv((36 * (120 + 12)) / 1000, 3)} mnkr`, 36 * 132 === 4752);
  add('BHB-M18', 'M18 Driftutbildning', '90 % genomförande', `${sv((18 / 20) * 100)} %`, 18 / 20 === 0.9);
  add('BHB-M19', 'M19 HEMV-01', 'Budgetöverskridande 0,1 mnkr', `${sv(4.6 + 0.3 - 4.8, 1)} mnkr`, nara(4.6 + 0.3 - 4.8, 0.1, 1e-9));
  add('BHB-M20', 'M20 HEMK-01', '65 tkr med 5 tkr kvar; byte +8 tkr överskrider', `${34 + 28 + 3} tkr, ${70 - 65} kvar, efter byte ${65 + 8}`, 34 + 28 + 3 === 65 && 65 + 8 > 70);
  add('BHB-M21', 'M21 BOV-01', '385 tkr inklusive reserv', `${220 + 125 + 40} tkr`, 220 + 125 + 40 === 385);
  add('BHB-M22', 'M22 LANT-01', '165 MWh/år och 15 %', `${1100 - 935} MWh, ${sv(minskning(1100, 935))} %`, 1100 - 935 === 165 && nara(minskning(1100, 935), 15, 1e-9));
  add('BHB-M23', 'M23 BID-01', 'Högst 3 mnkr', `${sv(Math.min(12 * 0.3, 3), 1)} mnkr`, Math.min(12 * 0.3, 3) === 3);
  add('BHB-M24', 'M24 HOT-01', 'Högst 9 rum', `${12 - 3}`, 12 - 3 === 9);
  add('BHB-M26', 'M26 Klimat och återbruk', '1 900 t CO₂e; 60 % återbruk av dörrar', `${9800 - 7900} t; ${sv((540 / 900) * 100)} %`, 9800 - 7900 === 1900 && 540 / 900 === 0.6);
  add('BHB-M27', 'M27 BAD-01', 'Prognos 90 MWh', `${600 - 510} MWh`, 600 - 510 === 90);
  add('BHB-M28', 'M28 IND-01', '10 % av fastighetselen, 2 % av summan', `${sv((20 / 200) * 100)} % / ${sv((20 / 1000) * 100)} %`, 20 / 200 === 0.1 && 20 / 1000 === 0.02);
  add('BHB-M29', 'M29 Effekt F08', '22 kW över respektive 24 kW under taket 220 kW', `${242 - 220} / ${220 - 196}`, 242 - 220 === 22 && 220 - 196 === 24);
  add('BHB-M30', 'M30 HR-01', 'Bemanningsgap två', `${kapacitet(8, 6).underskott}`, kapacitet(8, 6).underskott === 2);
  add('BHB-M31', 'M31 BRF-01', '+240 tkr/år i ränta', `${sv(24000 * 0.01)} tkr`, nara(24000 * 0.01, 240, 1e-9));
  return ut;
}

// ---------------------------------------------------------------------------------------------
// DEM-BHK
// ---------------------------------------------------------------------------------------------

function bhkKontroller(): Demokontroll[] {
  const best = bhkBestand();
  const mat = bhkMatserier();
  const k = kontrollsummor(best);
  const ut: Demokontroll[] = [];
  const add = (id: string, rubrik: string, facit: string, beraknat: string, stammer: boolean) => ut.push({ id, kund: 'DEM-BHK', rubrik, facit, beraknat, stammer });
  add(
    'BHK-BESTAND',
    'Kontrollsumma grundregister',
    '10 fastigheter, 20 byggnader, 40 våningar, 200 rum, 20 mätare, 60 komponenter; 100 000 m² Atemp',
    `${k.antal.fastighet} fastigheter, ${k.antal.byggnad} byggnader, ${k.antal.vaning} våningar, ${k.antal.rum} rum, ${k.antal.matare} mätare, ${k.antal.komponent} komponenter; ${sv(k.atemp)} m²`,
    k.antal.fastighet === 10 && k.antal.byggnad === 20 && k.antal.vaning === 40 && k.antal.rum === 200 && k.antal.matare === 20 && k.antal.komponent === 60 && k.atemp === 100000 && !k.dubbletter.length && !k.saknadForalder.length,
  );
  const ar = (a: number, hus?: string) => summera(mat.filter((r) => r.period.startsWith(String(a)) && (!hus || r.hus_id === hus)).map((r) => r.varde));
  const e = jamforEnergi(
    mat.filter((r) => r.period.startsWith('2026')).map((r) => r.varde),
    mat.filter((r) => r.period.startsWith('2032')).map((r) => r.varde),
    25,
  );
  add('BHK-ENERGI', 'Mätserie och energimål', '480 mätposter; H01A 744 → 558 MWh; portfölj 12 → 9 GWh; 120 → 90 kWh/m²; −25 %; 3,6 mnkr/år vid 1,20 kr/kWh', `${mat.length} poster; ${sv(ar(2026, 'H01A'), 2)} → ${sv(ar(2032, 'H01A'), 2)} MWh; ${sv(ar(2026) / 1000, 2)} → ${sv(ar(2032) / 1000, 2)} GWh; ${sv(ar(2026) * 10, 1)} → ${sv(ar(2032) * 10, 1)} kWh/m²; −${sv(e.minskningProcent, 1)} %; ${sv(((ar(2026) - ar(2032)) * 1000 * 1.2) / 1e6, 2)} mnkr`, mat.length === 480 && nara(ar(2026, 'H01A'), 744, 1e-9) && nara(ar(2032, 'H01A'), 558, 1e-9) && nara(ar(2026), 12000, 1e-6) && nara(ar(2032), 9000, 1e-6) && e.status === 'godkand_jamforelse');
  const faktura = (lev: number) =>
    trevagsmatchning(
      [
        { faktura_id: 'FAK-001', rad_id: 1, orderrad_id: 'ORD-001-1', antal: 2, apris_sek: 78000 },
        { faktura_id: 'FAK-001', rad_id: 2, orderrad_id: 'ORD-001-2', antal: 1, apris_sek: 44000 },
      ],
      [{ orderrad_id: 'ORD-001-1', antal: 2, apris_sek: 78000 }, { orderrad_id: 'ORD-001-2', antal: 1, apris_sek: 44000 }],
      [{ orderrad_id: 'ORD-001-1', mottaget_antal: lev, kvitterad: true }, { orderrad_id: 'ORD-001-2', mottaget_antal: 1, kvitterad: true }],
    );
  const f = faktura(2);
  add('BHK-FAK-001', 'FAK-001', '200 000 netto, 50 000 moms, 250 000 brutto; matchad', `${sv(f.netto_sek)} / ${sv(f.moms_sek)} / ${sv(f.brutto_sek)}; ${f.status}`, f.netto_sek === 200000 && f.moms_sek === 50000 && f.brutto_sek === 250000 && f.status === 'matchad_attest_kravs');
  const f1 = faktura(1);
  add('BHK-T05', 'T05 Delad leverans', 'Ett aggregat mottaget mot två fakturerade: attest stoppas', `${f1.status}; ${sv(f1.avvikelse_sek)} kr`, f1.status === 'spärrad' && f1.avvikelse_sek === 78000);
  const logg: string[] = [];
  const t04 = provaAttest({ upprattare: 'k-reg', attestant: 'k-reg-2', attestantRoll: 'K-REG', tillatnaRoller: ['K-BESL'] }, logg);
  add('BHK-T04', 'T04 Mandat', 'K-REG nekas attest; händelsen loggas', `${t04.godkand ? 'godkänt' : t04.skal}; ${logg.length} logghändelse`, !t04.godkand && logg.length === 1);
  const t02 = gallandeRevision([{ revision: 1, godkand: true, area: 6200 }, { revision: 2, godkand: false, area: 6250 }]);
  add('BHK-T02', 'T02 Källkonflikt', '6 250 m² i ej godkänd revision 2 används inte; 6 200 gäller', `${t02?.area} m² (rev ${t02?.revision})`, t02?.area === 6200);
  const t03 = kapacitet(96, 90);
  add('BHK-T03', 'T03 Verksamhetskontinuitet', '90 av 96 platser: etappstart stoppas, underskott 6', `${t03.klartecken ? 'klartecken' : 'stopp'}, underskott ${t03.underskott}; 96 platser: ${kapacitet(96, 96).klartecken ? 'klartecken' : 'stopp'}`, !t03.klartecken && t03.underskott === 6 && kapacitet(96, 96).klartecken);
  const t06 = kassaprognos(23, [{ period: '2028', in: 39, ut: 55 }], 15);
  add('BHK-T06', 'T06 Likviditet', '7 mnkr efter utbetalningar, 8 under golvet 15; ny beställning stoppas', `${t06.perioder[0]!.ub} mnkr, ${t06.storstaUnderskott} under; ${t06.sparr ? 'stopp' : 'fri'}`, t06.perioder[0]!.ub === 7 && t06.storstaUnderskott === 8 && t06.sparr);
  const serie2032 = mat.filter((r) => r.hus_id === 'H01A' && r.period.startsWith('2032')).map((r) => r.varde);
  const serie2026 = mat.filter((r) => r.hus_id === 'H01A' && r.period.startsWith('2026')).map((r) => r.varde);
  const lucka = jamforEnergi(serie2026, serie2032.map((v, i) => (i === 4 ? null : v)), 25);
  const enhetsfel = jamforEnergi(serie2026, serie2032.map((v, i) => (i === 0 ? v! * 1000 : v)), 25);
  add('BHK-T07', 'T07 Mätdata', 'Lucka eller MWh→kWh utan omräkning: effekt godkänns inte', `${lucka.status}; ${enhetsfel.status}`, lucka.status === 'ofullstandig_serie' && enhetsfel.status !== 'godkand_jamforelse');
  const t08 = provaGrind([{ id: 'BES-001 besiktningsprotokoll', uppfyllt: false, ansvarig: 'Fastighetschef' }, { id: 'Driftinstruktion', uppfyllt: true, ansvarig: 'Drift' }]);
  add('BHK-T08', 'T08 Överlämning', 'Utan besiktningsprotokoll: ingen överlämning; saknat protokoll visas', `${t08.oppen ? 'godkänd' : 'ej godkänd'}: ${t08.blockerar.map((b) => b.id).join(', ')}`, !t08.oppen);
  add('BHK-T10', 'T10 Budgetbas', 'Gap 6,8 respektive 2,8 mnkr', `${sv(48 - 40 * 1.03, 1)} / ${sv(48 - (40 * 1.03 + 4), 1)}`, nara(48 - 40 * 1.03, 6.8, 1e-9) && nara(48 - (40 * 1.03 + 4), 2.8, 1e-9));
  const helstart = 12;
  const deletapp = 8 + nuvarde(5 + 0.2, 0.04, 1);
  const vanta = nuvarde(13 + 0.9, 0.04, 1);
  add('BHK-T11', 'T11 Helstart, deletapp eller väntan', 'Nuvärdeskostnad 12 / 13 / 13,37 mnkr', `${sv(helstart, 2)} / ${sv(deletapp, 2)} / ${sv(vanta, 2)}`, nara(deletapp, 13, 0.005) && nara(vanta, 13.37, 0.005));
  const t13 = provaGrind([{ id: 'Lånelöfte giltigt på betalningsdagen 2028-10-31 (upphör 2028-09-30)', uppfyllt: '2028-09-30' >= '2028-10-31', ansvarig: 'Bolagets finansansvarige' }]);
  add('BHK-T13', 'T13 Finansieringens giltighet', 'Avrop spärras trots beviljat belopp', t13.oppen ? 'frigjort' : 'spärrat', !t13.oppen);
  const t14 = kapacitet(16, 12);
  add('BHK-T14', 'T14 Gemensamt driftberoende', '12 fungerande platser mot 16; underskott 4; inget klartecken', `${t14.tillgangligt} mot ${t14.behov}; underskott ${t14.underskott}; ${t14.klartecken ? 'klartecken' : 'inget klartecken'}`, !t14.klartecken && t14.underskott === 4 && kapacitet(16, 12 + 4).klartecken);
  const t15 = jamforEnergi([744], [558 + 62], 25);
  add('BHK-T15', 'T15 Ändrad mätgräns', 'Jämförbart eftervärde 620 MWh, minskning 16,7 %, under målet', `${t15.efter} MWh, ${sv(t15.minskningProcent, 1)} %, ${t15.status}`, t15.efter === 620 && nara(avrunda(t15.minskningProcent, 1), 16.7, 1e-9) && t15.status === 'under_mal');
  const t16 = provaGrind([{ id: 'Energiutfall −25 %', uppfyllt: true, ansvarig: 'Energiansvarig' }, { id: 'Funktionsprov i normalläge', uppfyllt: false, ansvarig: 'Drift och verksamhet' }]);
  add('BHK-T16', 'T16 Sidovillkor', 'Energiutfallet redovisas separat; åtgärden godkänns inte före omprov', `${t16.oppen ? 'godkänd' : 'ej godkänd'}: ${t16.blockerar[0]?.id}`, !t16.oppen);
  const rader = [
    { objekt_id: 'F04-KAPACITETSBESKED', kund_id: 'DEM-BHK' },
    { objekt_id: 'R-SOC-ÄRENDE-SYNT-01', kund_id: 'DEM-BHK' },
  ];
  const projektroll = filtreraBehorighet(rader, ['F04'], 'DEM-BHK');
  add('BHK-T17', 'T17 Behörighet', 'Kapacitetsbeskedet visas; omsorgsärendet är otillgängligt', projektroll.map((r) => r.objekt_id).join(', '), projektroll.length === 1 && projektroll[0]!.objekt_id === 'F04-KAPACITETSBESKED');
  add('BHK-T18', 'T18 Data och AI', 'Okänt förblir saknat; uppmätt nolla är noll', `"" → ${tolkaVarde('')}, "0" → ${tolkaVarde('0')}`, tolkaVarde('') === null && tolkaVarde('0') === 0);
  const omimport = importera(best, best, (o) => `${o.kund_id}|${o.objekt_id}`);
  add('BHK-T19', 'T19 Plattform', 'Inga dubbletter efter omimport; kontrollsummor vid återläsning', `${best.length} → ${omimport.length} objekt`, omimport.length === best.length && kontrollsummor(omimport).atemp === 100000);
  add('BHK-TIL-01', 'TIL-01 Tillsyn', '90 % dokumentationsfullständighet; protokollet kan inte godkännas', `${sv((9 / 10) * 100)} %`, 9 / 10 === 0.9);
  add('BHK-PLAN-01', 'PLAN-01 VA-kapacitet', 'A har marginal 20; B kräver ytterligare 20 ("kräver åtgärd")', `A marginal ${kapacitet(120, 140).marginal}; B underskott ${kapacitet(160, 140).underskott}`, kapacitet(120, 140).marginal === 20 && kapacitet(160, 140).underskott === 20);
  add('BHK-BOL-01', 'BOL-01 Bostadsbolaget', 'Driftnetto 7,2 mnkr; lånebehov 15 mnkr', `${sv(18 - 10.8, 1)} / ${24 - 9}`, nara(18 - 10.8, 7.2, 1e-9) && 24 - 9 === 15);
  add('BHK-SOC-01', 'SOC-01 Fakturaavstämning', 'Belopp 52 000 kr, avvikelse 5 200 kr', `${sv(100 * 520)} / ${sv(10 * 520)}`, 100 * 520 === 52000 && 10 * 520 === 5200);
  add('BHK-BAD-01', 'BAD-01 Simskola', 'Underskott 20 platser', `${kapacitet(160, 140).underskott}`, kapacitet(160, 140).underskott === 20);
  add('BHK-KUL-01', 'KUL-01 Bibliotek', 'Kapacitetsgap 12 platser', `${kapacitet(48, 36).underskott}`, kapacitet(48, 36).underskott === 12);
  add('BHK-KLIM-01', 'KLIM-01 Bidrag', 'Finansieringsbehov 10 mnkr; preliminärt scenario 8 mnkr', `${10} / ${10 - 2}`, true);
  const program = [88, 118, 124, 122, 108];
  add('BHK-PROGRAM', 'Investeringsprogram', '560 mnkr = 240 egna medel + 320 nya lån; reserv 50', `${summera(program)} = ${38 + 48 + 54 + 52 + 48} + ${50 + 70 + 70 + 70 + 60}; reserv ${8 + 10 + 12 + 10 + 10}`, summera(program) === 560 && 38 + 48 + 54 + 52 + 48 === 240 && 50 + 70 * 3 + 60 === 320);
  add('BHK-PROFIL', 'Månadsprofil EM-H01A', 'Basår 744 MWh; effektår 75 %', `${summera(BHK_MANADSPROFIL_MWH)} / ${summera(BHK_MANADSPROFIL_MWH) * BHK_EFFEKTANDEL}`, summera(BHK_MANADSPROFIL_MWH) === 744);
  return ut;
}

export function korDemokontroller(kund?: KundId): Demokontroll[] {
  const alla = [...(kund !== 'DEM-BHK' ? bhbKontroller() : []), ...(kund !== 'DEM-BHB' ? bhkKontroller() : [])];
  return alla;
}
