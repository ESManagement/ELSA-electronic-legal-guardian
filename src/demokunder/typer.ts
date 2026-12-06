/**
 * Gemensam datamodell för ELSA:s två demokunder. Fälten följer bilagornas logiska fältmodell
 * (kund_id, objekt_id, parent_id, objekttyp, källa, revision, status). Allt är syntetiskt.
 *
 * Tre nivåer hålls isär i hela modellen (bilagornas krav):
 *  - "Beskrivet": ägare, indata, kontroll och förväntat utfall är dokumenterade.
 *  - "Facit kontrollerat i demodata": ELSA:s egna beräkningar ger dokumentets facit (enhetstest).
 *  - "Testat i ELSA" / "Verifierat i verksamheten": kräver körbevis i en ELSA-miljö. Sätts aldrig här.
 */

export type KundId = 'DEM-BHB' | 'DEM-BHK';

export type Objekttyp =
  | 'fastighet'
  | 'hus'
  | 'byggnad'
  | 'entre'
  | 'vaning'
  | 'lagenhet'
  | 'rum'
  | 'lokal'
  | 'parkering'
  | 'stam'
  | 'komponent'
  | 'matare';

export type Areatyp = 'Atemp' | 'BOA' | 'LOA';

export interface Objekt {
  kund_id: KundId;
  objekt_id: string;
  parent_id: string | null;
  objekttyp: Objekttyp;
  namn?: string;
  /** Huvudarea. Fler areatyper ligger i `areor`. */
  area_m2?: number;
  areatyp?: Areatyp;
  areor?: Partial<Record<Areatyp, number>>;
  ar?: number;
  verksamhet?: string;
  attribut?: Record<string, string | number | boolean>;
  kalla: string;
  revision: number;
  status: string;
}

export type Kontraktstyp = 'bostad' | 'lokal' | 'parkering';

export interface Kontrakt {
  kund_id: KundId;
  kontrakt_id: string;
  objekt_id: string;
  typ: Kontraktstyp;
  /** Hushålls-ID för bostäder. Inga personuppgifter: boendebehov anges endast som anpassningskod i skyddad vy. */
  hushall_id?: string;
  start: string;
  manadshyra_sek: number;
  status: 'UTHYRD';
}

export type Medium = 'VARME' | 'EL' | 'VATTEN';
export type Matstatus = 'SIM_MÄTT' | 'SIM_MÅL';

export interface Matvarde {
  kund_id: KundId;
  hus_id: string;
  matar_id: string;
  /** ÅÅÅÅ-MM */
  period: string;
  medium: Medium;
  /** null = okänt/saknat värde. 0 = observerat nollvärde. */
  varde: number | null;
  enhet: 'kWh' | 'MWh' | 'm³';
  kalla: string;
  status: Matstatus;
  matgrans?: string;
}

/** Tabell ur bilagan, återgiven som data så att vyn och exporten använder samma källrader. */
export interface Tabell {
  id: string;
  rubrik: string;
  kolumner: string[];
  rader: (string | number)[][];
  not?: string;
}

export interface Handelse {
  datum: string;
  id: string;
  objekt: string;
  text: string;
  fas?: string;
}

export interface Modulrad {
  modul: string;
  namn: string;
  /** DEM-BHB: Kärna/Närliggande/Sidofall. DEM-BHK: Pilot/Sidospår/Separat. */
  spar: 'Kärna' | 'Närliggande' | 'Sidofall' | 'Pilot' | 'Sidospår' | 'Separat';
  krav?: string;
  indata: string;
  facit: string;
  /** Kontroll-ID i `kontroller.ts` som räknar fram facit, om det går att räkna. */
  kontroll?: string;
}

export interface Testfall {
  id: string;
  rubrik: string;
  indata: string;
  forvantat: string;
  moduler?: string[];
  granskare?: string;
  kontroll?: string;
}

export interface Demoroll {
  id: string;
  namn: string;
  beskrivning: string;
}

export interface Datarum {
  id: string;
  namn: string;
  innehall: string;
}

export interface Testfamilj {
  id: string;
  fran: number;
  till: number;
  tema: string;
  underlag: string;
  beviskrav: string;
}

export type Hinderstatus = 'Beredning · ej körd' | 'Test beskrivet · ej körd' | string;

export interface Hinder {
  nr: number;
  familj: string;
  variant: string;
  status: Hinderstatus;
  beviskrav: string;
}

export interface Kommunhindergrupp {
  fran: number;
  till: number;
  namn: string;
  moduler: string[];
  prov: string;
  ansvar: string;
}

export interface Nyckeltalsrad {
  etikett: string;
  varde: string;
  undertext?: string;
}

/** Körjournalens status. "Ej kört" tills körbevis finns i en ELSA-miljö. */
export type Korstatus = 'Ej kört' | 'Godkänt' | 'Underkänt' | 'Blockerat' | 'Ej tillämpligt';

export interface Demokund {
  id: KundId;
  namn: string;
  kortnamn: string;
  typ: 'kommun' | 'kommunalt bostadsbolag';
  version: string;
  datum: string;
  period: { basar: number; genomforande: string; effektar: number };
  kalla: string;
  agare: string;
  kontakt?: string;
  organisation: string;
  ingress: string;
  borjaHar: string;
  nyckeltal: Nyckeltalsrad[];
  roller: Demoroll[];
  datarum: Datarum[];
  kallregister: { id: string; innehall: string }[];
  /** Ägardirektiv (DEM-BHB) eller fullmäktigeuppdrag och beslutspunkter (DEM-BHK). */
  styrning: Tabell;
  beslut: Tabell;
  grindar: Tabell;
  fastigheter: Tabell;
  program: Tabell[];
  pilot: { rubrik: string; ingress: string; handelser: Handelse[]; facit: string };
  ekonomi: Tabell[];
  energi: Tabell[];
  risker: Tabell;
  scenarier: Tabell;
  modulmatris: Modulrad[];
  tester: Testfall[];
  felvarianter: Testfall[];
  korordning: string[];
  fordjupning: Tabell[];
  demomanus?: { tid: string; rubrik: string; text: string }[];
  importformat: Tabell;
}
