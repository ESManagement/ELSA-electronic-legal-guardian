import { describe, expect, it } from 'vitest';
import { Analys, jamforVersioner } from '../src/analysversion/analys.js';
import { sparaKorning, typadeVarden, vardetypEtikett } from '../src/analysversion/sparbarhet.js';
import { andraUppgift, hittaUppgift, listaUppgifter } from '../src/analysversion/uppgifter.js';
import type { Delegation } from '../src/arende/status.js';
import { Granskningslogg } from '../src/audit/granskningslogg.js';
import type { Aktor } from '../src/domain/typer.js';
import { STANDARDPARAMETRAR } from '../src/engine/redovisning.js';
import { exempelArsrakning, kr } from '../src/exempeldata.js';

/** Syntetiskt internt test. Inga verkliga personer eller ärenden. */

const HANDLAGGARE: Aktor = { id: 'handlaggare-synt-1', typ: 'manniska' };
const DELEGAT: Aktor = { id: 'delegat-synt-1', typ: 'manniska' };
const AI: Aktor = { id: 'utlasning', typ: 'ai' };
const DELEGATIONER: Delegation[] = [
  { delegatId: DELEGAT.id, arendetyper: ['redovisningsgranskning'], giltigFran: '2026-01-01', beslutsreferens: 'SYNT-DELEGATION-1' },
];
const T7 = 'transaktioner/T7/belopp';

function ny() {
  let t = Date.parse('2027-03-01T08:00:00Z');
  const klocka = () => new Date((t += 60_000));
  const logg = new Granskningslogg(klocka);
  const analys = new Analys('ANALYS-SYNT-1', exempelArsrakning(), STANDARDPARAMETRAR, HANDLAGGARE, logg, klocka);
  return { analys, logg };
}

function verifieraT7(a: Analys, kronor = -850) {
  return a.andraUppgifter([{ referens: T7, nytt: { varde: kr(kronor), status: 'verifierad' }, motivering: 'Beloppet avläst i originalhandlingen sida 2 rad 6.' }], HANDLAGGARE);
}

function utfall(v: { korning: { resultat: { kontrollId: string; avser?: string; utfall: string }[] } }, id: string, avser?: string) {
  return v.korning.resultat.find((r) => r.kontrollId === id && (avser === undefined || r.avser === avser))?.utfall;
}

const KVITTENS = [
  { nyckel: 'K-KATEGORI|T5', motivering: 'Kontantuttag förklarat i årsberättelsen, prövat som rimligt.' },
  { nyckel: 'K-DISPOSITION|T6', motivering: 'Bilen var lös egendom; samtycke krävdes inte enligt prövning.' },
];

describe('VÖ-03: ändringsspårning per uppgift', () => {
  it('kräver motivering och låter inte AI eller system verifiera', () => {
    const r = exempelArsrakning();
    const tid = new Date('2027-03-01T08:00:00Z');
    expect(() => andraUppgift(r, T7, { varde: kr(-850), status: 'verifierad' }, HANDLAGGARE, '  ', tid)).toThrow(/motivering/);
    expect(() => andraUppgift(r, T7, { varde: kr(-850), status: 'verifierad' }, AI, 'utläst', tid)).toThrow(/människa/);
    expect(() => andraUppgift(r, T7, { varde: 0, status: 'saknas' }, HANDLAGGARE, 'saknas', tid)).toThrow(/aldrig som noll/);
    expect(() => andraUppgift(r, 'transaktioner/T99/belopp', { varde: 1, status: 'verifierad' }, HANDLAGGARE, 'x', tid)).toThrow(/Okänd/);
  });

  it('AI får föreslå ett utläst värde, men det blir inte verifierat', () => {
    const r = exempelArsrakning();
    const { redovisning, andring } = andraUppgift(r, T7, { varde: kr(-850), status: 'utlast_ej_verifierad' }, AI, 'Maskinell utläsning', new Date());
    expect(hittaUppgift(redovisning, T7)!.uppgift.status).toBe('utlast_ej_verifierad');
    expect(andring.aktortyp).toBe('ai');
  });

  it('bevarar originalvärde och källa och lämnar den gamla redovisningen orörd', () => {
    const r = exempelArsrakning();
    const { redovisning, andring } = andraUppgift(r, T7, { varde: kr(-850), status: 'verifierad' }, HANDLAGGARE, 'Avläst i original', new Date('2027-03-01T08:00:00Z'));
    const efter = hittaUppgift(redovisning, T7)!.uppgift;
    expect(efter).toMatchObject({ originalvarde: '-?.?00', varde: -85000, status: 'verifierad', verifieradAv: HANDLAGGARE.id });
    expect(efter.kalla).toEqual({ handlingId: 'HANDLING-SYNT-ARSRAKNING-2026', sida: 2, plats: 'rad 6' });
    expect(hittaUppgift(r, T7)!.uppgift.status).toBe('olaslig');
    expect(andring).toMatchObject({ referens: T7, fore: { varde: null, status: 'olaslig' }, aktorId: HANDLAGGARE.id, motivering: 'Avläst i original' });
  });

  it('loggar varje ändring med version, före, efter och motivering i en obruten hashkedja', () => {
    const { analys, logg } = ny();
    verifieraT7(analys);
    const andringar = logg.handelser('ANALYS-SYNT-1').filter((h) => h.handelse === 'uppgift_andrad');
    expect(andringar).toHaveLength(1);
    expect(andringar[0]!.data).toMatchObject({ version: 2, referens: T7, originalvarde: '-?.?00', fore: { status: 'olaslig' }, efter: { varde: -85000 } });
    expect(Granskningslogg.verifieraKedja(logg.handelser()).ok).toBe(true);
  });

  it('listar alla uppgifter med unika referenser', () => {
    const refs = listaUppgifter(exempelArsrakning()).map((u) => u.referens);
    expect(new Set(refs).size).toBe(refs.length);
    expect(refs).toContain('saldon/K1/enligtBankbesked');
  });
});

