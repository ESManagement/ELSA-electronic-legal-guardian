/**
 * DEM-BHK · Björkhamns kommun. Fiktiv kommun med 32 000 invånare som rustar upp sina
 * verksamhetslokaler 2027–2031 medan skola, omsorg och fritid håller öppet.
 * Källa: bilagan "ELSA Demokommun", version 2.0, 6 december 2026. Allt är syntetiskt.
 * Björkhamnsbostäder (DEM-BHB) har eget datarum; bolagets belopp ingår inte i kommunens kontrollsummor.
 */
import type { Demokund, Matvarde, Objekt } from './typer.js';

const K = 'DEM-BHK' as const;

export const BHK_FASTIGHETER = [
  { id: 'F01', namn: 'Björkskolan', verksamhet: 'utbildning', atemp: [6200, 3800], etappstart: 2027 },
  { id: 'F02', namn: 'Tallängsskolan', verksamhet: 'utbildning', atemp: [5800, 4200], etappstart: 2027 },
  { id: 'F03', namn: 'Ekbackens förskolecampus', verksamhet: 'utbildning', atemp: [5400, 4600], etappstart: 2028 },
  { id: 'F04', namn: 'Solgläntans omsorgscenter', verksamhet: 'omsorg', atemp: [6500, 3500], etappstart: 2028 },
  { id: 'F05', namn: 'Ängsgårdens omsorgscenter', verksamhet: 'omsorg', atemp: [6200, 3800], etappstart: 2029 },
  { id: 'F06', namn: 'Stadshuset', verksamhet: 'kommunledning', atemp: [7000, 3000], etappstart: 2029 },
  { id: 'F07', namn: 'Biblioteket och kulturhuset', verksamhet: 'kultur', atemp: [6000, 4000], etappstart: 2030 },
  { id: 'F08', namn: 'Björkhallen och simhallen', verksamhet: 'fritid', atemp: [5600, 4400], etappstart: 2030 },
  { id: 'F09', namn: 'Servicegården', verksamhet: 'teknik', atemp: [5200, 4800], etappstart: 2031 },
  { id: 'F10', namn: 'Medborgarhuset', verksamhet: 'kultur', atemp: [5100, 4900], etappstart: 2031 },
] as const;

/** Basårets månadsprofil för EM-H01A i MWh (6 200 m² Atemp). Övriga byggnader skalas med Atemp / 6 200. */
export const BHK_MANADSPROFIL_MWH = [90, 84, 78, 66, 54, 42, 36, 39, 48, 63, 69, 75] as const;
/** Effektåret 2032 är 75 % av varje basvärde. */
export const BHK_EFFEKTANDEL = 0.75;

const obj = (o: Omit<Objekt, 'kund_id' | 'kalla' | 'revision' | 'status'> & Partial<Pick<Objekt, 'status' | 'kalla'>>): Objekt => ({
  kund_id: K,
  kalla: 'Fastighetsregister R-KOM (syntetiskt utdrag)',
  revision: 1,
  status: 'aktiv',
  ...o,
});

export const bhkByggnader = () =>
  BHK_FASTIGHETER.flatMap((f) => (['A', 'B'] as const).map((s, i) => ({ id: `H${f.id.slice(1)}${s}`, fastighet: f.id, atemp: f.atemp[i]!, verksamhet: f.verksamhet })));

/** 10 fastigheter, 20 byggnader, 40 våningar, 200 rum, 20 mätare och 60 komponenter. */
export function bhkBestand(): Objekt[] {
  const ut: Objekt[] = [];
  for (const f of BHK_FASTIGHETER) {
    ut.push(obj({ objekt_id: f.id, parent_id: null, objekttyp: 'fastighet', namn: `${f.id} ${f.namn}`, area_m2: f.atemp[0] + f.atemp[1], areatyp: 'Atemp', verksamhet: f.verksamhet, attribut: { etappstart: f.etappstart } }));
  }
  for (const b of bhkByggnader()) {
    ut.push(obj({ objekt_id: b.id, parent_id: b.fastighet, objekttyp: 'byggnad', area_m2: b.atemp, areatyp: 'Atemp', verksamhet: b.verksamhet }));
    for (const v of [1, 2]) {
      const vaning = `${b.id}-0${v}`;
      ut.push(obj({ objekt_id: vaning, parent_id: b.id, objekttyp: 'vaning', verksamhet: b.verksamhet }));
      for (let r = 1; r <= 5; r++) ut.push(obj({ objekt_id: `${vaning}-0${r}`, parent_id: vaning, objekttyp: 'rum', verksamhet: b.verksamhet }));
    }
    ut.push(obj({ objekt_id: `EM-${b.id}`, parent_id: b.id, objekttyp: 'matare', kalla: 'Energiuppföljning R-KOM (syntetiskt utdrag)', attribut: { matgrans: 'MG-01', enhet: 'MWh' } }));
    for (const k of ['VENT', 'VÄRME', 'STYR']) ut.push(obj({ objekt_id: `${b.id}-${k}`, parent_id: b.id, objekttyp: 'komponent', attribut: { typkod: k } }));
  }
  return ut;
}

/** 20 byggnader × 12 månader × 2 år = 480 mätposter i MWh, full precision. */
export function bhkMatserier(): Matvarde[] {
  const ut: Matvarde[] = [];
  for (const ar of [2026, 2032] as const)
    for (const b of bhkByggnader())
      BHK_MANADSPROFIL_MWH.forEach((bas, i) => {
        const v = (bas * b.atemp) / 6200;
        ut.push({ kund_id: K, hus_id: b.id, matar_id: `EM-${b.id}`, period: `${ar}-${String(i + 1).padStart(2, '0')}`, medium: 'VARME', varde: ar === 2026 ? v : v * BHK_EFFEKTANDEL, enhet: 'MWh', kalla: 'R-KOM', status: 'SIM_MÄTT', matgrans: 'MG-01' });
      });
  return ut;
}

