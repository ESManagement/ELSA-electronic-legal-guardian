/**
 * Deterministiska beräkningar som demokundernas kontroller använder. Samma funktioner räknar fram
 * bilagornas facit, så att ett ändrat indatavärde ger ett nytt utfall i stället för ett hårdkodat svar.
 * Belopp räknas med full precision; avrundning sker först vid visning.
 */

/** Delar en årssumma i tolv heltal och lägger resten i december (bilagans regel för el och vatten). */
export function fordelaHeltal(arssumma: number): number[] {
  const bas = Math.floor(arssumma / 12);
  const manader = Array.from({ length: 12 }, () => bas);
  manader[11] = arssumma - bas * 11;
  return manader;
}

/** Fördelar en årssumma med procentandelar per månad. Andelarna måste summera till 100. */
export function fordelaAndelar(arssumma: number, andelar: readonly number[]): number[] {
  const summa = andelar.reduce((a, b) => a + b, 0);
  if (andelar.length !== 12 || Math.abs(summa - 100) > 1e-9) throw new Error('Månadsandelarna ska vara tolv och summera till 100 %');
  return andelar.map((p) => (arssumma * p) / 100);
}

export const summera = (v: readonly (number | null)[]) => v.reduce<number>((a, b) => a + (b ?? 0), 0);

export const avrunda = (v: number, dec = 2) => Math.round(v * 10 ** dec) / 10 ** dec;

/** Procentuell minskning från bas till efter. */
export const minskning = (bas: number, efter: number) => ((bas - efter) / bas) * 100;

// ---------------------------------------------------------------------------------------------
// Fakturakontroll: trevägsmatchning mot avtal/order, mottagen leverans och faktura.
// ---------------------------------------------------------------------------------------------

export interface Fakturarad {
  faktura_id: string;
  rad_id: number;
  orderrad_id: string;
  antal: number;
  apris_sek: number;
}

export interface Orderrad {
  orderrad_id: string;
  antal: number;
  apris_sek: number;
}

export interface Leveransrad {
  orderrad_id: string;
  mottaget_antal: number;
  kvitterad: boolean;
}

export type Matchningsstatus = 'matchad_attest_kravs' | 'spärrad';

export interface Matchningsutfall {
  status: Matchningsstatus;
  netto_sek: number;
  moms_sek: number;
  brutto_sek: number;
  /** Belopp över avtalat pris eller mottagen mängd, netto. */
  avvikelse_sek: number;
  avvikelser: string[];
  dubbletter: string[];
}

/**
 * Matchar fakturarader mot order och leverans. Ingen rad går till betalning härifrån: utfallet är
 * antingen "attest krävs" eller "spärrad". Dubbletter (samma faktura-ID och rad) räknas en gång.
 */
export function trevagsmatchning(
  rader: readonly Fakturarad[],
  order: readonly Orderrad[],
  leverans: readonly Leveransrad[],
  momssats = 0.25,
): Matchningsutfall {
  const sedda = new Set<string>();
  const dubbletter: string[] = [];
  const avvikelser: string[] = [];
  let netto = 0;
  let avvikelse = 0;
  for (const r of rader) {
    const nyckel = `${r.faktura_id}/${r.rad_id}`;
    if (sedda.has(nyckel)) {
      dubbletter.push(nyckel);
      continue;
    }
    sedda.add(nyckel);
    netto += r.antal * r.apris_sek;
    const o = order.find((x) => x.orderrad_id === r.orderrad_id);
    const l = leverans.find((x) => x.orderrad_id === r.orderrad_id);
    if (!o) {
      avvikelser.push(`${nyckel}: orderrad ${r.orderrad_id} saknas`);
      avvikelse += r.antal * r.apris_sek;
      continue;
    }
    if (r.apris_sek > o.apris_sek) {
      const d = (r.apris_sek - o.apris_sek) * r.antal;
      avvikelse += d;
      avvikelser.push(`${nyckel}: pris ${r.apris_sek} över avtalat ${o.apris_sek} (${d} kr netto)`);
    }
    const mottaget = l?.kvitterad ? l.mottaget_antal : 0;
    if (!l?.kvitterad) avvikelser.push(`${nyckel}: prestation inte kvitterad`);
    if (r.antal > mottaget) {
      const d = (r.antal - mottaget) * Math.min(r.apris_sek, o.apris_sek);
      if (l?.kvitterad) avvikelse += d;
      if (l?.kvitterad) avvikelser.push(`${nyckel}: ${r.antal} fakturerade mot ${mottaget} mottagna (${d} kr netto)`);
    }
  }
  const moms = netto * momssats;
  return {
    status: avvikelser.length ? 'spärrad' : 'matchad_attest_kravs',
    netto_sek: netto,
    moms_sek: moms,
    brutto_sek: netto + moms,
    avvikelse_sek: avvikelse,
    avvikelser,
    dubbletter,
  };
}