describe('VÖ-04: sparad analysversion och omräkning', () => {
  it('skapar en ny version vid varje omräkning och lämnar tidigare versioner oförändrade', () => {
    const { analys } = ny();
    const v1 = analys.senaste;
    expect(v1.nummer).toBe(1);
    expect(utfall(v1, 'K-UNDERLAG')).toBe('kan_inte_bedomas');
    const v2 = verifieraT7(analys);
    expect(v2.nummer).toBe(2);
    expect(utfall(v2, 'K-UNDERLAG')).toBe('utford_utan_avvikelse');
    expect(utfall(analys.version(1), 'K-UNDERLAG')).toBe('kan_inte_bedomas');
    expect(analys.version(1).indataHash).toBe(v1.indataHash);
    expect(v2.indataHash).not.toBe(v1.indataHash);
  });

  it('visar vad som ändrats per kontroll, i sammanställningen och i uppgifterna', () => {
    const { analys } = ny();
    verifieraT7(analys);
    const d = analys.jamfor();
    expect(d).toMatchObject({ fran: 1, till: 2 });
    expect(d.uppgiftsandringar.map((a) => a.referens)).toEqual([T7]);
    const k = Object.fromEntries(d.kontroller.map((x) => [x.nyckel, [x.fore, x.efter]]));
    expect(k['K-UNDERLAG|']).toEqual(['kan_inte_bedomas', 'utford_utan_avvikelse']);
    expect(k['K-KONTOBALANS|K1']).toEqual(['kan_inte_bedomas', 'utford_utan_avvikelse']);
    expect(k['K-KONTOBALANS|K2']).toBeUndefined();
    expect(d.sammanstallning).toContainEqual({ falt: 'ejMedraknadePoster', fore: 1, efter: 0 });
    expect(d.sammanstallning).toContainEqual({ falt: 'externaUtbetalningar', fore: kr(-11_150), efter: kr(-12_000) });
    expect(d.oforandradeKontroller).toBeGreaterThan(0);
  });

  it('räknar om när en parameter ändras och visar parameterändringen', () => {
    const { analys } = ny();
    verifieraT7(analys, -900); // 50 kr differens på K1
    expect(utfall(analys.senaste, 'K-KONTOBALANS', 'K1')).toBe('avvikelse');
    expect(() => analys.andraParametrar({ toleransOre: 5000 }, HANDLAGGARE, ' ')).toThrow(/motivering/);
    const v3 = analys.andraParametrar({ toleransOre: 5000, toleransMotivering: 'Syntetiskt test av tolerans' }, HANDLAGGARE, 'Test av parameter');
    expect(v3.grund).toBe('parameterandring');
    expect(utfall(v3, 'K-KONTOBALANS', 'K1')).toBe('utford_utan_avvikelse');
    expect(analys.jamfor().parameterandringar.map((p) => p.parameter)).toEqual(['toleransOre', 'toleransMotivering']);
  });

  it('jämför över flera versioner och samlar alla uppgiftsändringar däremellan', () => {
    const { analys } = ny();
    verifieraT7(analys, -900);
    verifieraT7(analys, -850);
    const d = jamforVersioner(analys.version(1), analys.version(3), analys.versioner());
    expect(d.uppgiftsandringar).toHaveLength(2);
  });
});