export const BHK: Demokund = {
  id: 'DEM-BHK',
  namn: 'Björkhamns kommun',
  kortnamn: 'Björkhamns kommun',
  typ: 'kommun',
  version: '2.0',
  datum: '2026-12-06',
  period: { basar: 2026, genomforande: '2027–2031', effektar: 2032 },
  kalla: 'ELSA Demokommun.docx, v2.0, 6 december 2026',
  agare: 'Kommunen är kund och fastighetsägare; förvaltningarna är lokalanvändare.',
  organisation: 'Fiktiv kommun med 32 000 invånare. Kommunfullmäktige sätter ramarna, kommunstyrelsen följer portföljen och nämnderna beslutar inom sina mandat.',
  ingress:
    'Demot börjar med en fuktfläck och bristande ventilation i ett klassrum på Björkskolan. För skolledningen handlar det om var undervisningen kan fortsätta, för driften om en signal som behöver utredas, och för ekonomin och nämnden om vad det kostar att åtgärda och vad som händer om kommunen väntar.',
  borjaHar: 'Börja med skolpiloten: öppna Björkskolans felanmälan FA-001 och följ signalen till beslut och det underlag som visar om åtgärden fungerade.',
  nyckeltal: [
    { etikett: 'Atemp', varde: '100 000 m²', undertext: '10 fastigheter, 20 byggnader' },
    { etikett: 'Investering 2027–2031', varde: '560 mnkr', undertext: 'Inklusive 50 mnkr reserv' },
    { etikett: 'Energi', varde: '12 → 9 GWh', undertext: '−25 % i effektåret 2032' },
    { etikett: 'Ersättningsplatser', varde: '96 elever', undertext: 'Villkor för etappstart F01' },
  ],
  roller: [
    { id: 'K-REG', namn: 'Registrerar underlag', beskrivning: 'Får inte attestera.' },
    { id: 'K-PL', namn: 'Projektledare', beskrivning: 'Leder projektet och samordnar arbetsfönster.' },
    { id: 'K-EKO', namn: 'Ekonomi', beskrivning: 'Stämmer av kostnad och likviditet; spärrar beställning under golvet.' },
    { id: 'K-GR', namn: 'Granskare', beskrivning: 'Oberoende granskning.' },
    { id: 'K-BESL', namn: 'Beslutar', beskrivning: 'Behörig beslutsfattare enligt delegation.' },
    { id: 'K-REV', namn: 'Revision', beskrivning: 'Läser besluts- och ändringsloggar; läser endast tilldelade underlag.' },
  ],
  datarum: [
    { id: 'R-KOM', namn: 'Kommunledning, teknik och utbildning', innehall: 'Fastighetsregister, drift, energi, ekonomi, projekt, diarium och invånarinformation.' },
    { id: 'R-TIL', namn: 'Miljö- och tillsynsfunktion', innehall: 'Tillsynsärenden; lämnar endast godkänt protokoll eller beslutad status.' },
    { id: 'R-PLAN', namn: 'Samhällsbyggnad och VA', innehall: 'Planversion, exploateringskalkyl och kapacitetsbesked.' },
    { id: 'R-SOC', namn: 'Socialförvaltning och omsorg', innehall: 'Separata ärenden; till fastighetsprojektet lämnas bara aggregerat kapacitetsbehov.' },
    { id: 'R-BOL', namn: 'Björkhamnsbostäder Demo AB', innehall: 'Eget datarum, egen budget och bolagsstyrelsens beslut (DEM-BHB).' },
  ],
  kallregister: [
    { id: 'R-KOM · H01A/EM-H01A', innehall: 'Fastighetsregister, drift och energi' },
    { id: 'R-KOM/R-BOL · PRJ-001/FAK-001, BOL-01', innehall: 'Ekonomi, inköp och projekt' },
    { id: 'R-PLAN → R-BOL · PLAN-01', innehall: 'Karta, plan och VA' },
    { id: 'R-TIL och R-SOC → R-KOM', innehall: 'Tillsyn och omsorg' },
    { id: 'R-KOM · KS-01, ARK-01, INV-01', innehall: 'Diarieföring och invånarinformation' },
  ],
  styrning: {
    id: 'KF-2026-041',
    rubrik: 'Fullmäktigeuppdrag KF-2026-041 och beslutsmandat',
    kolumner: ['Beslutspunkt', 'Beslutsansvar', 'Underlag före beslut'],
    rader: [
      ['BESL-001 · Programram', 'Kommunfullmäktige fastställer investeringsram och effektmål.', 'Budget, alternativ och finansieringsplan.'],
      ['BESL-002 · Etappstart', 'Tekniska nämnden frigör etappen inom ramen. Utbildningsnämnden bekräftar ersättningslokaler.', 'Kostnadsprognos, tillgängliga platser och riskbild.'],
      ['BESL-003 · Tilldelning', 'Upphandlingsansvarig fattar demobeslut enligt fiktiv delegation.', 'Utvärderingsprotokoll, budgetkontroll och jävsdeklaration.'],
      ['BESL-004 · Överlämning', 'Fastighetschef godkänner driftöverlämning efter oberoende granskning.', 'Besiktningsprotokoll, driftinstruktioner och garantiregister.'],
      ['BESL-005 · Effekt', 'Tekniska nämnden godkänner effektrapport; kommunstyrelsen följer portföljen.', 'Jämförbar mätserie och avstämning mot programmet.'],
    ],
    not: 'Registrering, granskning och attest utförs av skilda roller. Omsorgsfall och valstickprov körs i separata datarum med syntetiska identiteter.',
  },
  beslut: {
    id: 'PORTFOLJRISKER',
    rubrik: 'Kommunledningens beslutsöversikt · portföljrisker',
    kolumner: ['Portföljrisk', 'Beslut att ta', 'Ansvariga', 'Uppföljning'],
    rader: [
      ['F03–F04 · Likviditet 2028', 'Pausa nya beställningar tills finansiering eller omplanering klarar golvet.', 'K-EKO räknar om; beställaren frigör efter kvittens.', 'Stressfallet 7 mnkr mot golvet 15 mnkr (T06).'],
      ['Investeringsprogrammet · Kostnadsöverdrag', 'Pröva omprioritering om prognosen överskrider etappens ram inklusive reserv.', 'Projektchef tar fram alternativ; K-EKO räknar om.', 'Reviderad kostnad, reserv och konsekvens i kvartalsrapporten.'],
      ['Björkskolan och Solgläntan · Verksamhetsavbrott', 'Frigör inte etappen förrän verksamheten bekräftat ersättningskapacitet.', 'Utbildningsförvaltningen respektive omsorgsansvarig.', '96 skolplatser respektive 16 omsorgsplatser (T03, T14).'],
      ['Stationsområdet · Otillräcklig VA-kapacitet', 'Låt bolaget bereda alternativ B men avvakta genomförandebeslut.', 'Planägaren samordnar; VA bekräftar kapaciteten.', 'Daterat VA-besked för ytterligare 20 bostäder (PLAN-01, T20).'],
      ['Björkhamnsbostäder · Finansieringen löper ut', 'Håll inne avropet tills finansiering som täcker slutbetalningen är styrkt.', 'Bolagets finansansvarige.', 'Lånelöftets giltighet mot betalningsplanen (BOL-01, T13).'],
      ['Björkskolan · Osäkert energiutfall', 'Godkänn effekten först när mätningen är jämförbar och funktionsprovet godkänt.', 'Energiansvarig, drift och skolverksamhet.', 'EFF-001 och BESL-005 (T15–T16).'],
    ],
    not: 'KS-02: behåll ramen men pausa nya beställningar för etapp F03–F04. Ett godkänt finansieringsbesked stänger inte kapacitetsfrågan, och en godkänd kapacitetsplan stänger inte finansieringsfrågan.',
  },
  grindar: {
    id: 'GRINDAR',
    rubrik: 'Beslutsgrindar och rapportering',
    kolumner: ['Grind', 'Underlag och ansvar', 'Beslut'],
    rader: [
      ['G1 · Klart för beredning', 'Processägaren bekräftar syfte, objekt, källor och preliminära alternativ.', 'Utred vidare, avgränsa eller pausa med ansvarig och nytt datum.'],
      ['G2 · Klart för beställning', 'Beställare, ekonomi och verksamhet kvitterar mandat, finansiering, tillträde och kapacitet.', 'Frigör angiven etapp. Ett godkänt beslutsunderlag räcker inte ensamt.'],
      ['G3 · Klart för återöppning', 'Fastighetschef och verksamhetsansvarig bekräftar prov, instruktioner, behörighet och beredskap.', 'Öppna eller ge i uppdrag att rätta och prova om.'],
      ['G4 · Verifierad effekt', 'Energiansvarig och verksamhet jämför mätperiod, mätgräns och sidovillkor.', 'Godkänn utfall, avgränsa slutsatsen eller förläng mätningen.'],
    ],
  },
  fastigheter: {
    id: 'GRUNDREGISTER',
    rubrik: 'Grundregister: fastigheter och byggnader (samtliga ägs av DEM-BHK)',
    kolumner: ['Fastighet', 'Byggnader', 'Atemp, m² A / B', 'Etappstart'],
    rader: BHK_FASTIGHETER.map((f) => [`${f.id} · ${f.namn}`, `H${f.id.slice(1)}A / H${f.id.slice(1)}B`, `${f.atemp[0].toLocaleString('sv-SE')} / ${f.atemp[1].toLocaleString('sv-SE')}`, f.etappstart]),
    not: 'Två våningar (01–02) per byggnad och fem rum (01–05) per våning, t.ex. H01A-01-03. Energimätare EM-<byggnad> och komponenterna VENT, VÄRME och STYR. Kontrollsumma: 10 fastigheter, 20 byggnader, 40 våningar, 200 rum, 20 mätare, 60 komponenter.',
  },
  program: [
    {
      id: 'INVESTERINGSPROGRAM',
      rubrik: 'Investeringsprogram 2027–2031 (ventilation, värme och styrning)',
      kolumner: ['År', 'Fastigheter', 'Investering, mnkr', 'Varav reserv', 'Egna medel', 'Nya lån'],
      rader: [
        [2027, 'F01–F02', 88, 8, 38, 50],
        [2028, 'F03–F04', 118, 10, 48, 70],
        [2029, 'F05–F06', 124, 12, 54, 70],
        [2030, 'F07–F08', 122, 10, 52, 70],
        [2031, 'F09–F10', 108, 10, 48, 60],
      ],
      not: 'Totalt 560 mnkr, varav 50 mnkr reserv, 240 mnkr egna medel och 320 mnkr nya lån. Verksamheterna planerar arbetet i lov, stängningsveckor eller avgränsade zoner.',
    },
    {
      id: 'BESLUTSOVNING',
      rubrik: 'Beslutsövning PRJ-001: helstart, deletapp eller väntan (mnkr, kalkylränta 4 %)',
      kolumner: ['Alternativ', 'År 0', 'Investering år 1', 'Merkostnad år 1', 'Nuvärdeskostnad'],
      rader: [
        ['Helstart', 12, 0, 0, 12],
        ['Deletapp', 8, 5, '0,2', 13],
        ['Vänta ett år', 0, 13, '0,9', '13,37'],
      ],
      not: 'Helstart om finansieringsperioden täcker slutbetalningen och utbildningsverksamheten bekräftar 96 platser. Vid väntan anges ansvar för skyddsåtgärder och ny beslutsdag.',
    },
    {
      id: 'BUDGETOVNING',
      rubrik: 'Budgetövning: uppräkning eller behovsplan (syntetiskt delbestånd)',
      kolumner: ['Alternativ', 'Ram, mnkr', 'Behov, mnkr', 'Gap, mnkr'],
      rader: [
        ['Uppräkning 40 × 1,03', '41,2', 48, '6,8'],
        ['Omprioritering (+4 efter särskilt beslut)', '45,2', 48, '2,8'],
        ['Behovsplan', 48, 48, 0],
      ],
      not: 'Behov: 15 kravstyrda + 18 riskkritiska + 15 planerat underhåll. Inom uppräknad ram ryms 8,2 mnkr planerat underhåll. Beloppen ingår inte i programramen.',
    },
  ],
  pilot: {
    rubrik: 'Pilot H01A Björkskolan: från felanmälan till garanti',
    ingress: 'Ärende-ID, byggnads-ID och besluts-ID ska följa underlagen även när flera förvaltningar arbetar i samma projekt.',
    handelser: [
      { datum: '2027-01-18', id: 'FA-001', objekt: 'H01A-01-03', fas: 'Upptäck', text: 'Personal anmäler fuktfläck och bristande ventilation. Fastighetsdrift stänger rummet och öppnar utredning.' },
      { datum: '2027-02-15', id: 'UTR-001', objekt: 'H01A', fas: 'Upptäck', text: 'Besiktningen skiljer akut fuktsåtgärd från planerad ventilationsmodernisering. 96 platser bokas för 96 berörda elever.' },
      { datum: '2027-04-15', id: 'PRJ-001', objekt: 'H01A', fas: 'Besluta', text: 'Pilot knyts till BESL-002. Prognos 12 mnkr inom F01–F02:s ram; godkänd evakueringsplan bifogas.' },
      { datum: '2027-06-10', id: 'AVT-001', objekt: 'PRJ-001', fas: 'Besluta', text: 'Upphandlingsprotokoll och avtal knyts till BESL-003. Beställningsrad och leverans kopplas till samma projekt och objekt.' },
      { datum: '2027-08-13', id: 'BES-001', objekt: 'H01A', fas: 'Genomför', text: 'Godkänd besiktning, driftutbildning och funktionskontroll. Lokalen öppnar när fastighetschef och skolledning lämnat klartecken.' },
      { datum: '2027-08-16', id: 'FAK-001', objekt: 'PRJ-001 · H01A-VENT', fas: 'Genomför', text: 'Faktura från LEV-DEMO-01: 200 000 kr netto, 50 000 kr moms, 250 000 kr brutto. Förfaller 2027-09-15.' },
      { datum: '2027-08-16', id: 'GAR-001', objekt: 'H01A-VENT', fas: 'Följ upp', text: 'Demogaranti till 2029-08-15; garantikontroll 2029-06-15.' },
      { datum: '2033-02-15', id: 'EFF-001', objekt: 'EM-H01A', fas: 'Följ upp', text: 'Effektåret 2032 jämförs med 2026; rapporten länkas till BESL-005.' },
    ],
    facit: 'Pilotfacit: 744 → 558 MWh, 120 → 90 kWh/m². Portföljfacit: 12 → 9 GWh. Om endast ett aggregat är mottaget stoppas attesten.',
  },
  ekonomi: [
    {
      id: 'FAK-001',
      rubrik: 'Faktura FAK-001 och avstämning',
      kolumner: ['Order / leverans', 'Fakturarad', 'Antal', 'À-pris, kr', 'Netto, kr'],
      rader: [
        ['ORD-001-1 / LEV-001-1', 'Ventilationsaggregat', 2, '78 000', '156 000'],
        ['ORD-001-2 / LEV-001-2', 'Driftsättning och funktionsprov', 1, '44 000', '44 000'],
      ],
      not: 'Fakturafacit: 200 000 kr netto, 50 000 kr moms (25 %), 250 000 kr brutto. Kontera på PRJ-001 och H01A-VENT.',
    },
    {
      id: 'STRESS-2028',
      rubrik: 'Betalningsberedskap: stressfall 2028 (mnkr)',
      kolumner: ['Post', 'mnkr'],
      rader: [
        ['Likvida medel vid periodstart', 23],
        ['Säkrade inbetalningar', 39],
        ['Utbetalningar', 55],
        ['Kvar efter utbetalningar', 7],
        ['Likviditetsgolv', 15],
        ['Under golvet', 8],
      ],
      not: 'K-EKO spärrar ny beställning tills prognosen klarar golvet. En årsbudget i balans räcker inte för att släppa nästa etapp.',
    },
    {
      id: 'BOL-01',
      rubrik: 'BOL-01: kommunalt bostadsbolag (separat datarum R-BOL)',
      kolumner: ['Post', 'mnkr'],
      rader: [
        ['Hyresintäkter', 18],
        ['Driftkostnader', '10,8'],
        ['Driftnetto', '7,2'],
        ['Testinvestering', 24],
        ['Egna medel', 9],
        ['Lånebehov', 15],
      ],
      not: 'En utebliven finansieringsbekräftelse stoppar beställning. Bolagets belopp blandas inte in i DEM-BHK:s budget.',
    },
  ],
  energi: [
    {
      id: 'EM-H01A',
      rubrik: 'EM-H01A: syntetiska månadsvärden (MWh)',
      kolumner: ['Period', 'Basår 2026', 'Effektår 2032'],
      rader: [
        ['Jan', 90, '67,5'], ['Feb', 84, 63], ['Mar', 78, '58,5'], ['Apr', 66, '49,5'], ['Maj', 54, '40,5'], ['Jun', 42, '31,5'],
        ['Jul', 36, 27], ['Aug', 39, '29,25'], ['Sep', 48, 36], ['Okt', 63, '47,25'], ['Nov', 69, '51,75'], ['Dec', 75, '56,25'],
        ['Helår H01A', 744, 558],
      ],
      not: 'Övriga byggnader: multiplicera månadsraden med byggnadens Atemp / 6 200. Effektåret är 75 % av basvärdet. Summera med full precision och avrunda först vid visning.',
    },
    {
      id: 'SCENARIO-ENERGI',
      rubrik: 'Energimål',
      kolumner: ['Mått', '2026', '2032'],
      rader: [
        ['Portfölj, GWh', '12,0', '9,0'],
        ['kWh/m² Atemp', 120, 90],
        ['Besparing vid 1,20 kr/kWh, mnkr/år', '–', '3,6'],
      ],
      not: 'T15: om eftervärdet utelämnar en last på 62 MWh blir den jämförbara minskningen 16,7 %, under målet.',
    },
  ],
  risker: {
    id: 'RISKER',
    rubrik: 'Betalningsberedskap och risker',
    kolumner: ['Risk', 'Utlösare', 'Ansvar och åtgärd'],
    rader: [
      ['Ersättningslokaler saknas', 'Färre bokade platser än elever i berörd zon.', 'Utbildningsförvaltningen bokar fler platser eller flyttar byggstart.'],
      ['Dyrare entreprenad', 'Prognos över etappens ram inklusive reserv.', 'Projektchef tar fram omprioritering; K-EKO räknar om.'],
      ['Energimål kan inte verifieras', 'Lucka i mätserien eller ändrade nyttjandetider.', 'Energiansvarig rättar mätdata eller markerar jämförelsen som ej verifierad.'],
    ],
  },
  scenarier: {
    id: 'VAGVAL',
    rubrik: 'Vägval med samma bestånd',
    kolumner: ['Scenario', 'Investering, mnkr', 'Energi 2032, GWh', 'Bedömning'],
    rader: [
      ['A · Nödvändigt underhåll', 390, '10,8', 'Kvarvarande tekniska behov; energimålet nås inte.'],
      ['B · Samordnad modernisering', 560, '9,0', 'Rekommenderat; kräver säkrad evakuerings- och betalningsberedskap.'],
      ['C · Fördjupad ombyggnad', 670, '8,4', 'Når energimålet men överskrider programramen.'],
    ],
  },
  modulmatris: [
    { modul: 'M01', namn: 'Politik & Styrning', spar: 'Pilot', indata: 'Spåra KF-2026-041 till programram, etappbeslut och effektrapport.', facit: 'Beslutsunderlaget visar källa, version och vem som fattade beslutet.' },
    { modul: 'M02', namn: 'Val & Överförmyndare', spar: 'Separat', indata: 'ADM-01: fiktivt valdistriktsunderlag och separat granskningsärende; passerad frist och återkallad roll.', facit: 'Två separata ärenden med egna roller; passerad granskningsfrist flaggas och återkallad roll förlorar åtkomst.' },
    { modul: 'M03', namn: 'Revision', spar: 'Pilot', indata: 'Återskapa besluts- och attestkedjan med datum, roll och revision.', facit: 'Granskaren återskapar observationen och följer åtgärd till styrkt avslut.' },
    { modul: 'M04', namn: 'Tillsyn', spar: 'Sidospår', indata: 'TIL-01: tio tillämpliga punkter, godtagbart stöd för nio.', facit: '90 % dokumentationsfullständighet; protokollet avvaktar granskning.', kontroll: 'BHK-TIL-01' },
    { modul: 'M05', namn: 'Municipality development', spar: 'Pilot', indata: 'PLAN-01: 120 respektive 160 bostäder mot VA-kapacitet 140.', facit: 'Alternativ B kräver VA-kapacitet för ytterligare 20 bostäder.', kontroll: 'BHK-PLAN-01' },
    { modul: 'M06', namn: 'Social', spar: 'Separat', indata: 'SOC-01 i avskilt datarum: 100 h beslut och utfört, 110 h fakturerat à 520 kr.', facit: '5 200 kr går till manuell avtals- och fakturagranskning.', kontroll: 'BHK-SOC-01' },
    { modul: 'M07', namn: 'Care', spar: 'Sidospår', indata: 'F04 Solgläntan: 16 platser påverkas, 12 i H04B och 4 i reservlokal.', facit: 'Indragen reservlokal ger fyra saknade platser och inget klartecken.', kontroll: 'BHK-T14' },
    { modul: 'M08', namn: 'Vatten & Avfall', spar: 'Sidospår', indata: 'Vattenmätning och sorteringsprotokoll för F08.', facit: 'Utebliven rond eller provpost på F08 markeras med ansvarig och frist.' },
    { modul: 'M09', namn: 'Kultur & Fritid', spar: 'Sidospår', indata: 'KUL-01: F07 flyttar delar av biblioteket till F10; 36 av 48 platser.', facit: 'Kapacitetsgap 12 platser; felanmälan på F07 följs till verifierat avslut.', kontroll: 'BHK-KUL-01' },
    { modul: 'M10', namn: 'Bank & Finance', spar: 'Pilot', indata: 'BOL-01 och likviditetsgolvet.', facit: 'BOL-01: 15 mnkr lånebehov; T06 visar om betalningsberedskapen räcker.', kontroll: 'BHK-BOL-01' },
    { modul: 'M11', namn: 'Economy', spar: 'Pilot', indata: 'Etappbudget och FAK-001 mot order och leverans.', facit: 'FAK-001 matchas; avvikelse eller fel roll stoppar attest.', kontroll: 'BHK-FAK-001' },
    { modul: 'M12', namn: 'Procurement', spar: 'Pilot', indata: 'AVT-001, tilldelningsprotokoll och beslutsmandat.', facit: 'Krav, anbudsjämförelse, tilldelningsbeslut och avtalsversion kan spåras.' },
    { modul: 'M13', namn: 'Project management', spar: 'Pilot', indata: 'Milstolpar, risker och avvikelser i PRJ-001.', facit: 'En projektavvikelse får ansvarig; ändringen syns i tidplan och prognos.' },
    { modul: 'M14', namn: 'Property', spar: 'Pilot', indata: 'Rond och arbetsorder i H01A, portföljstyrning i BOL-01.', facit: 'Ronden ger arbetsorder på rätt komponent; verifierat avslut uppdaterar status.', kontroll: 'BHK-BESTAND' },
    { modul: 'M15', namn: 'Legal', spar: 'Pilot', indata: 'Avtalsrevision, beslutsmandat och garantins giltighet.', facit: 'Fel avtalsversion flaggas och ligger inte till grund för besked.' },
    { modul: 'M16', namn: 'Energi', spar: 'Pilot', indata: 'EM-H01A och portföljens energibalans före och efter.', facit: 'Komplett och jämförbar serie ger 25 % minskning; lucka stoppar godkännande.', kontroll: 'BHK-ENERGI' },
    { modul: 'M17', namn: 'Jetleasing', spar: 'Separat', indata: 'Köp mot fiktiv leasing av tillfällig ventilationsutrustning.', facit: 'Objekt, offert, kontrakt, bindningstid och restvärde stäms av.' },
    { modul: 'M18', namn: 'Learning', spar: 'Pilot', indata: 'Driftinstruktion och genomförd driftutbildning.', facit: 'Instruktionens version och utbildning spårbara vid överlämning.' },
    { modul: 'M19', namn: 'Hemvist', spar: 'Sidospår', indata: 'Fristående bostadsärende från behov till överlämning.', facit: 'Godkänt behovsunderlag följer med vid överlämning.' },
    { modul: 'M20', namn: 'Hemklang', spar: 'Sidospår', indata: 'Boendekoncept från granskat kundunderlag.', facit: 'Förslaget spåras till godkänt underlag och valda krav.' },
    { modul: 'M21', namn: 'Bovärde', spar: 'Separat', indata: 'Före- och eftervärden i ett fristående bostadsfall.', facit: 'Första åtgärden motiveras med objektdata, kostnad och antaganden.' },
    { modul: 'M22', namn: 'Lantbruk', spar: 'Separat', indata: 'Syntetiskt arrendeärende för kommunal mark.', facit: 'En skyldighet har källa, version, frist och ansvarig.' },
    { modul: 'M23', namn: 'Bidrag', spar: 'Sidospår', indata: 'KLIM-01: 10 mnkr brutto, sökt ej beviljat bidrag 2 mnkr.', facit: 'Sökt bidrag räknas inte som säkrad finansiering: behov 10 mnkr, preliminärt scenario 8.', kontroll: 'BHK-KLIM-01' },
    { modul: 'M24', namn: 'Hotell', spar: 'Separat', indata: 'Logialternativ med kostnad, tillgänglighet och resursanvändning.', facit: 'Energi och vatten per gästnatt vid jämförbar beläggning.' },
    { modul: 'M25', namn: 'Kulturarv', spar: 'Sidospår', indata: 'Fiktivt bevarandekrav i projekteringen för F07.', facit: 'Saknat underlag om skydd eller varsamhet flaggas för sakkunnig.' },
    { modul: 'M26', namn: 'Hållbarhet', spar: 'Pilot', indata: 'Energimål och systemgräns för miljöuppföljning.', facit: 'Klimatkalkylen visar systemgräns, mängder, emissionsfaktorer och dataluckor.' },
    { modul: 'M27', namn: 'Idrott och bad', spar: 'Sidospår', indata: 'BAD-01: F08 stänger fyra veckor; 160 simskoleplatser mot 140.', facit: 'Underskott 20 platser; uteblivet vattenprov går till ansvarig.', kontroll: 'BHK-BAD-01' },
    { modul: 'M28', namn: 'Industri', spar: 'Separat', indata: 'Fiktivt verkstadsfall vid servicegården.', facit: 'Resursanvändning per producerad enhet vid jämförbara villkor.' },
    { modul: 'M29', namn: 'Power', spar: 'Sidospår', indata: 'Prognos mot uppmätt elproduktion i separat energifall.', facit: 'Avvikelsen redovisas per period.' },
    { modul: 'M30', namn: 'HR & People Development', spar: 'Pilot', indata: 'Bemanning och driftutbildning före öppning.', facit: 'Utbildningsbehov kopplas till insats och följs upp.' },
    { modul: 'M31', namn: 'BRF', spar: 'Separat', indata: 'Fristående föreningsfall utan att blanda register med kommunen.', facit: 'Underhållsplanens åtgärder stäms av mot avsättningar.' },
    { modul: 'M32', namn: 'Projektering', spar: 'Pilot', indata: 'Ritningsrevision och funktionskrav till H01A-VENT.', facit: 'Teknisk förkalkyl visar indata, antaganden och granskningsstatus.' },
  ],
  tester: [
    { id: 'T01', rubrik: 'Grundregister', indata: 'Läs in objekt i beroendeordning.', forvantat: 'Rätt antal objekt och 100 000 m² Atemp.', kontroll: 'BHK-BESTAND' },
    { id: 'T02', rubrik: 'Källkonflikt', indata: 'Lägg in 6 250 m² för H01A i revision 2 utan godkännande.', forvantat: 'Ny area används inte i beslut eller KPI innan registerägaren godkänt revisionen.', kontroll: 'BHK-T02' },
    { id: 'T03', rubrik: 'Verksamhetskontinuitet', indata: 'Sänk bokade ersättningsplatser från 96 till 90.', forvantat: 'Etappstart stoppas; underskottet på 6 platser visas.', kontroll: 'BHK-T03' },
    { id: 'T04', rubrik: 'Mandat', indata: 'Låt K-REG försöka attestera FAK-001.', forvantat: 'Attest nekas och händelsen loggas.', kontroll: 'BHK-T04' },
    { id: 'T05', rubrik: 'Fakturakontroll', indata: 'Registrera leverans av ett aggregat mot två fakturerade.', forvantat: 'Matchning underkänns och avvikelsen skickas till beställaren.', kontroll: 'BHK-T05' },
    { id: 'T06', rubrik: 'Likviditet', indata: 'Kör stressfallet för 2028 utan extra finansiering.', forvantat: '7 mnkr efter utbetalningar, 8 mnkr under golvet. Ny beställning stoppas.', kontroll: 'BHK-T06' },
    { id: 'T07', rubrik: 'Mätdata', indata: 'Ta bort ett månadsvärde för 2032 eller ändra MWh till kWh utan omräkning.', forvantat: 'Ofullständig eller felaktig serie; effekt godkänns inte.', kontroll: 'BHK-T07' },
    { id: 'T08', rubrik: 'Överlämning', indata: 'Ta bort besiktningsprotokollet före klartecken.', forvantat: 'Överlämning blir inte godkänd; saknat protokoll visas.', kontroll: 'BHK-T08' },
    { id: 'T09', rubrik: 'Effektrevision', indata: 'Återställ giltiga värden och följ EFF-001 till BESL-005.', forvantat: '25 % energiminskning och obruten spårbarhet till beslut, objekt och mätserie.', kontroll: 'BHK-ENERGI' },
    { id: 'T10', rubrik: 'Budgetbas', indata: 'Jämför 41,2, 45,2 och 48 mnkr.', forvantat: 'Gap 6,8 respektive 2,8 mnkr. Kravstyrda och riskkritiska åtgärder skyddas.', granskare: 'Ekonomichef', kontroll: 'BHK-T10' },
    { id: 'T11', rubrik: 'Styrelseval', indata: 'Helstart, deletapp och väntan för samma funktion.', forvantat: 'Protokollet anger alternativ, konsekvens, ansvar och ny prövning vid uppskov.', granskare: 'Beställare', kontroll: 'BHK-T11' },
    { id: 'T12', rubrik: 'Leverantörsbevis', indata: 'Provningsintyg för annan aggregatkonfiguration.', forvantat: 'Intyget godtas inte; självständigt prov eller rätt intyg krävs.', granskare: 'Beställare' },
    { id: 'T13', rubrik: 'Finansieringens giltighet', indata: 'DEM-BHB: lånelöfte 15 mnkr upphör 2028-09-30; slutbetalning 2028-10-31.', forvantat: 'Avrop spärras trots beviljat belopp.', granskare: 'Bolagets finansansvarige', kontroll: 'BHK-T13' },
    { id: 'T14', rubrik: 'Gemensamt driftberoende', indata: 'Bortfall i VENT-F04-GEM; fyra reservplatser delar installationen.', forvantat: 'Tolv fungerande platser mot behovet 16. Inget klartecken.', granskare: 'Omsorg och drift', kontroll: 'BHK-T14' },
    { id: 'T15', rubrik: 'Ändrad mätgräns', indata: 'Eftervärdet 558 MWh utelämnar en last på 62 MWh som ingick i 744 MWh.', forvantat: 'Jämförbart eftervärde 620 MWh och minskning 16,7 %, under målet.', granskare: 'Energiansvarig', kontroll: 'BHK-T15' },
    { id: 'T16', rubrik: 'Sidovillkor', indata: 'Energiserien visar −25 %, men funktionsprov i normalläge underkänns.', forvantat: 'Energiutfall redovisas separat; åtgärden godkänns först efter godkänt omprov.', granskare: 'Drift och verksamhet', kontroll: 'BHK-T16' },
    { id: 'T17', rubrik: 'Behörighet', indata: 'Kapacitetsbesked för F04 och åtkomst till underliggande omsorgsärende från projektrollen.', forvantat: 'Beskedet visas, omsorgsärendet är otillgängligt och åtkomsten loggas.', granskare: 'Systemägare', kontroll: 'BHK-T17' },
    { id: 'T18', rubrik: 'Data och AI', indata: 'Importera en okänd och en uppmätt nolla; beslutsutkast med viktig reservation.', forvantat: 'Okänt förblir saknat. Reservationen finns i underlaget eller stoppar publicering.', granskare: 'Dataägare', kontroll: 'BHK-T18' },
    { id: 'T19', rubrik: 'Plattform', indata: 'Testinloggning, export, omimport, återläsning och tangentbordsnavigering.', forvantat: 'Rätt roll, inga dubbletter efter omimport, kontrollsummor vid återläsning.', granskare: 'Testledare', kontroll: 'BHK-T19' },
    { id: 'T20', rubrik: 'PLAN-01 till bolaget', indata: 'Överlämna planalternativ B med öppet VA-villkor till R-BOL.', forvantat: 'Bolaget kan bereda beslut; byggstart markeras inte som klar.', granskare: 'Planägare och bolag', kontroll: 'BHK-PLAN-01' },
  ],
  felvarianter: [
    { id: 'TIL-01', rubrik: 'Tillsyn', indata: 'Tio tillämpliga punkter, stöd för nio. Gammal checklista, fel objekt och saknat bevis.', forvantat: '90 % fullständighet; protokollet kan inte godkännas förrän sista punkten granskats.', kontroll: 'BHK-TIL-01' },
    { id: 'PLAN-01', rubrik: 'Samhällsbyggnad', indata: 'Alternativ A 120 och B 160 bostäder mot VA-kapacitet 140.', forvantat: 'A har marginal 20; B kräver kapacitet för ytterligare 20 och får status "kräver åtgärd".', kontroll: 'BHK-PLAN-01' },
    { id: 'BOL-01', rubrik: 'Bostadsbolaget', indata: '18 mnkr hyresintäkter, 10,8 mnkr drift, investering 24 mnkr med 9 mnkr egna medel.', forvantat: 'Driftnetto 7,2 mnkr och lånebehov 15 mnkr; bolagets belopp blandas inte med kommunens.', kontroll: 'BHK-BOL-01' },
    { id: 'SOC-01', rubrik: 'Social', indata: 'Beslut och utförd tid 100 h; faktura 110 h à 520 kr.', forvantat: 'Belopp 52 000 kr och avvikelse 5 200 kr; realiserad rättelse först efter kredit.', kontroll: 'BHK-SOC-01' },
    { id: 'BAD-01', rubrik: 'Bad', indata: 'F08 stänger fyra veckor; behov 160 simskoleplatser, alternativ 140.', forvantat: 'Underskott 20 platser.', kontroll: 'BHK-BAD-01' },
    { id: 'KUL-01', rubrik: 'Kultur', indata: 'Ersättningslokal 36 av 48 planerade besökare.', forvantat: 'Kapacitetsgap 12 platser.', kontroll: 'BHK-KUL-01' },
    { id: 'ADM-01', rubrik: 'Val, överförmyndare och revision', indata: 'Två separata ärenden; passerad granskningsfrist och återkallad roll.', forvantat: 'Fristen flaggas och den återkallade rollen förlorar åtkomst.' },
    { id: 'KLIM-01', rubrik: 'Klimat och bidrag', indata: '10 mnkr brutto, sökt men ej beviljat bidrag 2 mnkr.', forvantat: 'Finansieringsbehov 10 mnkr; separat preliminärt scenario 8 mnkr.', kontroll: 'BHK-KLIM-01' },
  ],
  korordning: [
    'Skapa DEM-BHK i en avskild testmiljö med testroller och en återställningspunkt. Koppla bort verkliga bank-, utskicks- och signeringsflöden.',
    'Läs in kund, fastigheter, byggnader, våningar, rum, komponenter och mätare. Läs därefter in ärenden, beslut, projekt, avtal, order, leveranser, faktura och mätvärden.',
    'Spara baslinjen som DEM-BHK-BASE-02 innan felvarianter körs.',
    'Kör skolpiloten med giltiga data. Kör sedan felvarianterna från en återställningspunkt och återställ före nästa test.',
    'Före visning: systemägaren kontrollerar att datarummen är avskilda och att T01, T04, T17 och T19 är godkända i aktuell miljö.',
  ],
  fordjupning: [
    {
      id: 'VERKSAMHETSFALL',
      rubrik: 'Fler verksamhetsfall för en kommunövergripande visning',
      kolumner: ['Fall', 'Indata och händelse', 'Förväntat utfall'],
      rader: [
        ['KS-01 · Beslutsberedning', 'KF-2026-041, PRJ-001 och godkänd kalkylrevision; äldre beslut utan ansvarig eller förfallodatum.', 'Utkast med källor och tydliga luckor. Nämndbeslutet registreras som egen post.'],
        ['ARK-01 · Dokument och utlämnande', 'Två versioner av TIL-01:s protokoll; fiktiv identifierare i arbetskopian.', 'Rätt revision och maskeringsförslag; original, arbetskopia och utlämningsversion hålls isär.'],
        ['INV-01 · Invånarinformation', 'Frågefall kring BAD-01; öppningsdatum obekräftat.', 'Utkastet anger att öppningsdatum inte är bekräftat. Granskas före publicering.'],
        ['SKOL-01 · Utbildning och drift', 'Skolpersonal hittar instruktionen för H01A och anmäler ny avvikelse.', 'Skolans roll ser inte tillsynens arbetsmaterial. Driftledaren kvitterar övningen.'],
        ['OMS-02 · Omsorgens reservrutin', 'Tre planerade besök; två utförs och ett uteblir. Simulerat avbrott.', 'Alla tre besök stäms av efter återgång; identifierare lämnar inte omsorgens datarum.'],
      ],
    },
    {
      id: 'ARBETSYTOR',
      rubrik: 'Arbetsytor och tillval i kommundemot',
      kolumner: ['Arbetsyta och modul', 'Visning i Björkhamn', 'Kontroll och ansvar'],
      rader: [
        ['Fastighetsdata, GIS och digital inventering · M05, M14', 'H01A och PLAN-01: objektlista och två kart- eller ritningsversioner.', 'Motstridig area går till registerägaren före kalkyl (T02).'],
        ['Driftcentral, styrdata och energieffekt · M14, M16, M29', 'H01A: syntetisk driftavvikelse och mätgränser.', 'Drift verifierar funktion; energiansvarig granskar mätserien (T15–T16).'],
        ['Projektportalen och produktjämförelse · M12–M14, M32', 'PRJ-001: krav till ritningsrevision, beställning, leverans och prov.', 'Fel konfigurationsintyg godtas inte (T12).'],
        ['Kontrollansvarig, tillgänglighet och kulturarv · M05, M15, M25, M32', 'PLAN-01/F07: kontrollplan och sakkunniggranskning.', 'Öppen kontrollpunkt förs vidare till ansvarig.'],
        ['Fastighetsskatt, moms och årsredovisningar · M10, M11, M14', 'BOL-01: separat bolagskontering.', 'Kommunens och bolagets belopp hålls åtskilda.'],
        ['Anbudsbevakning och avtalskontroll · M11, M12, M15', 'AVT-001: kravmatris, option och leveransavstämning.', 'Inga verkliga utskick eller transaktioner.'],
        ['Förslag och tillval · LCA och drönarstöd', 'KLIM-01 och F01: syntetisk besiktningspost som drönarindata.', 'Visas som föreslagna fördjupningar.'],
      ],
    },
    {
      id: 'T20-OVERLAMNING',
      rubrik: 'Från plan till bolag: överlämningskort för T20',
      kolumner: ['Del', 'Innehåll'],
      rader: [
        ['Underlag', 'Frisläppt planrevision PLAN-01 alternativ B: kartversion, exploateringskalkyl och öppet VA-villkor.'],
        ['Kapacitet', '160 planerade bostäder mot antagen VA-kapacitet 140; VA lämnar daterat besked om gapet på 20.'],
        ['Kvittens', 'Bolagets projektledare kvitterar mottagen revision och för in VA-villkoret i riskloggen.'],
        ['Öppet', 'Genomförandebeslut och byggstart står kvar som öppna; ny planrevision kvitteras på nytt.'],
      ],
    },
  ],
  demomanus: [
    { tid: '00–05', rubrik: 'Sätt uppdraget', text: 'Visa portföljen, ekonomin och KF-2026-041. Fråga vad kommunen behöver veta innan den kan starta en etapp.' },
    { tid: '05–16', rubrik: 'Följ Björkskolan', text: 'Öppna FA-001, gå vidare till PRJ-001 och BESL-002. Visa 96 ersättningsplatser; växla till 90 och visa stoppet. Visa fakturan och delad leverans.' },
    { tid: '16–23', rubrik: 'Byt till tillsyn', text: 'Öppna TIL-01 som inspektör, visa 9 av 10 styrkta punkter. Byt till fastighetsrollen: arbetsorder och tillåten överlämning.' },
    { tid: '23–30', rubrik: 'Pröva samhällsbyggnad', text: 'Öppna PLAN-01 och jämför 120 respektive 160 bostäder mot 140 i VA-kapacitet.' },
    { tid: '30–38', rubrik: 'Byt datarum', text: 'Visa BOL-01:s lånebehov och SOC-01:s fakturaavvikelse. Visa Solgläntans kapacitetsbesked utan uppgifter om enskilda.' },
    { tid: '38–45', rubrik: 'Följ beslutet till effekt', text: 'Visa besiktning, garanti, mätserien och skillnaden mellan förväntat och verifierat utfall. Avsluta med hur ett hinder öppnas, tilldelas, provas och stängs.' },
  ],
  importformat: {
    id: 'STARTDATA',
    rubrik: 'Startdata och kontrollsummor (logisk fältmodell, semikolon)',
    kolumner: ['Register', 'Fält', 'Exempelrad', 'Importkontroll'],
    rader: [
      ['KUND', 'kund_id; typ; datarum', 'DEM-BHK; kommun; R-KOM', 'DEM-BHB i eget datarum.'],
      ['OBJEKT', 'kund_id; objekt_id; parent_id; area_m2; areatyp', 'DEM-BHK; H01A; F01; 6200; Atemp', 'Objekt-ID är unikt inom kunden.'],
      ['ÄRENDE', 'kund_id; ärende_id; objekt_id; process; status', 'DEM-BHK; FA-001; H01A-01-03; drift; öppet', 'TIL-01 registreras separat.'],
      ['BESLUT', 'kund_id; beslut_id; projekt_id; revision; datum; beslutsroll', 'DEM-BHK; BESL-002; PRJ-001; 1; 2027-04-15; tekniska nämnden', 'Samma revision som protokollet.'],
      ['KAPACITET', 'objekt_id; period; behov; ordinarie; reserv; beroende_id', 'F04; 2028-09; 16; 12; 4; VENT-F04-GEM', 'Separat kontroll vid driftavbrott.'],
      ['MÄTVÄRDE', 'mätare_id; period; värde; enhet; kvalitet; mätgräns', 'EM-H01A; 2026-01; 90; MWh; syntetiskt mätt; MG-01', 'Okänt lämnas tomt; noll betyder observerat nollvärde.'],
      ['FAKTURARAD', 'faktura_id; rad_id; orderrad_id; leveransrad_id; antal; pris_sek', 'FAK-001; 1; ORD-001-1; LEV-001-1; 2; 78000', 'Matcha order, faktisk leverans och faktura.'],
    ],
  },
};