// ---------------------------------------------------------------------------------------------
// Likviditet, skuldtjänst och nuvärde
// ---------------------------------------------------------------------------------------------

export interface Kassaflode {
  period: string;
  in: number;
  ut: number;
}

export interface Kassaprognos {
  perioder: { period: string; ub: number; underGolv: number }[];
  lagsta: { period: string; ub: number };
  forstaUnderskridande: string | null;
  storstaUnderskott: number;
  sparr: boolean;
}

/** Utgående saldo per period mot ett likviditetsgolv. Spärr om någon period hamnar under golvet. */
export function kassaprognos(ib: number, floden: readonly Kassaflode[], golv: number): Kassaprognos {
  let saldo = ib;
  const perioder = floden.map((f) => {
    saldo += f.in - f.ut;
    return { period: f.period, ub: saldo, underGolv: Math.max(0, golv - saldo) };
  });
  const lagsta = perioder.reduce((a, b) => (b.ub < a.ub ? b : a), perioder[0]!);
  const forsta = perioder.find((p) => p.underGolv > 0)?.period ?? null;
  const storsta = Math.max(0, ...perioder.map((p) => p.underGolv));
  return { perioder, lagsta: { period: lagsta.period, ub: lagsta.ub }, forstaUnderskridande: forsta, storstaUnderskott: storsta, sparr: storsta > 0 };
}

/** Förenklad skuldtäckningsgrad: driftnetto ÷ (ränta + amortering). */
export const dscr = (driftnetto: number, skuldtjanst: number) => driftnetto / skuldtjanst;

/** Nuvärde av ett belopp som betalas om `ar` år. */
export const nuvarde = (belopp: number, ranta: number, ar: number) => belopp / (1 + ranta) ** ar;

/** Nuvärde av ett lika stort årsbelopp under `ar` år, första betalningen efter ett år. */
export const annuitetsfaktor = (ranta: number, ar: number) => (1 - (1 + ranta) ** -ar) / ranta;

// ---------------------------------------------------------------------------------------------
// Kapacitet och samtidighet
// ---------------------------------------------------------------------------------------------

export interface Kapacitetsutfall {
  behov: number;
  tillgangligt: number;
  underskott: number;
  marginal: number;
  klartecken: boolean;
}

export function kapacitet(behov: number, tillgangligt: number): Kapacitetsutfall {
  return {
    behov,
    tillgangligt,
    underskott: Math.max(0, behov - tillgangligt),
    marginal: Math.max(0, tillgangligt - behov),
    klartecken: tillgangligt >= behov,
  };
}

export interface Produktionsfonster {
  id: string;
  /** ÅÅÅÅ-MM-DD */
  fran: string;
  till: string;
}

/** Högsta antal samtidiga produktionsfönster per kalendermånad. */
export function samtidighetPerManad(fonster: readonly Produktionsfonster[], ar: number): number[] {
  return Array.from({ length: 12 }, (_, m) => {
    const start = `${ar}-${String(m + 1).padStart(2, '0')}-01`;
    const slut = `${ar}-${String(m + 1).padStart(2, '0')}-31`;
    return fonster.filter((f) => f.fran <= slut && f.till >= start).length;
  });
}

// ---------------------------------------------------------------------------------------------
// Energi och mätserier
// ---------------------------------------------------------------------------------------------

export interface Energijamforelse {
  bas: number;
  efter: number;
  minskningProcent: number;
  komplett: boolean;
  status: 'godkand_jamforelse' | 'ofullstandig_serie' | 'under_mal';
  forklaring: string;
}

/**
 * Jämför två serier på samma mätgräns. Ett saknat värde (null) är en lucka och stoppar
 * godkännandet; noll räknas som observerat nollvärde.
 */
export function jamforEnergi(bas: readonly (number | null)[], efter: readonly (number | null)[], malProcent: number): Energijamforelse {
  const komplett = bas.every((v) => v !== null) && efter.every((v) => v !== null) && bas.length === efter.length;
  const b = summera(bas);
  const e = summera(efter);
  const m = minskning(b, e);
  if (!komplett)
    return { bas: b, efter: e, minskningProcent: m, komplett, status: 'ofullstandig_serie', forklaring: 'Mätserien har en lucka. Effekten godkänns inte förrän luckan hanterats.' };
  if (m + 1e-9 < malProcent)
    return { bas: b, efter: e, minskningProcent: m, komplett, status: 'under_mal', forklaring: `Minskningen ${avrunda(m, 1)} % är under målet ${malProcent} %.` };
  return { bas: b, efter: e, minskningProcent: m, komplett, status: 'godkand_jamforelse', forklaring: 'Komplett och jämförbar serie.' };
}

/** Graddagsnormalisering: varmvatten + (årsvärme − varmvatten) × referens ÷ observerade graddagar. */
export const normalarskorrigera = (arsvarme: number, varmvatten: number, graddagar: number, referens: number) =>
  varmvatten + ((arsvarme - varmvatten) * referens) / graddagar;