describe('VÖ-05: analysstatus utkast, under granskning, godkänd', () => {
  it('en ny version börjar som utkast och kan inte godkännas direkt', () => {
    const { analys } = ny();
    expect(analys.senaste.status).toBe('utkast');
    const r = analys.godkann(DELEGAT, '2027-03-01', DELEGATIONER, KVITTENS);
    expect(r.ok).toBe(false);
  });

  it('misslyckade kontroller blockerar godkännande', () => {
    const { analys } = ny();
    analys.skickaTillGranskning(HANDLAGGARE);
    const hinder = analys.godkannandehinder(DELEGAT, '2027-03-01', DELEGATIONER, KVITTENS);
    expect(hinder.some((h) => h.startsWith('K-UNDERLAG|') && h.includes('kunde inte genomföras'))).toBe(true);
    expect(hinder.some((h) => h.startsWith('K-KONTOBALANS|K1'))).toBe(true);
  });

  it('kritisk avvikelse blockerar även med kvittens', () => {
    const { analys } = ny();
    verifieraT7(analys, -900);
    analys.skickaTillGranskning(HANDLAGGARE);
    const hinder = analys.godkannandehinder(DELEGAT, '2027-03-01', DELEGATIONER, [...KVITTENS, { nyckel: 'K-KONTOBALANS|K1', motivering: 'Liten differens' }]);
    expect(hinder).toEqual([expect.stringMatching(/^K-KONTOBALANS\|K1: kritisk avvikelse/)]);
  });

  it('kräver delegation (G-02), fyra ögon och kvittens av övriga avvikelser', () => {
    const { analys, logg } = ny();
    verifieraT7(analys);
    expect(() => analys.skickaTillGranskning(AI)).toThrow(/människa/);
    analys.skickaTillGranskning(HANDLAGGARE, 'Klar för granskning');

    const egen = analys.godkannandehinder(HANDLAGGARE, '2027-03-01', [...DELEGATIONER, { ...DELEGATIONER[0]!, delegatId: HANDLAGGARE.id }], KVITTENS);
    expect(egen.some((h) => h.startsWith('Fyra ögon'))).toBe(true);

    expect(analys.godkannandehinder(DELEGAT, '2027-03-01', [], KVITTENS)).toEqual([expect.stringMatching(/saknar giltig delegation/)]);
    expect(analys.godkannandehinder(DELEGAT, '2025-12-31', DELEGATIONER, KVITTENS)).toEqual([expect.stringMatching(/saknar giltig delegation/)]);
    expect(analys.godkannandehinder(DELEGAT, '2027-03-01', DELEGATIONER, [])).toEqual([
      expect.stringMatching(/^K-KATEGORI\|T5: avvikelsen måste kvitteras/),
      expect.stringMatching(/^K-DISPOSITION\|T6: avvikelsen måste kvitteras/),
    ]);

    const nekat = analys.godkann(DELEGAT, '2027-03-01', DELEGATIONER, KVITTENS.slice(0, 1));
    expect(nekat.ok).toBe(false);
    expect(logg.handelser().some((h) => h.handelse === 'analys_godkannande_nekat')).toBe(true);

    expect(analys.godkann(DELEGAT, '2027-03-01', DELEGATIONER, KVITTENS)).toEqual({ ok: true });
    const v2 = analys.senaste;
    expect(v2.status).toBe('godkand');
    expect(v2.kvitteradeAvvikelser).toEqual(KVITTENS);
    expect(v2.statushistorik.map((h) => h.till)).toEqual(['utkast', 'under_granskning', 'godkand']);
  });

  it('låser versionen under granskning och ger en ny utkastversion efter godkännande', () => {
    const { analys, logg } = ny();
    verifieraT7(analys);
    analys.skickaTillGranskning(HANDLAGGARE);
    expect(() => verifieraT7(analys, -800)).toThrow(/under granskning/);
    expect(() => analys.aterforTillUtkast(DELEGAT, '')).toThrow(/skäl/);
    analys.aterforTillUtkast(DELEGAT, 'Kontrollera beloppet igen');
    expect(analys.senaste.status).toBe('utkast');
    analys.skickaTillGranskning(HANDLAGGARE);
    expect(analys.godkann(DELEGAT, '2027-03-01', DELEGATIONER, KVITTENS).ok).toBe(true);

    const v3 = analys.andraUppgifter(
      [{ referens: 'ovrigaTillgangar/O1/varde', nytt: { varde: kr(23_500), status: 'verifierad' }, motivering: 'Rättat efter nytt fondbesked' }],
      HANDLAGGARE,
    );
    expect(v3).toMatchObject({ nummer: 3, status: 'utkast' });
    expect(analys.version(2).status).toBe('godkand');
    expect(Granskningslogg.verifieraKedja(logg.handelser()).ok).toBe(true);
  });
});

