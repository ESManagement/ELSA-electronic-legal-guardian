import { describe, expect, it } from 'vitest';
import {
  BHB,
  BHK,
  DEMOKUNDER,
  HINDER_BHB,
  HINDERGRUPPER_BHK,
  TESTFAMILJER,
  bhbBestand,
  bhbKontrakt,
  bhbMatserier,
  bhkBestand,
  bhkMatserier,
  demokundfiler,
  faststallRegister,
  jamforEnergi,
  kassaprognos,
  kontrollsummor,
  korDemokontroller,
  lagenhetsplacering,
  trevagsmatchning,
} from '../src/index.js';

describe('Demokunder: bilagornas facit räknas fram ur demodata', () => {
  const alla = korDemokontroller();
  it.each(alla.map((k) => [k.id, k] as const))('%s', (_id, k) => {
    expect(k.stammer, `${k.rubrik}\nfacit: ${k.facit}\nberäknat: ${k.beraknat}`).toBe(true);
  });
  it('har kontroller för båda kunderna och unika ID:n', () => {
    expect(alla.filter((k) => k.kund === 'DEM-BHB').length).toBeGreaterThan(50);
    expect(alla.filter((k) => k.kund === 'DEM-BHK').length).toBeGreaterThan(25);
    expect(new Set(alla.map((k) => k.id)).size).toBe(alla.length);
  });
  it('varje kontroll-ID som modulmatris och tester pekar på finns', () => {
    const ids = new Set(alla.map((k) => k.id));
    for (const d of [BHB, BHK])
      for (const r of [...d.modulmatris, ...d.tester, ...d.felvarianter]) if (r.kontroll) expect(ids.has(r.kontroll), `${d.id} ${r.kontroll}`).toBe(true);
  });
});

describe('DEM-BHB · Björkhamnsbostäder', () => {
  const best = bhbBestand();
  it('numrerar lägenheter i entré- och våningsordning', () => {
    expect(lagenhetsplacering(1)).toMatchObject({ entre: 1, vaning: 1, stam: 'S1', typ: { rok: 2, boa: 45 } });
    expect(lagenhetsplacering(30)).toMatchObject({ entre: 1, vaning: 5, typ: { rok: 4 } });
    expect(lagenhetsplacering(60)).toMatchObject({ entre: 2, vaning: 5, stam: 'S3', typ: { rok: 4, boa: 85, hyra: 10625 } });
  });
  it('har bilagans exempelrader', () => {
    expect(best.find((o) => o.objekt_id === 'H01A-L01')).toMatchObject({ area_m2: 45, status: 'uthyrd', attribut: { rok: 2, hyra_sek_manad: 5625 } });
    expect(best.find((o) => o.objekt_id === 'H01A-L60')).toMatchObject({ area_m2: 85, status: 'vakant' });
    expect(best.some((o) => o.objekt_id === 'H01A-L01-BAD')).toBe(true);
    expect(bhbKontrakt().find((k) => k.kontrakt_id === 'HY-H01A-L01')).toMatchObject({ hushall_id: 'HH-H01A-L01', manadshyra_sek: 5625, start: '2024-01-01' });
    expect(bhbMatserier().find((m) => m.matar_id === 'H01A-VAR-01' && m.period === '2032-01')?.varde).toBe(57750);
  });
  it('har tolv hus med hiss och inga personuppgifter i kontrakten', () => {
    expect(best.filter((o) => o.objekt_id.endsWith('-HISS-01')).length).toBe(12);
    for (const k of bhbKontrakt()) expect(Object.keys(k)).not.toContain('personnummer');
  });
  it('stoppar fastställande när en area ändras', () => {
    const andrad = best.map((o) => (o.objekt_id === 'H01A' ? { ...o, areor: { ...o.areor, Atemp: 5500 } } : o));
    expect(faststallRegister(andrad, 100000).faststallt).toBe(false);
    expect(faststallRegister(best, 100000).faststallt).toBe(true);
  });
  it('spärrar felpris och övermängd men godkänner bas', () => {
    const order = [{ orderrad_id: 'PO-001', antal: 12, apris_sek: 105000 }];
    const lev = [{ orderrad_id: 'PO-001', mottaget_antal: 12, kvitterad: true }];
    expect(trevagsmatchning([{ faktura_id: 'F', rad_id: 1, orderrad_id: 'PO-001', antal: 12, apris_sek: 105000 }], order, lev).status).toBe('matchad_attest_kravs');
    expect(trevagsmatchning([{ faktura_id: 'F', rad_id: 1, orderrad_id: 'PO-001', antal: 12, apris_sek: 110000 }], order, lev).avvikelse_sek).toBe(60000);
  });
  it('har hinderregister 1–520 i 26 testfamiljer', () => {
    expect(HINDER_BHB.map((h) => h.nr)).toEqual(Array.from({ length: 520 }, (_, i) => i + 1));
    expect(TESTFAMILJER).toHaveLength(26);
    expect(HINDER_BHB.filter((h) => h.status.startsWith('Test beskrivet')).length).toBe(122);
    for (const h of HINDER_BHB) expect(h.status).toMatch(/ej körd$/);
  });
});

