// GENERERAD från bilagorna "ELSA Demokund" (DEM-BHB, v1.1) och "ELSA Demokommun" (DEM-BHK, v2.0), 6 december 2026.
// Ändra inte för hand: kör om tolkningen av bilagorna. Hindernumren följer "ELSA 500 problem".
import type { Hinder, Kommunhindergrupp, Testfamilj } from './typer.js';
export const TESTFAMILJER: readonly Testfamilj[] = [
 {
  "id": "TF-01",
  "fran": 1,
  "till": 20,
  "tema": "Beslutspsykologi",
  "underlag": "H01A / VÄNTA-01",
  "beviskrav": "Beslutslogg: alternativ, invändning, konsekvens och omprövningsdatum. VD."
 },
 {
  "id": "TF-02",
  "fran": 21,
  "till": 40,
  "tema": "Ägarstyrning, mandat och internpolitik",
  "underlag": "ÄD-BHB-01 / D-BHB-01–09",
  "beviskrav": "Direktivversion, delegationsbeslut, behörig beslutsfattare och kvittens. VD."
 },
 {
  "id": "TF-03",
  "fran": 41,
  "till": 60,
  "tema": "Finansiering, likviditet och budget",
  "underlag": "LIKV-2028 / T18",
  "beviskrav": "Veckokassa, beslutade medel, kreditvillkor och spärrutfall. K-EKO."
 },
 {
  "id": "TF-04",
  "fran": 61,
  "till": 80,
  "tema": "Lönsamhetskalkylen och ekonomin i att vänta",
  "underlag": "VÄNTA-01 / LCC",
  "beviskrav": "Kalkylrevision med alternativ, prisår, känslighet och väntakostnad. K-EKO."
 },
 {
  "id": "TF-05",
  "fran": 81,
  "till": 100,
  "tema": "Delade incitament, hyra och ägarhorisont",
  "underlag": "HY-DEMO-01 / T16",
  "beviskrav": "Kostnads- och nyttofördelning, hyresstatus och alternativ utan höjning. K-FÖRV."
 },
 {
  "id": "TF-06",
  "fran": 101,
  "till": 120,
  "tema": "Tillstånd, hyresrätt och andra krav",
  "underlag": "G2–G4 / T07",
  "beviskrav": "Tillämplighetsbedömning, aktuellt beslut eller kvittens och grindprotokoll. Beställarombud."
 },
 {
  "id": "TF-07",
  "fran": 121,
  "till": 140,
  "tema": "Mätdata, besiktning och beslutsunderlag",
  "underlag": "SRC-03 / T01–T03, T10–T13",
  "beviskrav": "Originalrad, mätgräns, rättad källa och granskningslogg. K-GR."
 },
 {
  "id": "TF-08",
  "fran": 141,
  "till": 160,
  "tema": "Kompetens, upphandling och leverantörer",
  "underlag": "AV-001 / KAP-BHB-01",
  "beviskrav": "Utvärdering, kompetensintyg, bemanning och kontrollutfall. Inköp."
 },
 {
  "id": "TF-09",
  "fran": 161,
  "till": 180,
  "tema": "Byggnadens teknik och risken för följdfel",
  "underlag": "H01A / RIT-001 / SB-001",
  "beviskrav": "Tillstånds- eller skickprotokoll, tekniskt beroende, prov och godkänd rättelse. K-PL."
 },
 {
  "id": "TF-10",
  "fran": 181,
  "till": 200,
  "tema": "Hyresgäster, verksamhet och praktisk samordning",
  "underlag": "BO-001 / G3–G4",
  "beviskrav": "Boendeplan, tillgänglighetskontroll, tillträdes- och återflyttskvittens. K-FÖRV."
 },
 {
  "id": "TF-11",
  "fran": 201,
  "till": 220,
  "tema": "Portföljplanering, genomförandetakt och uppföljning",
  "underlag": "S0/S1/S2 / Gantt",
  "beviskrav": "Objektlista, prioriteringsregel, beroenden, kapacitetskontroll och beslut. K-PL."
 },
 {
  "id": "TF-12",
  "fran": 221,
  "till": 240,
  "tema": "Hyresgästorganisationer, samråd och förhandling",
  "underlag": "HY-DEMO-01 / T16",
  "beviskrav": "Protokoll och avtalsstatus; följd för hyra, omfattning och avisering. K-FÖRV."
 },
 {
  "id": "TF-13",
  "fran": 241,
  "till": 260,
  "tema": "Inkrementell budgetering och interna anslag",
  "underlag": "W01–W10 / ÄD-02",
  "beviskrav": "Behovsbudget jämförd med uppräknad ram, gap per objekt och beslutad täckning. K-EKO."
 },
 {
  "id": "TF-14",
  "fran": 261,
  "till": 280,
  "tema": "Kompetensluckor hos beställare och utförare",
  "underlag": "HR-01 / DRIFT-UTB-01",
  "beviskrav": "Kompetensmatris, tillgänglighet per roll, ersättare och godkänt arbetsprov. K-PL."
 },
 {
  "id": "TF-15",
  "fran": 281,
  "till": 300,
  "tema": "Begreppsförvirring mellan teknik, ekonomi och juridik",
  "underlag": "T10 / T12 / K3 H03A",
  "beviskrav": "Definition, enhet, tillämplighetsbeslut och granskat exempel i rätt kategori. K-GR."
 },
 {
  "id": "TF-16",
  "fran": 301,
  "till": 320,
  "tema": "Beslutsregler och organisatoriska låsningar",
  "underlag": "ÄD-BHB-01 / G0–G6",
  "beviskrav": "Delegation, skäl för stopp, åtgärdsägare och ny prövning. VD."
 },
 {
  "id": "TF-17",
  "fran": 321,
  "till": 340,
  "tema": "Redovisning, kapitalstyrning och fördjupad kalkyl",
  "underlag": "RR/BR/kassa / K3 H03A",
  "beviskrav": "Avstämd kalkyl, huvudbok, komponentkort och betalningsbrygga. K-EKO."
 },
 {
  "id": "TF-18",
  "fran": 341,
  "till": 360,
  "tema": "Avtal, upphandling och leveransvillkor",
  "underlag": "AV-001 / STÄD-02 / T17",
  "beviskrav": "Avtalsversion, krav, leveranspunkt, villkor och attest. Inköp."
 },
 {
  "id": "TF-19",
  "fran": 361,
  "till": 380,
  "tema": "Beroenden, tidplan och tidig produktion",
  "underlag": "KAP-BHB-01 / Gantt / WBS",
  "beviskrav": "Tidsatt beroende, resursbeläggning och dokumenterat startbesked. K-PL."
 },
 {
  "id": "TF-20",
  "fran": 381,
  "till": 400,
  "tema": "Riskbedömning, försäkring och intern kontroll",
  "underlag": "Riskregister / T04 / T07",
  "beviskrav": "Riskägare, kontroll, försäkringsbesked där relevant och stängningsbevis. K-GR."
 },
 {
  "id": "TF-21",
  "fran": 401,
  "till": 420,
  "tema": "Digitala system, överlämning och nyttorealisering",
  "underlag": "T03 / T08 / G4–G6",
  "beviskrav": "Käll- och versionslogg, överlämningsprov och verifierad nytta. K-DRIFT."
 },
 {
  "id": "TF-22",
  "fran": 421,
  "till": 440,
  "tema": "Styrelsens, ägarens och ledningens beslutsarbete",
  "underlag": "BESL-001 / ÄGAR-BHB-2028-Q2",
  "beviskrav": "Jämförbara handlingsalternativ, mandat, beslut, kvittens och uppföljning. VD."
 },
 {
  "id": "TF-23",
  "fran": 441,
  "till": 460,
  "tema": "Leverantörens bevis och beställarens kontroll",
  "underlag": "AV-001 / PO-001 / LEV-001",
  "beviskrav": "Krav–löfte–prov, jämförbarhet, mätprotokoll och beställarens acceptans. Inköp."
 },
 {
  "id": "TF-24",
  "fran": 461,
  "till": 480,
  "tema": "Från godkänd kalkyl till pengar och inköp",
  "underlag": "LIKV-2028 / W10 / FAKT-001",
  "beviskrav": "Kalkylrevision, projektkod, finansieringsvillkor, betalningsplan och attestlogg. K-EKO."
 },
 {
  "id": "TF-25",
  "fran": 481,
  "till": 500,
  "tema": "Hyresgäster, tillträde och etapper i brukade hus",
  "underlag": "BO-001 / T14–T17 / G3–G4",
  "beviskrav": "Tidsatt boendeplan, giltiga kvittenser, reserverade ytor och återöppningsbesked. K-FÖRV."
 },
 {
  "id": "TF-26",
  "fran": 501,
  "till": 520,
  "tema": "Datakvalitet, provning och erfarenhetsåterföring",
  "underlag": "MVER-S2 / FJV60 / T03–T09",
  "beviskrav": "Rådata och spårbar bearbetning, driftprov, funktionsvillkor och signerad uppföljning. K-DRIFT."
 }
];
export const HINDER_BHB: readonly Hinder[] = [
{
"nr": 1,
"familj": "TF-01",
"variant": "TF-01/H-001",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 1 i källan."
},
{
"nr": 2,
"familj": "TF-01",
"variant": "TF-01/H-002",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 2 i källan."
},
{
"nr": 3,
"familj": "TF-01",
"variant": "TF-01/H-003",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 3 i källan."
},
{
"nr": 4,
"familj": "TF-01",
"variant": "TF-01/H-004",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 4 i källan."
},
{
"nr": 5,
"familj": "TF-01",
"variant": "TF-01/H-005",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 5 i källan."
},
{
"nr": 6,
"familj": "TF-01",
"variant": "TF-01/H-006",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 6 i källan."
},
{
"nr": 7,
"familj": "TF-01",
"variant": "TF-01/H-007",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 7 i källan."
},
{
"nr": 8,
"familj": "TF-01",
"variant": "TF-01/H-008",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 8 i källan."
},
{
"nr": 9,
"familj": "TF-01",
"variant": "TF-01/H-009",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 9 i källan."
},
{
"nr": 10,
"familj": "TF-01",
"variant": "TF-01/H-010",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 10 i källan."
},
{
"nr": 11,
"familj": "TF-01",
"variant": "TF-01/H-011",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 11 i källan."
},
{
"nr": 12,
"familj": "TF-01",
"variant": "TF-01/H-012",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 12 i källan."
},
{
"nr": 13,
"familj": "TF-01",
"variant": "TF-01/H-013",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 13 i källan."
},
{
"nr": 14,
"familj": "TF-01",
"variant": "TF-01/H-014",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 14 i källan."
},
{
"nr": 15,
"familj": "TF-01",
"variant": "TF-01/H-015",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 15 i källan."
},
{
"nr": 16,
"familj": "TF-01",
"variant": "TF-01/H-016",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 16 i källan."
},
{
"nr": 17,
"familj": "TF-01",
"variant": "TF-01/H-017",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 17 i källan."
},
{
"nr": 18,
"familj": "TF-01",
"variant": "TF-01/H-018",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 18 i källan."
},
{
"nr": 19,
"familj": "TF-01",
"variant": "TF-01/H-019",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 19 i källan."
},
{
"nr": 20,
"familj": "TF-01",
"variant": "TF-01/H-020",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-01 för hinder 20 i källan."
},
{
"nr": 21,
"familj": "TF-02",
"variant": "TF-02/H-021",
"status": "Test beskrivet · ej körd",
"beviskrav": "BESL-001: Signerat beslut med namngiven beställare och ansvar."
},
{
"nr": 22,
"familj": "TF-02",
"variant": "TF-02/H-022",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 22 i källan."
},
{
"nr": 23,
"familj": "TF-02",
"variant": "TF-02/H-023",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 23 i källan."
},
{
"nr": 24,
"familj": "TF-02",
"variant": "TF-02/H-024",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 24 i källan."
},
{
"nr": 25,
"familj": "TF-02",
"variant": "TF-02/H-025",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 25 i källan."
},
{
"nr": 26,
"familj": "TF-02",
"variant": "TF-02/H-026",
"status": "Test beskrivet · ej körd",
"beviskrav": "ÄD-BHB-01: Direktivversion med mål för energi, finansiering och boende."
},
{
"nr": 27,
"familj": "TF-02",
"variant": "TF-02/H-027",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 27 i källan."
},
{
"nr": 28,
"familj": "TF-02",
"variant": "TF-02/H-028",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 28 i källan."
},
{
"nr": 29,
"familj": "TF-02",
"variant": "TF-02/H-029",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 29 i källan."
},
{
"nr": 30,
"familj": "TF-02",
"variant": "TF-02/H-030",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 30 i källan."
},
{
"nr": 31,
"familj": "TF-02",
"variant": "TF-02/H-031",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 31 i källan."
},
{
"nr": 32,
"familj": "TF-02",
"variant": "TF-02/H-032",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 32 i källan."
},
{
"nr": 33,
"familj": "TF-02",
"variant": "TF-02/H-033",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 33 i källan."
},
{
"nr": 34,
"familj": "TF-02",
"variant": "TF-02/H-034",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 34 i källan."
},
{
"nr": 35,
"familj": "TF-02",
"variant": "TF-02/H-035",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 35 i källan."
},
{
"nr": 36,
"familj": "TF-02",
"variant": "TF-02/H-036",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 36 i källan."
},
{
"nr": 37,
"familj": "TF-02",
"variant": "TF-02/H-037",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 37 i källan."
},
{
"nr": 38,
"familj": "TF-02",
"variant": "TF-02/H-038",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 38 i källan."
},
{
"nr": 39,
"familj": "TF-02",
"variant": "TF-02/H-039",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 39 i källan."
},
{
"nr": 40,
"familj": "TF-02",
"variant": "TF-02/H-040",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-02 för hinder 40 i källan."
},
{
"nr": 41,
"familj": "TF-03",
"variant": "TF-03/H-041 Otillräcklig likviditet",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: T18 / LIKV-2028. Kassa vid Q1-slut 15 mnkr. Fiktiva datum 2028: 30 mnkr in 15 maj, 40 ut 15 juni, 25 in 15 augusti, 50 ut 15 september, 50 in från ägaren 15 oktober, 20 in 15 november och 40 ut 15 december. Kassagolv 10 mnkr. Körsteg: Lägg in flödena på angivna datum och pröva G3 efter Q2. Kör om med styrkt ägarbetalning uppdelad på 5 mnkr den 14 juni, 25 den 14 september och 20 den 15 oktober. Godkännande och bevis: Visa 5 mnkr vid Q2-slut och −20 mnkr vid Q3-slut, vilket är 5 respektive 30 mnkr under golvet. G3 ska vara stängd. Omtestet ska visa minst 10 mnkr efter varje daterat flöde; frisläppning kräver även övriga G3-villkor. Spara tidsatt prognos, finansieringsbevis och grindlogg."
},
{
"nr": 42,
"familj": "TF-03",
"variant": "TF-03/H-042 Belåningsgräns",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktivt säkerhetsobjekt: värde 100 mnkr, skuld 62 mnkr, nytt lån 5,5 mnkr, tak 65 %. Körsteg: Beräkna belåningsgrad och lånemarginal. Pröva ett mindre lån på 3 mnkr och begär fiktivt bankbesked. Godkännande och bevis: Visa 67,5 % och 3 mnkr i ursprunglig marginal. Första lånet faller på taket; det mindre når exakt 65 % och kräver bankbesked. Spara värdering och skuldberäkning."
},
{
"nr": 43,
"familj": "TF-03",
"variant": "TF-03/H-043 Räntetäckningskrav",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktiv bankdefinition: resultat före ränta delat med ränta; gräns 1,50. Före/under/efter: resultat 36/30/42 mnkr, ränta 20/26/26 mnkr. Eftervärdet inkluderar 12 mnkr framtida besparing som banken ännu inte godtar. Körsteg: Beräkna före, under och efter. Jämför efterläget med och utan tillgodoräknad besparing. Godkännande och bevis: Visa 1,80 / 1,15 / 1,62; utan godkänd besparing blir eftervärdet 1,15. Flagga underskridandet även om prognosen med besparing klarar gränsen. Spara beräkning och skriftligt bankbesked."
},
{
"nr": 44,
"familj": "TF-03",
"variant": "TF-03/H-044 Amorteringsprofil",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktivt lån 18 mnkr, 5 % fast ränta, två år, ränta på ingående skuld och betalning vid respektive årsslut. Kassa före skuldtjänst år 1: 20 mnkr. Nettokassainflöde före skuldtjänst år 2: 10 mnkr. Kassagolv 10 mnkr. Amortering: 14/4 eller 5/13 mnkr. Körsteg: Kör båda betalplanerna. Jämför årsslutskassorna mot golvet och summera räntan per alternativ. Godkännande och bevis: Årsslutskassan blir 5,10 / 10,90 mnkr vid snabb amortering och 14,10 / 10,45 mnkr vid senarelagd amortering. Total ränta 1,10 respektive 1,55 mnkr. Snabb amortering underskrider kassagolvet år 1 men klarar det år 2. Senarelagd amortering klarar kassagolvet båda åren men ger högre total ränta. Spara amorteringsplaner och kassaprognoser."
},
{
"nr": 45,
"familj": "TF-03",
"variant": "TF-03/H-045 Refinansiering först",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktivt befintligt lån 80 mnkr förfaller 30 september 2028. Ny etapp behöver 12 mnkr den 1 september. Kreditgivaren reserverar ramen tills refinansieringen är signerad; 0,4 mnkr är separat godkänt för akut skydd. Körsteg: Registrera osignerad refinansiering och pröva G3. Registrera därefter signerad refinansiering och kontrollera att ny kredit får dras i tid. Godkännande och bevis: Håll G3 stängd i första fallet; det avgränsade skyddsarbetet får hanteras inom eget mandat. Spara förfallolista, signerat besked och nytt grindbeslut."
},
{
"nr": 46,
"familj": "TF-03",
"variant": "TF-03/H-046 Inga fria säkerheter",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Två fiktiva objekt med säkerhetsvärden 40 och 30 mnkr. Banken har redan godkänt befintliga pantsättningar som tar hela det godtagbara utrymmet. Ny etapp kräver 8 mnkr säkerställd kredit. Körsteg: Stäm av pantregistret mot bankens underlag. Pröva mindre etapp med styrkt egen finansiering. Godkännande och bevis: Visa 0 mnkr i fritt säkerhetsutrymme och avslå den säkerhetsberoende starten. Separat prövning av mindre etapp när egen finansiering har styrkts. Spara pantavstämning och finansbesked."
},
{
"nr": 47,
"familj": "TF-03",
"variant": "TF-03/H-047 Kapital finns i fel bolag",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: DEM-BHB har 6 mnkr i disponibel kassa. Ett fiktivt systerbolag har 25 mnkr. Behov 14 mnkr; inget beslut om överföring finns. Körsteg: Kör bolagsvis kassaprognos och jämför med koncernvyn. Kör om med godkänd överföring på 8 mnkr före förfall. Godkännande och bevis: Visa 8 mnkr i gap före godkänd överföring. Räkna med överföringen först med godkänt underlag och verifierad betalningsdag. Spara bolagsvis prognos, beslut och betalningsunderlag."
},
{
"nr": 48,
"familj": "TF-03",
"variant": "TF-03/H-048 Intern kapitalransonering",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Årslimit 20 mnkr. Paket A kostar 12 och avhjälper en kritisk risk, B kostar 8 med nettonuvärde +3, C kostar 9 med nettonuvärde +4. Alla tre konkurrerar om samma budget. Körsteg: Rangordna enligt kritisk risk först, därefter nuvärde bland genomförbara paket. Redovisa vilket paket som skjuts upp. Godkännande och bevis: A+B ryms exakt i ramen (20 mnkr); A+C överskrider den med 1 mnkr. Spara prioriteringslista, uppskovsbeslut och riskägare för C."
},
{
"nr": 49,
"familj": "TF-03",
"variant": "TF-03/H-049 Budgeten bygger på historik",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fjolårets utfall 10 mnkr; schablon +10 %. Samma år kräver komponentplanen tak 7, stammar 6 och ventilation 4 mnkr. Körsteg: Jämför schablonen med komponentplanens åtgärdsår, kostnader och prioritering. Godkännande och bevis: Visa 11 mnkr i schablon, 17 mnkr i behov och 6 mnkr i gap. Spara versionssatt behovsbudget och beslut om gapet."
},
{
"nr": 50,
"familj": "TF-03",
"variant": "TF-03/H-050 Ettårsbudget",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktiv betalprofil 20/35/15 mnkr för 2028–2030. Endast 2028 har beslutade medel. Entreprenadavtalet skulle binda hela beloppet. Körsteg: Stäm av årens betalningar mot beslutade medel. Pröva giltigt flerårsbeslut eller en avtalsmässigt fristående första etapp. Godkännande och bevis: Visa 50 mnkr utan finansieringsbeslut. Stoppa helt åtagande tills flerårsbeslut eller omarbetad etapp har godkänts. Spara betalprofil och behörigt beslut."
},
{
"nr": 51,
"familj": "TF-03",
"variant": "TF-03/H-051 Oförbrukade anslag återtas",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Beslutat anslag 6 mnkr 2028; 2 mnkr utnyttjat. Kvarvarande arbete på 4 mnkr flyttas till 2029. Inget överföringsbeslut. Körsteg: Stäng budgetåret, flytta arbetets betalningsdatum och kontrollera disponibelt anslag. Kör om med behörigt överföringsbeslut på 4 mnkr. Godkännande och bevis: Visa 0 mnkr överfört och ett gap på 4 mnkr i första körningen. Efter beslut ska medlen visas endast 2029. Spara årsavstämning och beslutsreferens."
},
{
"nr": 52,
"familj": "TF-03",
"variant": "TF-03/H-052 Akuta reparationer tränger undan planen",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Akutpott 2 mnkr, förebyggande plan 8 mnkr, akut utfall 3,5 mnkr. Förebyggande paket P1 kostar 6,5 mnkr och P2 1,5 mnkr. Körsteg: Bokför det akuta utfallet i testvyn och skapa en omprioritering där P1 prioriteras. Pröva P2 före och efter behörigt omprioriteringsbeslut. Godkännande och bevis: Visa akut överdrag 1,5 mnkr. P2 får inte försvinna eller flyttas tyst. Efter omprioritering visas P2 som uppskjutet med riskägare och omprövningsdatum. Spara månadsutfall och ändringslogg."
},
{
"nr": 53,
"familj": "TF-03",
"variant": "TF-03/H-053 Krav på egen insats",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktiv etapp 20 mnkr; banken finansierar högst 80 %. Styrkta egna medel 3 mnkr. Körsteg: Räkna maximal bankandel och eget kapital. Försök godkänna finansieringsplanen; kör om med ytterligare 1 mnkr i styrkta egna medel. Godkännande och bevis: Visa bankandel 16 mnkr, egen insats 4 mnkr och gap 1 mnkr. Ingen finansieringsattest före styrkt täckning. Spara bankvillkor och underlag för egna medel."
},
{
"nr": 54,
"familj": "TF-03",
"variant": "TF-03/H-054 Reservkrav",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Anbud 10 mnkr, godkänt finansieringstak 10,5 mnkr. Styrelsens testkrav är 10 % reserv på anbudssumman. Körsteg: Lägg reserven separat mot namngivna riskposter och kontrollera finansiering samt attestmandat. Godkännande och bevis: Visa totalt 11 mnkr och ett gap på 0,5 mnkr. Ingen frisläppning innan marginalen och reservmandatet är styrkta. Spara riskregister och finansieringsbeslut."
},
{
"nr": 55,
"familj": "TF-03",
"variant": "TF-03/H-055 Drift och investering konkurrerar på olika villkor",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: K3-test H03A: 12 mnkr komponentutbyte, 0,7 mnkr löpande reparation och 0,9 mnkr utrangering utan betalning. Ledigt investeringsanslag 13 mnkr; driftanslag 0,4 mnkr. Körsteg: Klassificera raderna och pröva varje anslag separat. Registrera utkast till ombudgetering utan att ändra klassningen. Godkännande och bevis: Visa 12 mnkr investering, driftgap 0,3 mnkr och 0 kr i kassautflöde för utrangeringen. Reparationen får inte aktiveras för att dölja gapet. Spara kontering och anslagsbeslut."
},
{
"nr": 56,
"familj": "TF-03",
"variant": "TF-03/H-056 Bokförd fond förväxlas med pengar",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Illustrativt test: redovisad underhållsfond 12 mnkr, disponibla bankmedel 4 mnkr och 3 mnkr outnyttjad, bindande kredit som kan dras före förfall. Betalning 9 mnkr. Körsteg: Stäm av fonden mot bank- och kreditunderlagen. Kör betalningsprognosen utan att räkna fonden som inflöde. Godkännande och bevis: Visa tillgänglig likviditet inklusive dragningsbar kredit 7 mnkr och gap 2 mnkr. Spara fondavstämning, kontoutdrag och kreditvillkor."
},
{
"nr": 57,
"familj": "TF-03",
"variant": "TF-03/H-057 Moms är inte fullt avdragsgill",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Isolerad variant av FAKT-001: netto 1 260 000 kr, moms 315 000 kr. Anta i testet att 20 % av momsen är avdragsgill. Körsteg: Stäm av antagen avdragsandel. Beräkna bruttobetalning, avdragsgill moms och slutlig belastning separat. Lägg dem i rätt period. Godkännande och bevis: Visa bruttobetalning 1 575 000 kr, avdragsgill moms 63 000 kr och belastning efter momsavdrag 1 512 000 kr. Spara faktura, momsbedömning och kassaprognos."
},
{
"nr": 58,
"familj": "TF-03",
"variant": "TF-03/H-058 Stödbesked kommer för sent",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktiv BID-01-variant: 12 mnkr utgift, 9 mnkr styrkt finansiering, 3 mnkr ansökt stöd. Sista beställningsdag 15 maj 2028; stödbesked väntas 1 juni. Körsteg: Jämför scenarier med och utan stöd samt beslutstidpunkterna. Pröva beställningen före stödbesked. Godkännande och bevis: Visa 3 mnkr obekräftad finansiering. Håll beställningen som utkast tills stöd eller alternativ finansiering styrkts och giltigt beställningsfönster bekräftats. Spara scenariojämförelse och tidslinje."
},
{
"nr": 59,
"familj": "TF-03",
"variant": "TF-03/H-059 Villkor om projektstart",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktivt skriftligt stödvillkor: inventering får göras före besked; bindande entreprenadorder får läggas först efter besked. Inventering 0,2 mnkr och order 4 mnkr, båda planerade 15 maj 2028; besked 1 juni. Körsteg: Pröva inventering och bindande order var för sig före besked. Kör om ordern efter registrerat beslut och kontroll av övriga villkor. Godkännande och bevis: Inventeringen kan gå vidare inom eget mandat. Ordern förblir utkast före besked; vid omtest kontrolleras beslutsdatum och villkor innan beställning. Spara stödvillkor, orderlogg och omtest."
},
{
"nr": 60,
"familj": "TF-03",
"variant": "TF-03/H-060 Ingen vill bära borgen",
"status": "Test beskrivet · ej körd",
"beviskrav": "Testdata: Fiktivt kreditbesked på 16 mnkr kräver kommunal borgen. Ägaren avslår borgen. Alternativ: avgränsad etapp på 6 mnkr med 6 mnkr styrkta egna medel utöver kassagolvet. Körsteg: Registrera avslaget och försök frisläppa huvudalternativet. Pröva sedan den mindre etappens omfattning, likviditet och beslutsmandat separat. Godkännande och bevis: Räkna 0 mnkr av den villkorade krediten som tillgänglig. Huvudalternativet spärras; den mindre etappen kan prövas med eget beslut. Spara ägarbeslut, kreditvillkor och separat etappkalkyl."
},
{
"nr": 61,
"familj": "TF-04",
"variant": "TF-04/H-061",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 61 i källan."
},
{
"nr": 62,
"familj": "TF-04",
"variant": "TF-04/H-062",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 62 i källan."
},
{
"nr": 63,
"familj": "TF-04",
"variant": "TF-04/H-063",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 63 i källan."
},
{
"nr": 64,
"familj": "TF-04",
"variant": "TF-04/H-064",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 64 i källan."
},
{
"nr": 65,
"familj": "TF-04",
"variant": "TF-04/H-065",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 65 i källan."
},
{
"nr": 66,
"familj": "TF-04",
"variant": "TF-04/H-066",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 66 i källan."
},
{
"nr": 67,
"familj": "TF-04",
"variant": "TF-04/H-067",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 67 i källan."
},
{
"nr": 68,
"familj": "TF-04",
"variant": "TF-04/H-068",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 68 i källan."
},
{
"nr": 69,
"familj": "TF-04",
"variant": "TF-04/H-069",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 69 i källan."
},
{
"nr": 70,
"familj": "TF-04",
"variant": "TF-04/H-070",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 70 i källan."
},
{
"nr": 71,
"familj": "TF-04",
"variant": "TF-04/H-071",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 71 i källan."
},
{
"nr": 72,
"familj": "TF-04",
"variant": "TF-04/H-072",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 72 i källan."
},
{
"nr": 73,
"familj": "TF-04",
"variant": "TF-04/H-073",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 73 i källan."
},
{
"nr": 74,
"familj": "TF-04",
"variant": "TF-04/H-074",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 74 i källan."
},
{
"nr": 75,
"familj": "TF-04",
"variant": "TF-04/H-075",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 75 i källan."
},
{
"nr": 76,
"familj": "TF-04",
"variant": "TF-04/H-076",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 76 i källan."
},
{
"nr": 77,
"familj": "TF-04",
"variant": "TF-04/H-077",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 77 i källan."
},
{
"nr": 78,
"familj": "TF-04",
"variant": "TF-04/H-078",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 78 i källan."
},
{
"nr": 79,
"familj": "TF-04",
"variant": "TF-04/H-079",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 79 i källan."
},
{
"nr": 80,
"familj": "TF-04",
"variant": "TF-04/H-080",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-04 för hinder 80 i källan."
},
{
"nr": 81,
"familj": "TF-05",
"variant": "TF-05/H-081",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 81 i källan."
},
{
"nr": 82,
"familj": "TF-05",
"variant": "TF-05/H-082",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 82 i källan."
},
{
"nr": 83,
"familj": "TF-05",
"variant": "TF-05/H-083",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 83 i källan."
},
{
"nr": 84,
"familj": "TF-05",
"variant": "TF-05/H-084",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 84 i källan."
},
{
"nr": 85,
"familj": "TF-05",
"variant": "TF-05/H-085",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 85 i källan."
},
{
"nr": 86,
"familj": "TF-05",
"variant": "TF-05/H-086",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 86 i källan."
},
{
"nr": 87,
"familj": "TF-05",
"variant": "TF-05/H-087",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 87 i källan."
},
{
"nr": 88,
"familj": "TF-05",
"variant": "TF-05/H-088",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 88 i källan."
},
{
"nr": 89,
"familj": "TF-05",
"variant": "TF-05/H-089",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 89 i källan."
},
{
"nr": 90,
"familj": "TF-05",
"variant": "TF-05/H-090",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 90 i källan."
},
{
"nr": 91,
"familj": "TF-05",
"variant": "TF-05/H-091",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 91 i källan."
},
{
"nr": 92,
"familj": "TF-05",
"variant": "TF-05/H-092",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 92 i källan."
},
{
"nr": 93,
"familj": "TF-05",
"variant": "TF-05/H-093",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 93 i källan."
},
{
"nr": 94,
"familj": "TF-05",
"variant": "TF-05/H-094",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 94 i källan."
},
{
"nr": 95,
"familj": "TF-05",
"variant": "TF-05/H-095",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 95 i källan."
},
{
"nr": 96,
"familj": "TF-05",
"variant": "TF-05/H-096",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 96 i källan."
},
{
"nr": 97,
"familj": "TF-05",
"variant": "TF-05/H-097",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 97 i källan."
},
{
"nr": 98,
"familj": "TF-05",
"variant": "TF-05/H-098",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 98 i källan."
},
{
"nr": 99,
"familj": "TF-05",
"variant": "TF-05/H-099",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 99 i källan."
},
{
"nr": 100,
"familj": "TF-05",
"variant": "TF-05/H-100",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-05 för hinder 100 i källan."
},
{
"nr": 101,
"familj": "TF-06",
"variant": "TF-06/H-101",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 101 i källan."
},
{
"nr": 102,
"familj": "TF-06",
"variant": "TF-06/H-102",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 102 i källan."
},
{
"nr": 103,
"familj": "TF-06",
"variant": "TF-06/H-103",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 103 i källan."
},
{
"nr": 104,
"familj": "TF-06",
"variant": "TF-06/H-104",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 104 i källan."
},
{
"nr": 105,
"familj": "TF-06",
"variant": "TF-06/H-105",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 105 i källan."
},
{
"nr": 106,
"familj": "TF-06",
"variant": "TF-06/H-106",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 106 i källan."
},
{
"nr": 107,
"familj": "TF-06",
"variant": "TF-06/H-107",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 107 i källan."
},
{
"nr": 108,
"familj": "TF-06",
"variant": "TF-06/H-108",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 108 i källan."
},
{
"nr": 109,
"familj": "TF-06",
"variant": "TF-06/H-109",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 109 i källan."
},
{
"nr": 110,
"familj": "TF-06",
"variant": "TF-06/H-110",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 110 i källan."
},
{
"nr": 111,
"familj": "TF-06",
"variant": "TF-06/H-111",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 111 i källan."
},
{
"nr": 112,
"familj": "TF-06",
"variant": "TF-06/H-112",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 112 i källan."
},
{
"nr": 113,
"familj": "TF-06",
"variant": "TF-06/H-113",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 113 i källan."
},
{
"nr": 114,
"familj": "TF-06",
"variant": "TF-06/H-114",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 114 i källan."
},
{
"nr": 115,
"familj": "TF-06",
"variant": "TF-06/H-115",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 115 i källan."
},
{
"nr": 116,
"familj": "TF-06",
"variant": "TF-06/H-116",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 116 i källan."
},
{
"nr": 117,
"familj": "TF-06",
"variant": "TF-06/H-117",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 117 i källan."
},
{
"nr": 118,
"familj": "TF-06",
"variant": "TF-06/H-118",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 118 i källan."
},
{
"nr": 119,
"familj": "TF-06",
"variant": "TF-06/H-119",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 119 i källan."
},
{
"nr": 120,
"familj": "TF-06",
"variant": "TF-06/H-120",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-06 för hinder 120 i källan."
},
{
"nr": 121,
"familj": "TF-07",
"variant": "TF-07/H-121",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 121 i källan."
},
{
"nr": 122,
"familj": "TF-07",
"variant": "TF-07/H-122",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 122 i källan."
},
{
"nr": 123,
"familj": "TF-07",
"variant": "TF-07/H-123",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 123 i källan."
},
{
"nr": 124,
"familj": "TF-07",
"variant": "TF-07/H-124",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 124 i källan."
},
{
"nr": 125,
"familj": "TF-07",
"variant": "TF-07/H-125",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 125 i källan."
},
{
"nr": 126,
"familj": "TF-07",
"variant": "TF-07/H-126",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 126 i källan."
},
{
"nr": 127,
"familj": "TF-07",
"variant": "TF-07/H-127",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 127 i källan."
},
{
"nr": 128,
"familj": "TF-07",
"variant": "TF-07/H-128",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 128 i källan."
},
{
"nr": 129,
"familj": "TF-07",
"variant": "TF-07/H-129",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 129 i källan."
},
{
"nr": 130,
"familj": "TF-07",
"variant": "TF-07/H-130",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 130 i källan."
},
{
"nr": 131,
"familj": "TF-07",
"variant": "TF-07/H-131",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 131 i källan."
},
{
"nr": 132,
"familj": "TF-07",
"variant": "TF-07/H-132",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 132 i källan."
},
{
"nr": 133,
"familj": "TF-07",
"variant": "TF-07/H-133",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 133 i källan."
},
{
"nr": 134,
"familj": "TF-07",
"variant": "TF-07/H-134",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 134 i källan."
},
{
"nr": 135,
"familj": "TF-07",
"variant": "TF-07/H-135",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 135 i källan."
},
{
"nr": 136,
"familj": "TF-07",
"variant": "TF-07/H-136",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 136 i källan."
},
{
"nr": 137,
"familj": "TF-07",
"variant": "TF-07/H-137",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 137 i källan."
},
{
"nr": 138,
"familj": "TF-07",
"variant": "TF-07/H-138",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 138 i källan."
},
{
"nr": 139,
"familj": "TF-07",
"variant": "TF-07/H-139",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 139 i källan."
},
{
"nr": 140,
"familj": "TF-07",
"variant": "TF-07/H-140",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-07 för hinder 140 i källan."
},
{
"nr": 141,
"familj": "TF-08",
"variant": "TF-08/H-141",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 141 i källan."
},
{
"nr": 142,
"familj": "TF-08",
"variant": "TF-08/H-142",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 142 i källan."
},
{
"nr": 143,
"familj": "TF-08",
"variant": "TF-08/H-143",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 143 i källan."
},
{
"nr": 144,
"familj": "TF-08",
"variant": "TF-08/H-144",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 144 i källan."
},
{
"nr": 145,
"familj": "TF-08",
"variant": "TF-08/H-145",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 145 i källan."
},
{
"nr": 146,
"familj": "TF-08",
"variant": "TF-08/H-146",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 146 i källan."
},
{
"nr": 147,
"familj": "TF-08",
"variant": "TF-08/H-147",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 147 i källan."
},
{
"nr": 148,
"familj": "TF-08",
"variant": "TF-08/H-148",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 148 i källan."
},
{
"nr": 149,
"familj": "TF-08",
"variant": "TF-08/H-149",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 149 i källan."
},
{
"nr": 150,
"familj": "TF-08",
"variant": "TF-08/H-150",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 150 i källan."
},
{
"nr": 151,
"familj": "TF-08",
"variant": "TF-08/H-151",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 151 i källan."
},
{
"nr": 152,
"familj": "TF-08",
"variant": "TF-08/H-152",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 152 i källan."
},
{
"nr": 153,
"familj": "TF-08",
"variant": "TF-08/H-153",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 153 i källan."
},
{
"nr": 154,
"familj": "TF-08",
"variant": "TF-08/H-154",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 154 i källan."
},
{
"nr": 155,
"familj": "TF-08",
"variant": "TF-08/H-155",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 155 i källan."
},
{
"nr": 156,
"familj": "TF-08",
"variant": "TF-08/H-156",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 156 i källan."
},
{
"nr": 157,
"familj": "TF-08",
"variant": "TF-08/H-157",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 157 i källan."
},
{
"nr": 158,
"familj": "TF-08",
"variant": "TF-08/H-158",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 158 i källan."
},
{
"nr": 159,
"familj": "TF-08",
"variant": "TF-08/H-159",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 159 i källan."
},
{
"nr": 160,
"familj": "TF-08",
"variant": "TF-08/H-160",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-08 för hinder 160 i källan."
},
{
"nr": 161,
"familj": "TF-09",
"variant": "TF-09/H-161",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 161 i källan."
},
{
"nr": 162,
"familj": "TF-09",
"variant": "TF-09/H-162",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 162 i källan."
},
{
"nr": 163,
"familj": "TF-09",
"variant": "TF-09/H-163",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 163 i källan."
},
{
"nr": 164,
"familj": "TF-09",
"variant": "TF-09/H-164",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 164 i källan."
},
{
"nr": 165,
"familj": "TF-09",
"variant": "TF-09/H-165",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 165 i källan."
},
{
"nr": 166,
"familj": "TF-09",
"variant": "TF-09/H-166",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 166 i källan."
},
{
"nr": 167,
"familj": "TF-09",
"variant": "TF-09/H-167",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 167 i källan."
},
{
"nr": 168,
"familj": "TF-09",
"variant": "TF-09/H-168",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 168 i källan."
},
{
"nr": 169,
"familj": "TF-09",
"variant": "TF-09/H-169",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 169 i källan."
},
{
"nr": 170,
"familj": "TF-09",
"variant": "TF-09/H-170",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 170 i källan."
},
{
"nr": 171,
"familj": "TF-09",
"variant": "TF-09/H-171",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 171 i källan."
},
{
"nr": 172,
"familj": "TF-09",
"variant": "TF-09/H-172",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 172 i källan."
},
{
"nr": 173,
"familj": "TF-09",
"variant": "TF-09/H-173",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 173 i källan."
},
{
"nr": 174,
"familj": "TF-09",
"variant": "TF-09/H-174",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 174 i källan."
},
{
"nr": 175,
"familj": "TF-09",
"variant": "TF-09/H-175",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 175 i källan."
},
{
"nr": 176,
"familj": "TF-09",
"variant": "TF-09/H-176",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 176 i källan."
},
{
"nr": 177,
"familj": "TF-09",
"variant": "TF-09/H-177",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 177 i källan."
},
{
"nr": 178,
"familj": "TF-09",
"variant": "TF-09/H-178",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 178 i källan."
},
{
"nr": 179,
"familj": "TF-09",
"variant": "TF-09/H-179",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 179 i källan."
},
{
"nr": 180,
"familj": "TF-09",
"variant": "TF-09/H-180",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-09 för hinder 180 i källan."
},
{
"nr": 181,
"familj": "TF-10",
"variant": "TF-10/H-181",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 181 i källan."
},
{
"nr": 182,
"familj": "TF-10",
"variant": "TF-10/H-182",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 182 i källan."
},
{
"nr": 183,
"familj": "TF-10",
"variant": "TF-10/H-183",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 183 i källan."
},
{
"nr": 184,
"familj": "TF-10",
"variant": "TF-10/H-184",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 184 i källan."
},
{
"nr": 185,
"familj": "TF-10",
"variant": "TF-10/H-185",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 185 i källan."
},
{
"nr": 186,
"familj": "TF-10",
"variant": "TF-10/H-186",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 186 i källan."
},
{
"nr": 187,
"familj": "TF-10",
"variant": "TF-10/H-187",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 187 i källan."
},
{
"nr": 188,
"familj": "TF-10",
"variant": "TF-10/H-188",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 188 i källan."
},
{
"nr": 189,
"familj": "TF-10",
"variant": "TF-10/H-189",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 189 i källan."
},
{
"nr": 190,
"familj": "TF-10",
"variant": "TF-10/H-190",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 190 i källan."
},
{
"nr": 191,
"familj": "TF-10",
"variant": "TF-10/H-191",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 191 i källan."
},
{
"nr": 192,
"familj": "TF-10",
"variant": "TF-10/H-192",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 192 i källan."
},
{
"nr": 193,
"familj": "TF-10",
"variant": "TF-10/H-193",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 193 i källan."
},
{
"nr": 194,
"familj": "TF-10",
"variant": "TF-10/H-194",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 194 i källan."
},
{
"nr": 195,
"familj": "TF-10",
"variant": "TF-10/H-195",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 195 i källan."
},
{
"nr": 196,
"familj": "TF-10",
"variant": "TF-10/H-196",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 196 i källan."
},
{
"nr": 197,
"familj": "TF-10",
"variant": "TF-10/H-197",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 197 i källan."
},
{
"nr": 198,
"familj": "TF-10",
"variant": "TF-10/H-198",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 198 i källan."
},
{
"nr": 199,
"familj": "TF-10",
"variant": "TF-10/H-199",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 199 i källan."
},
{
"nr": 200,
"familj": "TF-10",
"variant": "TF-10/H-200",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-10 för hinder 200 i källan."
},
{
"nr": 201,
"familj": "TF-11",
"variant": "TF-11/H-201",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 201 i källan."
},
{
"nr": 202,
"familj": "TF-11",
"variant": "TF-11/H-202",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 202 i källan."
},
{
"nr": 203,
"familj": "TF-11",
"variant": "TF-11/H-203",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 203 i källan."
},
{
"nr": 204,
"familj": "TF-11",
"variant": "TF-11/H-204",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 204 i källan."
},
{
"nr": 205,
"familj": "TF-11",
"variant": "TF-11/H-205",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 205 i källan."
},
{
"nr": 206,
"familj": "TF-11",
"variant": "TF-11/H-206",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 206 i källan."
},
{
"nr": 207,
"familj": "TF-11",
"variant": "TF-11/H-207",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 207 i källan."
},
{
"nr": 208,
"familj": "TF-11",
"variant": "TF-11/H-208",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 208 i källan."
},
{
"nr": 209,
"familj": "TF-11",
"variant": "TF-11/H-209",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 209 i källan."
},
{
"nr": 210,
"familj": "TF-11",
"variant": "TF-11/H-210",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 210 i källan."
},
{
"nr": 211,
"familj": "TF-11",
"variant": "TF-11/H-211",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 211 i källan."
},
{
"nr": 212,
"familj": "TF-11",
"variant": "TF-11/H-212",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 212 i källan."
},
{
"nr": 213,
"familj": "TF-11",
"variant": "TF-11/H-213",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 213 i källan."
},
{
"nr": 214,
"familj": "TF-11",
"variant": "TF-11/H-214",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 214 i källan."
},
{
"nr": 215,
"familj": "TF-11",
"variant": "TF-11/H-215",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 215 i källan."
},
{
"nr": 216,
"familj": "TF-11",
"variant": "TF-11/H-216",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 216 i källan."
},
{
"nr": 217,
"familj": "TF-11",
"variant": "TF-11/H-217",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 217 i källan."
},
{
"nr": 218,
"familj": "TF-11",
"variant": "TF-11/H-218",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 218 i källan."
},
{
"nr": 219,
"familj": "TF-11",
"variant": "TF-11/H-219",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 219 i källan."
},
{
"nr": 220,
"familj": "TF-11",
"variant": "TF-11/H-220",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-11 för hinder 220 i källan."
},
{
"nr": 221,
"familj": "TF-12",
"variant": "TF-12/H-221",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 221 i källan."
},
{
"nr": 222,
"familj": "TF-12",
"variant": "TF-12/H-222",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 222 i källan."
},
{
"nr": 223,
"familj": "TF-12",
"variant": "TF-12/H-223",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 223 i källan."
},
{
"nr": 224,
"familj": "TF-12",
"variant": "TF-12/H-224",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 224 i källan."
},
{
"nr": 225,
"familj": "TF-12",
"variant": "TF-12/H-225",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 225 i källan."
},
{
"nr": 226,
"familj": "TF-12",
"variant": "TF-12/H-226",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 226 i källan."
},
{
"nr": 227,
"familj": "TF-12",
"variant": "TF-12/H-227",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 227 i källan."
},
{
"nr": 228,
"familj": "TF-12",
"variant": "TF-12/H-228",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 228 i källan."
},
{
"nr": 229,
"familj": "TF-12",
"variant": "TF-12/H-229",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 229 i källan."
},
{
"nr": 230,
"familj": "TF-12",
"variant": "TF-12/H-230",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 230 i källan."
},
{
"nr": 231,
"familj": "TF-12",
"variant": "TF-12/H-231",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 231 i källan."
},
{
"nr": 232,
"familj": "TF-12",
"variant": "TF-12/H-232",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 232 i källan."
},
{
"nr": 233,
"familj": "TF-12",
"variant": "TF-12/H-233",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 233 i källan."
},
{
"nr": 234,
"familj": "TF-12",
"variant": "TF-12/H-234",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 234 i källan."
},
{
"nr": 235,
"familj": "TF-12",
"variant": "TF-12/H-235",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 235 i källan."
},
{
"nr": 236,
"familj": "TF-12",
"variant": "TF-12/H-236",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 236 i källan."
},
{
"nr": 237,
"familj": "TF-12",
"variant": "TF-12/H-237",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 237 i källan."
},
{
"nr": 238,
"familj": "TF-12",
"variant": "TF-12/H-238",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 238 i källan."
},
{
"nr": 239,
"familj": "TF-12",
"variant": "TF-12/H-239",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 239 i källan."
},
{
"nr": 240,
"familj": "TF-12",
"variant": "TF-12/H-240",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-12 för hinder 240 i källan."
},
{
"nr": 241,
"familj": "TF-13",
"variant": "TF-13/H-241",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 241 i källan."
},
{
"nr": 242,
"familj": "TF-13",
"variant": "TF-13/H-242",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 242 i källan."
},
{
"nr": 243,
"familj": "TF-13",
"variant": "TF-13/H-243",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 243 i källan."
},
{
"nr": 244,
"familj": "TF-13",
"variant": "TF-13/H-244",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 244 i källan."
},
{
"nr": 245,
"familj": "TF-13",
"variant": "TF-13/H-245",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 245 i källan."
},
{
"nr": 246,
"familj": "TF-13",
"variant": "TF-13/H-246",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 246 i källan."
},
{
"nr": 247,
"familj": "TF-13",
"variant": "TF-13/H-247",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 247 i källan."
},
{
"nr": 248,
"familj": "TF-13",
"variant": "TF-13/H-248",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 248 i källan."
},
{
"nr": 249,
"familj": "TF-13",
"variant": "TF-13/H-249",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 249 i källan."
},
{
"nr": 250,
"familj": "TF-13",
"variant": "TF-13/H-250",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 250 i källan."
},
{
"nr": 251,
"familj": "TF-13",
"variant": "TF-13/H-251",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 251 i källan."
},
{
"nr": 252,
"familj": "TF-13",
"variant": "TF-13/H-252",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 252 i källan."
},
{
"nr": 253,
"familj": "TF-13",
"variant": "TF-13/H-253",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 253 i källan."
},
{
"nr": 254,
"familj": "TF-13",
"variant": "TF-13/H-254",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 254 i källan."
},
{
"nr": 255,
"familj": "TF-13",
"variant": "TF-13/H-255",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 255 i källan."
},
{
"nr": 256,
"familj": "TF-13",
"variant": "TF-13/H-256",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 256 i källan."
},
{
"nr": 257,
"familj": "TF-13",
"variant": "TF-13/H-257",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 257 i källan."
},
{
"nr": 258,
"familj": "TF-13",
"variant": "TF-13/H-258",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 258 i källan."
},
{
"nr": 259,
"familj": "TF-13",
"variant": "TF-13/H-259",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 259 i källan."
},
{
"nr": 260,
"familj": "TF-13",
"variant": "TF-13/H-260",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-13 för hinder 260 i källan."
},
{
"nr": 261,
"familj": "TF-14",
"variant": "TF-14/H-261",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 261 i källan."
},
{
"nr": 262,
"familj": "TF-14",
"variant": "TF-14/H-262",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 262 i källan."
},
{
"nr": 263,
"familj": "TF-14",
"variant": "TF-14/H-263",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 263 i källan."
},
{
"nr": 264,
"familj": "TF-14",
"variant": "TF-14/H-264",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 264 i källan."
},
{
"nr": 265,
"familj": "TF-14",
"variant": "TF-14/H-265",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 265 i källan."
},
{
"nr": 266,
"familj": "TF-14",
"variant": "TF-14/H-266",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 266 i källan."
},
{
"nr": 267,
"familj": "TF-14",
"variant": "TF-14/H-267",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 267 i källan."
},
{
"nr": 268,
"familj": "TF-14",
"variant": "TF-14/H-268",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 268 i källan."
},
{
"nr": 269,
"familj": "TF-14",
"variant": "TF-14/H-269",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 269 i källan."
},
{
"nr": 270,
"familj": "TF-14",
"variant": "TF-14/H-270",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 270 i källan."
},
{
"nr": 271,
"familj": "TF-14",
"variant": "TF-14/H-271",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 271 i källan."
},
{
"nr": 272,
"familj": "TF-14",
"variant": "TF-14/H-272",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 272 i källan."
},
{
"nr": 273,
"familj": "TF-14",
"variant": "TF-14/H-273",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 273 i källan."
},
{
"nr": 274,
"familj": "TF-14",
"variant": "TF-14/H-274",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 274 i källan."
},
{
"nr": 275,
"familj": "TF-14",
"variant": "TF-14/H-275",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 275 i källan."
},
{
"nr": 276,
"familj": "TF-14",
"variant": "TF-14/H-276",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 276 i källan."
},
{
"nr": 277,
"familj": "TF-14",
"variant": "TF-14/H-277",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 277 i källan."
},
{
"nr": 278,
"familj": "TF-14",
"variant": "TF-14/H-278",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 278 i källan."
},
{
"nr": 279,
"familj": "TF-14",
"variant": "TF-14/H-279",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 279 i källan."
},
{
"nr": 280,
"familj": "TF-14",
"variant": "TF-14/H-280",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-14 för hinder 280 i källan."
},
{
"nr": 281,
"familj": "TF-15",
"variant": "TF-15/H-281",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 281 i källan."
},
{
"nr": 282,
"familj": "TF-15",
"variant": "TF-15/H-282",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 282 i källan."
},
{
"nr": 283,
"familj": "TF-15",
"variant": "TF-15/H-283",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 283 i källan."
},
{
"nr": 284,
"familj": "TF-15",
"variant": "TF-15/H-284",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 284 i källan."
},
{
"nr": 285,
"familj": "TF-15",
"variant": "TF-15/H-285",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 285 i källan."
},
{
"nr": 286,
"familj": "TF-15",
"variant": "TF-15/H-286",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 286 i källan."
},
{
"nr": 287,
"familj": "TF-15",
"variant": "TF-15/H-287",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 287 i källan."
},
{
"nr": 288,
"familj": "TF-15",
"variant": "TF-15/H-288",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 288 i källan."
},
{
"nr": 289,
"familj": "TF-15",
"variant": "TF-15/H-289",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 289 i källan."
},
{
"nr": 290,
"familj": "TF-15",
"variant": "TF-15/H-290",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 290 i källan."
},
{
"nr": 291,
"familj": "TF-15",
"variant": "TF-15/H-291",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 291 i källan."
},
{
"nr": 292,
"familj": "TF-15",
"variant": "TF-15/H-292",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 292 i källan."
},
{
"nr": 293,
"familj": "TF-15",
"variant": "TF-15/H-293",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 293 i källan."
},
{
"nr": 294,
"familj": "TF-15",
"variant": "TF-15/H-294",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 294 i källan."
},
{
"nr": 295,
"familj": "TF-15",
"variant": "TF-15/H-295",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 295 i källan."
},
{
"nr": 296,
"familj": "TF-15",
"variant": "TF-15/H-296",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 296 i källan."
},
{
"nr": 297,
"familj": "TF-15",
"variant": "TF-15/H-297",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 297 i källan."
},
{
"nr": 298,
"familj": "TF-15",
"variant": "TF-15/H-298",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 298 i källan."
},
{
"nr": 299,
"familj": "TF-15",
"variant": "TF-15/H-299",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 299 i källan."
},
{
"nr": 300,
"familj": "TF-15",
"variant": "TF-15/H-300",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-15 för hinder 300 i källan."
},
{
"nr": 301,
"familj": "TF-16",
"variant": "TF-16/H-301",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 301 i källan."
},
{
"nr": 302,
"familj": "TF-16",
"variant": "TF-16/H-302",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 302 i källan."
},
{
"nr": 303,
"familj": "TF-16",
"variant": "TF-16/H-303",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 303 i källan."
},
{
"nr": 304,
"familj": "TF-16",
"variant": "TF-16/H-304",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 304 i källan."
},
{
"nr": 305,
"familj": "TF-16",
"variant": "TF-16/H-305",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 305 i källan."
},
{
"nr": 306,
"familj": "TF-16",
"variant": "TF-16/H-306",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 306 i källan."
},
{
"nr": 307,
"familj": "TF-16",
"variant": "TF-16/H-307",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 307 i källan."
},
{
"nr": 308,
"familj": "TF-16",
"variant": "TF-16/H-308",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 308 i källan."
},
{
"nr": 309,
"familj": "TF-16",
"variant": "TF-16/H-309",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 309 i källan."
},
{
"nr": 310,
"familj": "TF-16",
"variant": "TF-16/H-310",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 310 i källan."
},
{
"nr": 311,
"familj": "TF-16",
"variant": "TF-16/H-311",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 311 i källan."
},
{
"nr": 312,
"familj": "TF-16",
"variant": "TF-16/H-312",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 312 i källan."
},
{
"nr": 313,
"familj": "TF-16",
"variant": "TF-16/H-313",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 313 i källan."
},
{
"nr": 314,
"familj": "TF-16",
"variant": "TF-16/H-314",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 314 i källan."
},
{
"nr": 315,
"familj": "TF-16",
"variant": "TF-16/H-315",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 315 i källan."
},
{
"nr": 316,
"familj": "TF-16",
"variant": "TF-16/H-316",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 316 i källan."
},
{
"nr": 317,
"familj": "TF-16",
"variant": "TF-16/H-317",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 317 i källan."
},
{
"nr": 318,
"familj": "TF-16",
"variant": "TF-16/H-318",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 318 i källan."
},
{
"nr": 319,
"familj": "TF-16",
"variant": "TF-16/H-319",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 319 i källan."
},
{
"nr": 320,
"familj": "TF-16",
"variant": "TF-16/H-320",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-16 för hinder 320 i källan."
},
{
"nr": 321,
"familj": "TF-17",
"variant": "TF-17/H-321",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 321 i källan."
},
{
"nr": 322,
"familj": "TF-17",
"variant": "TF-17/H-322",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 322 i källan."
},
{
"nr": 323,
"familj": "TF-17",
"variant": "TF-17/H-323",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 323 i källan."
},
{
"nr": 324,
"familj": "TF-17",
"variant": "TF-17/H-324",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 324 i källan."
},
{
"nr": 325,
"familj": "TF-17",
"variant": "TF-17/H-325",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 325 i källan."
},
{
"nr": 326,
"familj": "TF-17",
"variant": "TF-17/H-326",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 326 i källan."
},
{
"nr": 327,
"familj": "TF-17",
"variant": "TF-17/H-327",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 327 i källan."
},
{
"nr": 328,
"familj": "TF-17",
"variant": "TF-17/H-328",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 328 i källan."
},
{
"nr": 329,
"familj": "TF-17",
"variant": "TF-17/H-329",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 329 i källan."
},
{
"nr": 330,
"familj": "TF-17",
"variant": "TF-17/H-330",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 330 i källan."
},
{
"nr": 331,
"familj": "TF-17",
"variant": "TF-17/H-331",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 331 i källan."
},
{
"nr": 332,
"familj": "TF-17",
"variant": "TF-17/H-332",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 332 i källan."
},
{
"nr": 333,
"familj": "TF-17",
"variant": "TF-17/H-333",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 333 i källan."
},
{
"nr": 334,
"familj": "TF-17",
"variant": "TF-17/H-334",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 334 i källan."
},
{
"nr": 335,
"familj": "TF-17",
"variant": "TF-17/H-335",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 335 i källan."
},
{
"nr": 336,
"familj": "TF-17",
"variant": "TF-17/H-336",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 336 i källan."
},
{
"nr": 337,
"familj": "TF-17",
"variant": "TF-17/H-337",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 337 i källan."
},
{
"nr": 338,
"familj": "TF-17",
"variant": "TF-17/H-338",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 338 i källan."
},
{
"nr": 339,
"familj": "TF-17",
"variant": "TF-17/H-339",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 339 i källan."
},
{
"nr": 340,
"familj": "TF-17",
"variant": "TF-17/H-340",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-17 för hinder 340 i källan."
},
{
"nr": 341,
"familj": "TF-18",
"variant": "TF-18/H-341",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 341 i källan."
},
{
"nr": 342,
"familj": "TF-18",
"variant": "TF-18/H-342",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 342 i källan."
},
{
"nr": 343,
"familj": "TF-18",
"variant": "TF-18/H-343",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 343 i källan."
},
{
"nr": 344,
"familj": "TF-18",
"variant": "TF-18/H-344",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 344 i källan."
},
{
"nr": 345,
"familj": "TF-18",
"variant": "TF-18/H-345",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 345 i källan."
},
{
"nr": 346,
"familj": "TF-18",
"variant": "TF-18/H-346",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 346 i källan."
},
{
"nr": 347,
"familj": "TF-18",
"variant": "TF-18/H-347",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 347 i källan."
},
{
"nr": 348,
"familj": "TF-18",
"variant": "TF-18/H-348",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 348 i källan."
},
{
"nr": 349,
"familj": "TF-18",
"variant": "TF-18/H-349",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 349 i källan."
},
{
"nr": 350,
"familj": "TF-18",
"variant": "TF-18/H-350",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 350 i källan."
},
{
"nr": 351,
"familj": "TF-18",
"variant": "TF-18/H-351",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 351 i källan."
},
{
"nr": 352,
"familj": "TF-18",
"variant": "TF-18/H-352",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 352 i källan."
},
{
"nr": 353,
"familj": "TF-18",
"variant": "TF-18/H-353",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 353 i källan."
},
{
"nr": 354,
"familj": "TF-18",
"variant": "TF-18/H-354",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 354 i källan."
},
{
"nr": 355,
"familj": "TF-18",
"variant": "TF-18/H-355",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 355 i källan."
},
{
"nr": 356,
"familj": "TF-18",
"variant": "TF-18/H-356",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 356 i källan."
},
{
"nr": 357,
"familj": "TF-18",
"variant": "TF-18/H-357",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 357 i källan."
},
{
"nr": 358,
"familj": "TF-18",
"variant": "TF-18/H-358",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 358 i källan."
},
{
"nr": 359,
"familj": "TF-18",
"variant": "TF-18/H-359",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 359 i källan."
},
{
"nr": 360,
"familj": "TF-18",
"variant": "TF-18/H-360",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-18 för hinder 360 i källan."
},
{
"nr": 361,
"familj": "TF-19",
"variant": "TF-19/H-361",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 361 i källan."
},
{
"nr": 362,
"familj": "TF-19",
"variant": "TF-19/H-362",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 362 i källan."
},
{
"nr": 363,
"familj": "TF-19",
"variant": "TF-19/H-363",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 363 i källan."
},
{
"nr": 364,
"familj": "TF-19",
"variant": "TF-19/H-364",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 364 i källan."
},
{
"nr": 365,
"familj": "TF-19",
"variant": "TF-19/H-365",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 365 i källan."
},
{
"nr": 366,
"familj": "TF-19",
"variant": "TF-19/H-366",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 366 i källan."
},
{
"nr": 367,
"familj": "TF-19",
"variant": "TF-19/H-367",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 367 i källan."
},
{
"nr": 368,
"familj": "TF-19",
"variant": "TF-19/H-368",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 368 i källan."
},
{
"nr": 369,
"familj": "TF-19",
"variant": "TF-19/H-369",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 369 i källan."
},
{
"nr": 370,
"familj": "TF-19",
"variant": "TF-19/H-370",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 370 i källan."
},
{
"nr": 371,
"familj": "TF-19",
"variant": "TF-19/H-371",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 371 i källan."
},
{
"nr": 372,
"familj": "TF-19",
"variant": "TF-19/H-372",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 372 i källan."
},
{
"nr": 373,
"familj": "TF-19",
"variant": "TF-19/H-373",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 373 i källan."
},
{
"nr": 374,
"familj": "TF-19",
"variant": "TF-19/H-374",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 374 i källan."
},
{
"nr": 375,
"familj": "TF-19",
"variant": "TF-19/H-375",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 375 i källan."
},
{
"nr": 376,
"familj": "TF-19",
"variant": "TF-19/H-376",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 376 i källan."
},
{
"nr": 377,
"familj": "TF-19",
"variant": "TF-19/H-377",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 377 i källan."
},
{
"nr": 378,
"familj": "TF-19",
"variant": "TF-19/H-378",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 378 i källan."
},
{
"nr": 379,
"familj": "TF-19",
"variant": "TF-19/H-379",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 379 i källan."
},
{
"nr": 380,
"familj": "TF-19",
"variant": "TF-19/H-380",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-19 för hinder 380 i källan."
},
{
"nr": 381,
"familj": "TF-20",
"variant": "TF-20/H-381",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 381 i källan."
},
{
"nr": 382,
"familj": "TF-20",
"variant": "TF-20/H-382",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 382 i källan."
},
{
"nr": 383,
"familj": "TF-20",
"variant": "TF-20/H-383",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 383 i källan."
},
{
"nr": 384,
"familj": "TF-20",
"variant": "TF-20/H-384",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 384 i källan."
},
{
"nr": 385,
"familj": "TF-20",
"variant": "TF-20/H-385",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 385 i källan."
},
{
"nr": 386,
"familj": "TF-20",
"variant": "TF-20/H-386",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 386 i källan."
},
{
"nr": 387,
"familj": "TF-20",
"variant": "TF-20/H-387",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 387 i källan."
},
{
"nr": 388,
"familj": "TF-20",
"variant": "TF-20/H-388",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 388 i källan."
},
{
"nr": 389,
"familj": "TF-20",
"variant": "TF-20/H-389",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 389 i källan."
},
{
"nr": 390,
"familj": "TF-20",
"variant": "TF-20/H-390",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 390 i källan."
},
{
"nr": 391,
"familj": "TF-20",
"variant": "TF-20/H-391",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 391 i källan."
},
{
"nr": 392,
"familj": "TF-20",
"variant": "TF-20/H-392",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 392 i källan."
},
{
"nr": 393,
"familj": "TF-20",
"variant": "TF-20/H-393",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 393 i källan."
},
{
"nr": 394,
"familj": "TF-20",
"variant": "TF-20/H-394",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 394 i källan."
},
{
"nr": 395,
"familj": "TF-20",
"variant": "TF-20/H-395",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 395 i källan."
},
{
"nr": 396,
"familj": "TF-20",
"variant": "TF-20/H-396",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 396 i källan."
},
{
"nr": 397,
"familj": "TF-20",
"variant": "TF-20/H-397",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 397 i källan."
},
{
"nr": 398,
"familj": "TF-20",
"variant": "TF-20/H-398",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 398 i källan."
},
{
"nr": 399,
"familj": "TF-20",
"variant": "TF-20/H-399",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 399 i källan."
},
{
"nr": 400,
"familj": "TF-20",
"variant": "TF-20/H-400",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-20 för hinder 400 i källan."
},
{
"nr": 401,
"familj": "TF-21",
"variant": "TF-21/H-401",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 401 i källan."
},
{
"nr": 402,
"familj": "TF-21",
"variant": "TF-21/H-402",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 402 i källan."
},
{
"nr": 403,
"familj": "TF-21",
"variant": "TF-21/H-403",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 403 i källan."
},
{
"nr": 404,
"familj": "TF-21",
"variant": "TF-21/H-404",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 404 i källan."
},
{
"nr": 405,
"familj": "TF-21",
"variant": "TF-21/H-405",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 405 i källan."
},
{
"nr": 406,
"familj": "TF-21",
"variant": "TF-21/H-406",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 406 i källan."
},
{
"nr": 407,
"familj": "TF-21",
"variant": "TF-21/H-407",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 407 i källan."
},
{
"nr": 408,
"familj": "TF-21",
"variant": "TF-21/H-408",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 408 i källan."
},
{
"nr": 409,
"familj": "TF-21",
"variant": "TF-21/H-409",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 409 i källan."
},
{
"nr": 410,
"familj": "TF-21",
"variant": "TF-21/H-410",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 410 i källan."
},
{
"nr": 411,
"familj": "TF-21",
"variant": "TF-21/H-411",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 411 i källan."
},
{
"nr": 412,
"familj": "TF-21",
"variant": "TF-21/H-412",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 412 i källan."
},
{
"nr": 413,
"familj": "TF-21",
"variant": "TF-21/H-413",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 413 i källan."
},
{
"nr": 414,
"familj": "TF-21",
"variant": "TF-21/H-414",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 414 i källan."
},
{
"nr": 415,
"familj": "TF-21",
"variant": "TF-21/H-415",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 415 i källan."
},
{
"nr": 416,
"familj": "TF-21",
"variant": "TF-21/H-416",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 416 i källan."
},
{
"nr": 417,
"familj": "TF-21",
"variant": "TF-21/H-417",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 417 i källan."
},
{
"nr": 418,
"familj": "TF-21",
"variant": "TF-21/H-418",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 418 i källan."
},
{
"nr": 419,
"familj": "TF-21",
"variant": "TF-21/H-419",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 419 i källan."
},
{
"nr": 420,
"familj": "TF-21",
"variant": "TF-21/H-420",
"status": "Beredning · ej körd",
"beviskrav": "Bevis enligt TF-21 för hinder 420 i källan."
},
{
"nr": 421,
"familj": "TF-22",
"variant": "TF-22 · Enbart ett startalternativ",
"status": "Test beskrivet · ej körd",
"beviskrav": "Beslutspaket med minst en mindre genomförbar etapp och jämförbara konsekvenser."
},
{
"nr": 422,
"familj": "TF-22",
"variant": "TF-22 · Undanträngda arbeten",
"status": "Test beskrivet · ej körd",
"beviskrav": "Omprioriteringslista visar vilket arbete som flyttas, när och med vilken risk."
},
{
"nr": 423,
"familj": "TF-22",
"variant": "TF-22 · Medelvärdet döljer utsatta hus",
"status": "Test beskrivet · ej körd",
"beviskrav": "Portföljvy lyfter H01A trots acceptabelt snitt; visa skick och kritisk funktion per hus."
},
{
"nr": 424,
"familj": "TF-22",
"variant": "TF-22 · Förberedelse förväxlas med byggstart",
"status": "Test beskrivet · ej körd",
"beviskrav": "Separata beslut för undersökning och beställning; ingen start frigörs av utredningsbeslutet."
},
{
"nr": 425,
"familj": "TF-22",
"variant": "TF-22 · Ägarens och bolagets bestånd skiljer sig",
"status": "Test beskrivet · ej körd",
"beviskrav": "Objektavstämning visar omatchat hus, ansvarig och godkänd rättelse."
},
{
"nr": 426,
"familj": "TF-22",
"variant": "TF-22 · För sen ägarinformation",
"status": "Test beskrivet · ej körd",
"beviskrav": "Tidslinje visar ägardialog och beslut före sista dag för kvarvarande alternativ."
},
{
"nr": 427,
"familj": "TF-22",
"variant": "TF-22 · Beställningen tappar beslutets funktion",
"status": "Test beskrivet · ej körd",
"beviskrav": "Spår från mål om färre läckor till kontraktskrav och godkänt funktionsprov."
},
{
"nr": 428,
"familj": "TF-22",
"variant": "TF-22 · Revision stängs på ny rutin",
"status": "Test beskrivet · ej körd",
"beviskrav": "Ett genomfört underhållsärende enligt rutinen krävs före stängning."
},
{
"nr": 429,
"familj": "TF-22",
"variant": "TF-22 · Konkurrerande beställaruppdrag",
"status": "Test beskrivet · ej körd",
"beviskrav": "Resursplan visar dubbelbokning och dokumenterat prioriteringsbesked."
},
{
"nr": 430,
"familj": "TF-22",
"variant": "TF-22 · Kalkylfrågor filtreras",
"status": "Test beskrivet · ej körd",
"beviskrav": "Frågelogg med svar från upprättaren och ändringar i ny kalkylrevision."
},
{
"nr": 431,
"familj": "TF-22",
"variant": "TF-22 · Ingen oberoende kapacitetsprövning",
"status": "Test beskrivet · ej körd",
"beviskrav": "Granskad beläggningsplan visar tre hus mot två tillåtna och spärrad start."
},
{
"nr": 432,
"familj": "TF-22",
"variant": "TF-22 · Effektmål ändras vid chefsbyte",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa ursprunglig målversion och nytt formellt beslut före ändrad bedömning."
},
{
"nr": 433,
"familj": "TF-22",
"variant": "TF-22 · Tyst acceptans av större omfattning",
"status": "Test beskrivet · ej körd",
"beviskrav": "Ändringslogg blockerar väsentlig omfattningsändring trots oförändrad ram."
},
{
"nr": 434,
"familj": "TF-22",
"variant": "TF-22 · Ingen styrelseövning på husärende",
"status": "Test beskrivet · ej körd",
"beviskrav": "Protokoll från fiktiv prövning med alternativ, mandat och beslut."
},
{
"nr": 435,
"familj": "TF-22",
"variant": "TF-22 · Delegerat beslut kvitteras inte",
"status": "Test beskrivet · ej körd",
"beviskrav": "Namngiven mottagare kvitterar beslutet och kopplar det till beställningskön."
},
{
"nr": 436,
"familj": "TF-22",
"variant": "TF-22 · Portföljmål saknar lägstanivå för kritisk funktion",
"status": "Test beskrivet · ej körd",
"beviskrav": "Ett godkänt snitt får inte stänga en öppen kritisk avvikelse i ett hus."
},
{
"nr": 437,
"familj": "TF-22",
"variant": "TF-22 · Prognos redovisas som löfte",
"status": "Test beskrivet · ej körd",
"beviskrav": "Ägarrapport märker datum som prognos; bindande datum har beslutsreferens."
},
{
"nr": 438,
"familj": "TF-22",
"variant": "TF-22 · Ägardialog missar uppskov",
"status": "Test beskrivet · ej körd",
"beviskrav": "Uppskovslista med risk, ändrad kostnad och datum för omprövning."
},
{
"nr": 439,
"familj": "TF-22",
"variant": "TF-22 · Prioritering går inte att upprepa",
"status": "Test beskrivet · ej körd",
"beviskrav": "Två granskare tillämpar samma kriterier på samma fall; skillnad förklaras."
},
{
"nr": 440,
"familj": "TF-22",
"variant": "TF-22 · Styrelsesignal utan beslut",
"status": "Test beskrivet · ej körd",
"beviskrav": "Styrelseprotokoll kopplar brist till beslutat nästa steg, ägare och tidsfrist."
},
{
"nr": 441,
"familj": "TF-23",
"variant": "TF-23 · Referensobjektet är inte jämförbart",
"status": "Test beskrivet · ej körd",
"beviskrav": "Referensmatris skiljer tomt från bebott hus; inget likvärdigt bevis utan prövning."
},
{
"nr": 442,
"familj": "TF-23",
"variant": "TF-23 · Endast lyckade referensobjekt visas",
"status": "Test beskrivet · ej körd",
"beviskrav": "Redovisa urval, antal projekt och utfall även när besparing uteblev."
},
{
"nr": 443,
"familj": "TF-23",
"variant": "TF-23 · Demo med handplockade data",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa faktiskt resultat med tomma och motstridiga fält samt korrekt flaggning."
},
{
"nr": 444,
"familj": "TF-23",
"variant": "TF-23 · Offererad personal saknas",
"status": "Test beskrivet · ej körd",
"beviskrav": "Jämför offererad och faktisk bemanning; start avvaktar godkänd ersättare."
},
{
"nr": 445,
"familj": "TF-23",
"variant": "TF-23 · Underentreprenören antar fler avbrott",
"status": "Test beskrivet · ej körd",
"beviskrav": "Undertecknad avbrottsplan förenar eller markerar skillnaden före beställning."
},
{
"nr": 446,
"familj": "TF-23",
"variant": "TF-23 · Löfte försvinner i projekteringen",
"status": "Test beskrivet · ej körd",
"beviskrav": "Kravspår från ursprungligt löfte till versionsstyrd bygghandling och prov."
},
{
"nr": 447,
"familj": "TF-23",
"variant": "TF-23 · Rabatt kräver orealistisk volym",
"status": "Test beskrivet · ej körd",
"beviskrav": "Kalkyl för första huset utan obunden portföljrabatt; separat volymvillkor."
},
{
"nr": 448,
"familj": "TF-23",
"variant": "TF-23 · Förfall före funktionsprov",
"status": "Test beskrivet · ej körd",
"beviskrav": "Avtal och betalplan visar förfall, prov och godkänd hantering av konflikten."
},
{
"nr": 449,
"familj": "TF-23",
"variant": "TF-23 · Garanti med öppna efterhandsjusteringar",
"status": "Test beskrivet · ej körd",
"beviskrav": "Fryst baslinje och avtalad normalisering; oavtalad ändring flaggas."
},
{
"nr": 450,
"familj": "TF-23",
"variant": "TF-23 · Rekommendation går inte att återskapa",
"status": "Test beskrivet · ej körd",
"beviskrav": "Oberoende kontroll räknar om slutsumman från original och mellanled."
},
{
"nr": 451,
"familj": "TF-23",
"variant": "TF-23 · Olika leveranspunkter",
"status": "Test beskrivet · ej körd",
"beviskrav": "Jämförelse på samma leveransgräns med synliggjord kostnad fram till funktion."
},
{
"nr": 452,
"familj": "TF-23",
"variant": "TF-23 · Återanvänd mall avser annat hus",
"status": "Test beskrivet · ej körd",
"beviskrav": "Granskningslogg fångar fel objekt och krav före publicering."
},
{
"nr": 453,
"familj": "TF-23",
"variant": "TF-23 · Garantiservice saknas i budget",
"status": "Test beskrivet · ej körd",
"beviskrav": "Garantivillkor matchas mot beslutad servicebudget och serviceplan."
},
{
"nr": 454,
"familj": "TF-23",
"variant": "TF-23 · Prov på annan konfiguration",
"status": "Test beskrivet · ej körd",
"beviskrav": "Artikel- och versionslista för provobjekt matchas mot beställningen."
},
{
"nr": 455,
"familj": "TF-23",
"variant": "TF-23 · Okontrollerad leverantörsmätning",
"status": "Test beskrivet · ej körd",
"beviskrav": "Beställaren granskar mätgräns, mätarunderlag och rådata före acceptans."
},
{
"nr": 456,
"familj": "TF-23",
"variant": "TF-23 · Pilot utan fungerande utträde",
"status": "Test beskrivet · ej körd",
"beviskrav": "Avtalsutdrag visar avgränsad pilot och separat beslut om uppskalning."
},
{
"nr": 457,
"familj": "TF-23",
"variant": "TF-23 · Mått valt i efterhand",
"status": "Test beskrivet · ej körd",
"beviskrav": "Beslutslogg bevarar fördefinierat mått; alternativt utfall särredovisas."
},
{
"nr": 458,
"familj": "TF-23",
"variant": "TF-23 · Partisk finansiering av rekommendation",
"status": "Test beskrivet · ej körd",
"beviskrav": "Intressedeklaration och oberoende alternativbedömning före rekommendation."
},
{
"nr": 459,
"familj": "TF-23",
"variant": "TF-23 · Tidigare fel har annan orsak",
"status": "Test beskrivet · ej körd",
"beviskrav": "Jämförelse skiljer montagefel från teknikfel och visar nytt kontrollprov."
},
{
"nr": 460,
"familj": "TF-23",
"variant": "TF-23 · Försäljningsvolym ersätter provbevis",
"status": "Test beskrivet · ej körd",
"beviskrav": "Utvärderingen skiljer marknadsreferens från verifierad funktion."
},
{
"nr": 461,
"familj": "TF-24",
"variant": "TF-24 · Spärrad projektkod",
"status": "Test beskrivet · ej körd",
"beviskrav": "Godkänd budget öppnar inte ordern; logg visar spärr och godkänt omtest efter rättning."
},
{
"nr": 462,
"familj": "TF-24",
"variant": "TF-24 · Olika prisdatum",
"status": "Test beskrivet · ej körd",
"beviskrav": "Räkna om till samma prisår och visa eventuell ändrad rangordning."
},
{
"nr": 463,
"familj": "TF-24",
"variant": "TF-24 · Gemensam kostnad på första huset",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa fördelningsnyckel och avstämning mot odelad totalsumma."
},
{
"nr": 464,
"familj": "TF-24",
"variant": "TF-24 · Obekräftad försäljning av restmaterial",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa kalkyl utan intäkten tills mottagare och volym bekräftats."
},
{
"nr": 465,
"familj": "TF-24",
"variant": "TF-24 · Dubbel reserv",
"status": "Test beskrivet · ej körd",
"beviskrav": "Samma risk-ID får bara ingå en gång i budgetavstämningen."
},
{
"nr": 466,
"familj": "TF-24",
"variant": "TF-24 · Slut på projekteringsmedel",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa kvarvarande granskningar och separat beslut om täckning innan nästa grind."
},
{
"nr": 467,
"familj": "TF-24",
"variant": "TF-24 · Ändrad momsbedömning",
"status": "Test beskrivet · ej körd",
"beviskrav": "Stäm av samma avropsomfattning, nettobelopp, momsbehandling och betalning."
},
{
"nr": 468,
"familj": "TF-24",
"variant": "TF-24 · Byggtidsränta mellan modeller",
"status": "Test beskrivet · ej körd",
"beviskrav": "Betalprognosen visar ränta från faktisk dragning och avstämning mot kalkylgräns."
},
{
"nr": 469,
"familj": "TF-24",
"variant": "TF-24 · Parallellt avtal kvarstår",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa uppsägningsfrist, ansvarig och att avgiftsbesparing börjar först när avgiften upphör."
},
{
"nr": 470,
"familj": "TF-24",
"variant": "TF-24 · Olika uthyrningsantaganden",
"status": "Test beskrivet · ej körd",
"beviskrav": "Samma versionsstyrda vakans- och hyresantaganden i båda jämförelserna."
},
{
"nr": 471,
"familj": "TF-24",
"variant": "TF-24 · Sena fakturor döljer kostnad",
"status": "Test beskrivet · ej körd",
"beviskrav": "Utförd leverans kostnadsförs eller aktiveras i rätt period och ingår i slutprognosen."
},
{
"nr": 472,
"familj": "TF-24",
"variant": "TF-24 · Återställning efter provöppning saknar pengar",
"status": "Test beskrivet · ej körd",
"beviskrav": "Före öppning visas täckning och ansvar för återställning även vid paus."
},
{
"nr": 473,
"familj": "TF-24",
"variant": "TF-24 · Samma finansieringsförmån två gånger",
"status": "Test beskrivet · ej körd",
"beviskrav": "Samlad kreditavstämning upptäcker dubbelt utnyttjat låneutrymme."
},
{
"nr": 474,
"familj": "TF-24",
"variant": "TF-24 · Internhyra behandlas som undvikbar",
"status": "Test beskrivet · ej körd",
"beviskrav": "Brygga visar undvikbar kostnad och kostnad som kvarstår i kommunen."
},
{
"nr": 475,
"familj": "TF-24",
"variant": "TF-24 · Omstart blandas med historisk kostnad",
"status": "Test beskrivet · ej körd",
"beviskrav": "Beslutsunderlaget särredovisar redan nedlagda och påverkbara framtida belopp."
},
{
"nr": 476,
"familj": "TF-24",
"variant": "TF-24 · Intern tid värderas olika",
"status": "Test beskrivet · ej körd",
"beviskrav": "Samma värderingsprincip och synliga timmar i båda alternativen."
},
{
"nr": 477,
"familj": "TF-24",
"variant": "TF-24 · Ny rapportperiod bryter jämförelse",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa omräknad jämförbar serie eller tydligt trendbrott."
},
{
"nr": 478,
"familj": "TF-24",
"variant": "TF-24 · Finansiering gäller fel juridisk omfattning",
"status": "Test beskrivet · ej körd",
"beviskrav": "Matcha kreditbeskedets parter och paket mot entreprenaden före beslut."
},
{
"nr": 479,
"familj": "TF-24",
"variant": "TF-24 · Kreditlöfte löper ut före slutbetalning",
"status": "Test beskrivet · ej körd",
"beviskrav": "Betalplan mot sista giltighetsdag; G3 hålls stängd tills täckning styrkts."
},
{
"nr": 480,
"familj": "TF-24",
"variant": "TF-24 · Undvikna kostnader saknar budgetägare",
"status": "Test beskrivet · ej körd",
"beviskrav": "Budgetägare kvitterar kostnadsslag, uppföljningsperiod och hur utfallet kan användas."
},
{
"nr": 481,
"familj": "TF-25",
"variant": "TF-25 · Brukaren får inget tillträdesbesked",
"status": "Test beskrivet · ej körd",
"beviskrav": "Kvittens från den som faktiskt behöver öppna eller flytta utrustning."
},
{
"nr": 482,
"familj": "TF-25",
"variant": "TF-25 · Olika rum i besked och arbetsorder",
"status": "Test beskrivet · ej körd",
"beviskrav": "Rums-ID matchar godkänt tillträde; ej godkänd yta tas ur arbetsordern."
},
{
"nr": 483,
"familj": "TF-25",
"variant": "TF-25 · Vakans redan lovad",
"status": "Test beskrivet · ej körd",
"beviskrav": "Kontraktsdatum matchas mot arbetsperiod; dubbelbokad bostad räknas bort."
},
{
"nr": 484,
"familj": "TF-25",
"variant": "TF-25 · Reservlokal får samma avbrott",
"status": "Test beskrivet · ej körd",
"beviskrav": "Driftskarta och prov visar oberoende försörjning eller att alternativ krävs."
},
{
"nr": 485,
"familj": "TF-25",
"variant": "TF-25 · Motstridiga aviseringar",
"status": "Test beskrivet · ej körd",
"beviskrav": "Samordnad utskickslogg visar ett giltigt besked och återkallad äldre version."
},
{
"nr": 486,
"familj": "TF-25",
"variant": "TF-25 · Återlämnad lokal ej brukbar",
"status": "Test beskrivet · ej körd",
"beviskrav": "Signerad kontroll av städning, funktion och verksamhetens återstart."
},
{
"nr": 487,
"familj": "TF-25",
"variant": "TF-25 · Flyttansvar saknas",
"status": "Test beskrivet · ej körd",
"beviskrav": "Namngiven ansvarig och kvittens för utrustning utanför entreprenaden."
},
{
"nr": 488,
"familj": "TF-25",
"variant": "TF-25 · Driftfönster utan reservtid",
"status": "Test beskrivet · ej körd",
"beviskrav": "Tidplan visar reservtid, återprov och beslutad reservlösning."
},
{
"nr": 489,
"familj": "TF-25",
"variant": "TF-25 · Buller vid kritisk tid",
"status": "Test beskrivet · ej körd",
"beviskrav": "Arbetsberedningen matchar både nivåkrav och godkända störningsfönster."
},
{
"nr": 490,
"familj": "TF-25",
"variant": "TF-25 · Omledning blockerar nästa leverans",
"status": "Test beskrivet · ej körd",
"beviskrav": "Samordnad logistikplan visar fungerande alternativ passage före start."
},
{
"nr": 491,
"familj": "TF-25",
"variant": "TF-25 · Två återlämningsbesiktningar",
"status": "Test beskrivet · ej körd",
"beviskrav": "Båda avtalens protokoll och villkor är dokumenterade före stängning."
},
{
"nr": 492,
"familj": "TF-25",
"variant": "TF-25 · För enkel provlägenhet",
"status": "Test beskrivet · ej körd",
"beviskrav": "Jämför ett svårt typobjekt och justera tider efter uppmätt skillnad."
},
{
"nr": 493,
"familj": "TF-25",
"variant": "TF-25 · Hyra känd men störningar okända",
"status": "Test beskrivet · ej körd",
"beviskrav": "Samordnat besked om hyra, tillträde och avbrott med dokumenterad återkoppling."
},
{
"nr": 494,
"familj": "TF-25",
"variant": "TF-25 · Samråd missar absoluta driftsgränser",
"status": "Test beskrivet · ej körd",
"beviskrav": "Verifierad kravlista skiljer driftvillkor från önskemål och styr tidplanen."
},
{
"nr": 495,
"familj": "TF-25",
"variant": "TF-25 · Gammal lägenhetslista",
"status": "Test beskrivet · ej körd",
"beviskrav": "Arbetslaget får giltig revision; omtest visar att tidigare lista inte styr besök."
},
{
"nr": 496,
"familj": "TF-25",
"variant": "TF-25 · Samma ersättningsutrymme bokas två gånger",
"status": "Test beskrivet · ej körd",
"beviskrav": "Kapacitetsplan visar kollisionsfri bokning av dusch, tvätt eller förvaring."
},
{
"nr": 497,
"familj": "TF-25",
"variant": "TF-25 · Ändring utan nytt brukarbesked",
"status": "Test beskrivet · ej körd",
"beviskrav": "Ändringen kopplas till uppdaterad konsekvens och ny kvittens före utförande."
},
{
"nr": 498,
"familj": "TF-25",
"variant": "TF-25 · Provisoriska arbetssätt kvarstår",
"status": "Test beskrivet · ej körd",
"beviskrav": "Verksamheten kvitterar återställda arbetsrutiner och verifierad användning."
},
{
"nr": 499,
"familj": "TF-25",
"variant": "TF-25 · Lokalbyte utan fungerande IT",
"status": "Test beskrivet · ej körd",
"beviskrav": "Rollbaserat funktionsprov av åtkomst och nät i reservlokalen före flytt."
},
{
"nr": 500,
"familj": "TF-25",
"variant": "TF-25 · Avbrott utan nytt tillträdesbesked",
"status": "Test beskrivet · ej körd",
"beviskrav": "Återkalla gamla tider; verifiera nytt besked och kvittens före återstart."
},
{
"nr": 501,
"familj": "TF-26",
"variant": "TF-26 · Import fyller lucka med noll",
"status": "Test beskrivet · ej körd",
"beviskrav": "T03: saknad observation förblir saknad; ingen friskklassning utan bevis."
},
{
"nr": 502,
"familj": "TF-26",
"variant": "TF-26 · Schablon ser ut som mätvärde",
"status": "Test beskrivet · ej körd",
"beviskrav": "Export visar olika källstatus; schablon kan inte attesteras som mätning."
},
{
"nr": 503,
"familj": "TF-26",
"variant": "TF-26 · Ändrad mätgräns ger skenbar besparing",
"status": "Test beskrivet · ej körd",
"beviskrav": "MVER-S2: jämför samma hus och Atemp, annars blockeras effektattest."
},
{
"nr": 504,
"familj": "TF-26",
"variant": "TF-26 · Samtidiga ingrepp dubbelräknar effekt",
"status": "Test beskrivet · ej körd",
"beviskrav": "Gemensam mätpunkt visar en total besparing; tilldelning summerar högst till totalen."
},
{
"nr": 505,
"familj": "TF-26",
"variant": "TF-26 · Första driftveckan blir helårsutfall",
"status": "Test beskrivet · ej körd",
"beviskrav": "Veckan märks preliminär; helår bedöms först med godkänt periodunderlag."
},
{
"nr": 506,
"familj": "TF-26",
"variant": "TF-26 · Medelvärdet döljer funktionsbortfall",
"status": "Test beskrivet · ej körd",
"beviskrav": "Redovisa avbrott per tidsfönster och öppna avvikelse trots godkänt snitt."
},
{
"nr": 507,
"familj": "TF-26",
"variant": "TF-26 · Exceptionell driftperiod",
"status": "Test beskrivet · ej körd",
"beviskrav": "Dokumentera avvikande drift och spärra jämförelsen tills metod och urval godkänts."
},
{
"nr": 508,
"familj": "TF-26",
"variant": "TF-26 · Fel i provutrustning",
"status": "Test beskrivet · ej körd",
"beviskrav": "Uteblivet obligatoriskt prov håller berörd del stängd tills godkänt omprov."
},
{
"nr": 509,
"familj": "TF-26",
"variant": "TF-26 · Prov i serviceläge",
"status": "Test beskrivet · ej körd",
"beviskrav": "Logga läge och upprepa provet i ordinarie drift före godkännande."
},
{
"nr": 510,
"familj": "TF-26",
"variant": "TF-26 · Samband syns först i flera system",
"status": "Test beskrivet · ej körd",
"beviskrav": "Gemensam tidslinje per objekt kopplar relaterade händelser och visar original."
},
{
"nr": 511,
"familj": "TF-26",
"variant": "TF-26 · Återfall registreras som nytt fel",
"status": "Test beskrivet · ej körd",
"beviskrav": "Nytt ärende länkas till tidigare fel; återfall syns i historiken."
},
{
"nr": 512,
"familj": "TF-26",
"variant": "TF-26 · Felbilder försvinner före garanti",
"status": "Test beskrivet · ej körd",
"beviskrav": "Återskapa relevant felbevis enligt beslutad bevarandeplan vid garantikontroll."
},
{
"nr": 513,
"familj": "TF-26",
"variant": "TF-26 · Garanti och drift stänger olika",
"status": "Test beskrivet · ej körd",
"beviskrav": "Gemensamt kriterium och driftens verifiering krävs före slutstängning."
},
{
"nr": 514,
"familj": "TF-26",
"variant": "TF-26 · Utbytt komponent ligger kvar i kontrollschema",
"status": "Test beskrivet · ej körd",
"beviskrav": "Visa historisk utfasning och aktiv nästa kontroll på ny komponent."
},
{
"nr": 515,
"familj": "TF-26",
"variant": "TF-26 · Slutinstruktion går inte att hitta på plats",
"status": "Test beskrivet · ej körd",
"beviskrav": "Drift hittar gällande instruktion via komponent-ID i användarprov."
},
{
"nr": 516,
"familj": "TF-26",
"variant": "TF-26 · Överlämnad behörighet fungerar inte",
"status": "Test beskrivet · ej körd",
"beviskrav": "Driftrollen visar tillåten ändring och återställning enligt godkänt uppdrag; granskaren kvitterar."
},
{
"nr": 517,
"familj": "TF-26",
"variant": "TF-26 · AI tappar avgörande reservation",
"status": "Test beskrivet · ej körd",
"beviskrav": "Original och utkast jämförs; preliminärt besked förblir preliminärt och granskas före publicering."
},
{
"nr": 518,
"familj": "TF-26",
"variant": "TF-26 · Ny rapportmall bryter trendmått",
"status": "Test beskrivet · ej körd",
"beviskrav": "Definitioner jämförs; visa omräknad historik eller markerat trendbrott."
},
{
"nr": 519,
"familj": "TF-26",
"variant": "TF-26 · Lärdom når inte nästa kravspecifikation",
"status": "Test beskrivet · ej körd",
"beviskrav": "Länka verifierat pilotbevis till reviderat krav och visa att det prövas i nästa underlag."
},
{
"nr": 520,
"familj": "TF-26",
"variant": "TF-26 · Bättre energi men sämre funktion",
"status": "Test beskrivet · ej körd",
"beviskrav": "FJV60: mata in 60 kWh/m² fjärrvärme och underkänt inneklimat; G5 får inte godkännas."
}
];
export const HINDERGRUPPER_BHK: readonly Kommunhindergrupp[] = [
 {
  "fran": 1,
  "till": 20,
  "namn": "Beslutspsykologi",
  "moduler": [
   "M01",
   "M13"
  ],
  "prov": "T11",
  "ansvar": "Beställare: jämför uppskov och start, protokollför invändning och boka omprövning."
 },
 {
  "fran": 21,
  "till": 40,
  "namn": "Ägarstyrning och mandat",
  "moduler": [
   "M01",
   "M03"
  ],
  "prov": "T04, T11",
  "ansvar": "Kommunledning eller styrelse: kontrollera delegationsgräns, beslutsägare och kvittens."
 },
 {
  "fran": 41,
  "till": 60,
  "namn": "Finansiering och budget",
  "moduler": [
   "M10",
   "M11"
  ],
  "prov": "T06, T13",
  "ansvar": "Finansansvarig: visa likviditet per betalningsdag och giltigt finansieringsbesked."
 },
 {
  "fran": 61,
  "till": 80,
  "namn": "Lönsamhetskalkyl",
  "moduler": [
   "M10",
   "M16"
  ],
  "prov": "T11",
  "ansvar": "Ekonomichef: kontrollera prisbas, ränta, väntakostnad och känslighet."
 },
 {
  "fran": 81,
  "till": 100,
  "namn": "Delade incitament",
  "moduler": [
   "M11",
   "M14",
   "M15"
  ],
  "prov": "BOL-01",
  "ansvar": "Avtalsägare: skilj ägarens och hyresgästens betalningar; dokumentera vem som kan ta hem nyttan."
 },
 {
  "fran": 101,
  "till": 120,
  "namn": "Tillstånd och hyresrätt",
  "moduler": [
   "M04",
   "M15"
  ],
  "prov": "TIL-01",
  "ansvar": "Behörig funktion: skilj tillstånd, rättsligt besked och tekniskt godkännande."
 },
 {
  "fran": 121,
  "till": 140,
  "namn": "Data och besiktning",
  "moduler": [
   "M04",
   "M14",
   "M16"
  ],
  "prov": "T02, T07, T18",
  "ansvar": "Dataägare: godkänn källa, revision, enhet, mätgräns och hantering av luckor."
 },
 {
  "fran": 141,
  "till": 160,
  "namn": "Kompetens och inköp",
  "moduler": [
   "M12",
   "M18",
   "M30"
  ],
  "prov": "T12",
  "ansvar": "Inköpsansvarig: jämför anbud på samma krav, resurser och prov."
 },
 {
  "fran": 161,
  "till": 180,
  "namn": "Byggnadsteknik",
  "moduler": [
   "M14",
   "M16",
   "M32"
  ],
  "prov": "T08, T16",
  "ansvar": "Teknikansvarig: kontrollera följdfunktioner genom prov i normalläge."
 },
 {
  "fran": 181,
  "till": 200,
  "namn": "Hyresgäster och verksamhet",
  "moduler": [
   "M07",
   "M13",
   "M14"
  ],
  "prov": "T03, T14",
  "ansvar": "Lokalansvarig: kvittera kapacitet, tillträde, reservläge och återöppning."
 },
 {
  "fran": 201,
  "till": 220,
  "namn": "Portföljstyrning",
  "moduler": [
   "M01",
   "M05",
   "M13"
  ],
  "prov": "T10, T11",
  "ansvar": "Portföljägare: redovisa undanträngning och villkor för omprioritering."
 },
 {
  "fran": 221,
  "till": 240,
  "namn": "Samråd och förhandling",
  "moduler": [
   "M14",
   "M15"
  ],
  "prov": "BOL-01",
  "ansvar": "Förvaltare: skilj nödvändigt underhåll från tillval och dokumentera invändningar och förhandlingsstatus."
 },
 {
  "fran": 241,
  "till": 260,
  "namn": "Inkrementell budgetering",
  "moduler": [
   "M11",
   "M14"
  ],
  "prov": "T10",
  "ansvar": "Ekonomichef: visa vilka objekt och risker som faller utanför ramen."
 },
 {
  "fran": 261,
  "till": 280,
  "namn": "Kompetensluckor",
  "moduler": [
   "M18",
   "M30",
   "M32"
  ],
  "prov": "T12, T16",
  "ansvar": "Beställare: beställ avgränsad specialistkontroll och godkänn utlåtandet."
 },
 {
  "fran": 281,
  "till": 300,
  "namn": "Begreppsförståelse",
  "moduler": [
   "M10",
   "M11",
   "M18"
  ],
  "prov": "T06, T11",
  "ansvar": "Ekonomichef: visa varför nuvärde, årsresultat och likviditet kan ge olika besked."
 },
 {
  "fran": 301,
  "till": 320,
  "namn": "Beslutsregler",
  "moduler": [
   "M01",
   "M03",
   "M15"
  ],
  "prov": "T04, T08, T11",
  "ansvar": "Beslutsägare: styrk vilka mandat, underlag och stoppvillkor som gäller."
 },
 {
  "fran": 321,
  "till": 340,
  "namn": "Redovisning och kalkyl",
  "moduler": [
   "M10",
   "M11"
  ],
  "prov": "T05, T10",
  "ansvar": "Controller: stäm av drift, investering och komponenter; redovisa kontantflödet separat."
 },
 {
  "fran": 341,
  "till": 360,
  "namn": "Avtal och leveransvillkor",
  "moduler": [
   "M11",
   "M12",
   "M15"
  ],
  "prov": "T05, T12, T13",
  "ansvar": "Avtalsägare: spåra version, leveranspunkt, betalningsmilstolpe och provkrav."
 },
 {
  "fran": 361,
  "till": 380,
  "namn": "Tidplan och produktion",
  "moduler": [
   "M13",
   "M14"
  ],
  "prov": "T03, T14",
  "ansvar": "Projektledare: verifiera beroenden, reservfönster och samordnad etappkalender."
 },
 {
  "fran": 381,
  "till": 400,
  "namn": "Risk, försäkring och intern kontroll",
  "moduler": [
   "M03",
   "M04",
   "M15"
  ],
  "prov": "T04, T17",
  "ansvar": "Riskägare: dokumentera kvarstående risk, granskningsbevis och eventuellt försäkringsbesked."
 },
 {
  "fran": 401,
  "till": 420,
  "namn": "Digital drift och verifiering av nyttan",
  "moduler": [
   "M14",
   "M16",
   "M26"
  ],
  "prov": "T15–T19",
  "ansvar": "Driftchef: godkänn funktion, behörighet, återläsning och jämförbar effekt."
 },
 {
  "fran": 421,
  "till": 440,
  "namn": "Styrelsens, ägarens och ledningens beslutsarbete",
  "moduler": [
   "M01",
   "M03",
   "M13"
  ],
  "prov": "T11",
  "ansvar": "Ordförande: dokumentera tre alternativ, faktiskt mandat och verkställighetskvittens."
 },
 {
  "fran": 441,
  "till": 460,
  "namn": "Leverantörens bevis och beställarens kontroll",
  "moduler": [
   "M12",
   "M15",
   "M32"
  ],
  "prov": "T12",
  "ansvar": "Beställare: pröva representativitet, konfiguration och oberoende prov."
 },
 {
  "fran": 461,
  "till": 480,
  "namn": "Från godkänd kalkyl till pengar och inköp",
  "moduler": [
   "M10",
   "M11",
   "M12"
  ],
  "prov": "T06, T13",
  "ansvar": "Finansansvarig: stäm av giltighetstid, avtalspart och betalningsplan."
 },
 {
  "fran": 481,
  "till": 500,
  "namn": "Hyresgäster, tillträde och etapper i brukade hus",
  "moduler": [
   "M07",
   "M13",
   "M14"
  ],
  "prov": "T03, T14",
  "ansvar": "Verksamhetschef: testa reservlösningens oberoende och kvittera återöppning."
 },
 {
  "fran": 501,
  "till": 520,
  "namn": "Datakvalitet, provning och erfarenhetsåterföring",
  "moduler": [
   "M03",
   "M14",
   "M16",
   "M32"
  ],
  "prov": "T15–T19",
  "ansvar": "Driftchef: skilj noll från okänt; följ mätgräns, sidovillkor och lärdomar."
 }
];