describe('VÖ-06: varje resultat kan spåras till sitt underlag', () => {
  it('alla belägg i en körning knyts till en uppgift eller förra årets balans', () => {
    const { analys } = ny();
    const v2 = verifieraT7(analys);
    const sparningar = sparaKorning(v2.indata, v2.korning);
    expect(sparningar.flatMap((s) => s.ejSparbara)).toEqual([]);
    expect(sparningar.filter((s) => s.underlag.length > 0).length).toBeGreaterThan(5);
  });

  it('från kontobalansen för K1 nås beloppet för T7 med originalvärde och källa', () => {
    const { analys } = ny();
    const v2 = verifieraT7(analys);
    const k1 = sparaKorning(v2.indata, v2.korning).find((s) => s.kontrollId === 'K-KONTOBALANS' && s.avser === 'K1')!;
    expect(k1.underlag).toContainEqual(
      expect.objectContaining({ referens: T7, originalvarde: '-?.?00', varde: -85000, status: 'verifierad', kalla: { handlingId: 'HANDLING-SYNT-ARSRAKNING-2026', sida: 2, plats: 'rad 6' } }),
    );
  });

  it('ingående saldo spåras även till förra årets verifierade balans', () => {
    const { analys } = ny();
    const v = analys.senaste;
    const ing = sparaKorning(v.indata, v.korning).find((s) => s.kontrollId === 'K-INGAENDE' && s.avser === 'K1')!;
    expect(ing.underlag.map((u) => u.ursprung)).toEqual(['uppgift', 'foregaende_verifierad_balans']);
  });
});

describe('VÖ-07: uppmätt, beräknat, prognos och bedömning hålls isär', () => {
  it('varje värde bär en typ, och motorn producerar inga prognoser', () => {
    const { analys } = ny();
    const v = analys.senaste;
    const varden = typadeVarden(v.indata, v.korning);
    expect(varden.every((x) => ['uppmatt', 'beraknat', 'prognos', 'bedomning'].includes(x.typ))).toBe(true);
    expect(varden.some((x) => x.typ === 'prognos')).toBe(false);
    expect(varden.filter((x) => x.grund.startsWith('sammanstallning.')).every((x) => x.typ === 'beraknat')).toBe(true);
    expect(varden.filter((x) => x.typ === 'uppmatt').every((x) => x.uppgiftsstatus !== undefined)).toBe(true);
  });

  it('ett oläsligt värde märks som inte verifierat, ett verifierat som uppmätt', () => {
    const { analys } = ny();
    const v1 = analys.senaste;
    const fore = typadeVarden(v1.indata, v1.korning).find((x) => x.grund === T7)!;
    expect(fore.varde).toBeNull();
    expect(vardetypEtikett(fore)).toBe('Uppmätt, inte verifierat (olaslig)');
    const v2 = verifieraT7(analys);
    const efter = typadeVarden(v2.indata, v2.korning).find((x) => x.grund === T7)!;
    expect(vardetypEtikett(efter)).toBe('Uppmätt');
    const diff = typadeVarden(v2.indata, v2.korning).find((x) => x.namn === 'K-KONTOBALANS K1: differens')!;
    expect(diff).toMatchObject({ typ: 'beraknat', varde: 0, enhet: 'ore' });
  });
});