describe('DEM-BHK · Björkhamns kommun', () => {
  it('räknar inte in bolagets objekt i kommunens kontrollsummor', () => {
    const k = kontrollsummor(bhkBestand());
    expect(k.atemp).toBe(100000);
    expect(bhkBestand().every((o) => o.kund_id === 'DEM-BHK')).toBe(true);
    expect(bhbBestand().every((o) => o.kund_id === 'DEM-BHB')).toBe(true);
  });
  it('skalar månadsprofilen med Atemp / 6 200', () => {
    const h02b = bhkMatserier().find((m) => m.hus_id === 'H02B' && m.period === '2026-01')!;
    expect(h02b.varde).toBeCloseTo((90 * 4200) / 6200, 10);
  });
  it('stoppar effektgodkännande vid lucka och vid ändrad mätgräns', () => {
    expect(jamforEnergi([744], [null], 25).status).toBe('ofullstandig_serie');
    expect(jamforEnergi([744], [620], 25).status).toBe('under_mal');
    expect(jamforEnergi([744], [558], 25).status).toBe('godkand_jamforelse');
  });
  it('släpper inte nästa etapp när stressfallet hamnar under golvet', () => {
    expect(kassaprognos(23, [{ period: '2028', in: 39, ut: 55 }], 15)).toMatchObject({ sparr: true, storstaUnderskott: 8 });
    expect(kassaprognos(23, [{ period: '2028', in: 47, ut: 55 }], 15).sparr).toBe(false);
  });
  it('har spårbarhet mot alla 26 hindergrupper 1–520', () => {
    expect(HINDERGRUPPER_BHK).toHaveLength(26);
    expect(HINDERGRUPPER_BHK[0]!.fran).toBe(1);
    expect(HINDERGRUPPER_BHK.at(-1)!.till).toBe(520);
  });
});

describe('Importfiler', () => {
  it('ger samma radantal som registren och märker tester som ej körda', () => {
    const bhb = demokundfiler('DEM-BHB');
    expect(bhb['02_objekt.csv']!.trim().split('\n').length - 1).toBe(bhbBestand().length);
    expect(bhb['03_kontrakt.csv']!.trim().split('\n').length - 1).toBe(1170 + 38 + 560);
    expect(bhb['04_matvarden.csv']!.trim().split('\n').length - 1).toBe(1440);
    expect(bhb['18_hinder.csv']!.trim().split('\n').length - 1).toBe(520);
    expect(bhb['15_tester.csv']).toContain(';Ej kört');
    const bhk = demokundfiler('DEM-BHK');
    expect(bhk['04_matvarden.csv']!.trim().split('\n').length - 1).toBe(480);
    expect(bhk['03_kontrakt.csv']).toBeUndefined();
    expect(Object.keys(DEMOKUNDER)).toEqual(['DEM-BHB', 'DEM-BHK']);
  });
});
