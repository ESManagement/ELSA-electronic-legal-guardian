# ELSA:s demokunder

Två kompletta, helt syntetiska demokunder byggda från bilagorna *ELSA Demokund* (v1.1) och *ELSA Demokommun* (v2.0), 6 december 2026.

| Kund | ID | Innehåll |
|---|---|---|
| Björkhamnsbostäder Demo AB | DEM-BHB | Kommunägt bostadsbolag. 10 fastigheter, 20 hus, 1 200 lägenheter ner till rumsnivå, 1 768 kontrakt, 1 440 månadsrader energi/vatten, ägardirektiv ÄD-01–07, beslutsregister D-BHB-01–09, grindar G0–G6, WBS och Gantt, pilot H01A, fakturavarianter, LIKV-2028, M01–M32, T01–T19, hinder 1–520 i 26 testfamiljer. |
| Björkhamns kommun | DEM-BHK | Kommun med 32 000 invånare. 10 fastigheter, 20 byggnader, 40 våningar, 200 rum, 20 mätare, 60 komponenter, 480 mätposter, KF-2026-041 och BESL-001–005, skolpilot Björkskolan, TIL-01, PLAN-01, BOL-01, SOC-01, demomanus 45 min, M01–M32, T01–T20, hindergrupper 1–520. |

Bolaget har eget datarum (R-BOL). Dess objekt och belopp räknas aldrig in i kommunens kontrollsummor.

## Kod

- `src/demokunder/` – datamodell, generatorer (`bhb-bestand.ts`, `bhk.ts`), bilagornas tabeller (`bhb.ts`, `bhk.ts`), beräkningar (`berakning.ts`), kontroller som räknar fram facit (`kontroller.ts`), hinderregistret (`hinderdata.ts`, genererad ur bilagan) och importfiler (`export.ts`).
- `test/demokunder.test.ts` – varje facit i kontrollerna och negativa prov (lucka, felpris, dubblett, självattest, behörighet, omimport).
- `frontend/src/pages/Demokunder.tsx` – vyn `/demokunder` under ELSA START.
- `npm run demokunder:export -- <katalog>` – skriver en CSV per register och kund.

## Statusnivåer

- **Beskrivet:** ägare, indata, kontroll och förväntat utfall finns i bilagan.
- **Facit kontrollerat i demodata:** ELSA:s egna beräkningar ger bilagans facit (enhetstest).
- **Testat i ELSA / verifierat i verksamheten:** kräver körbevis i en ELSA-miljö. Alla tester står på *Ej kört*.

## Kända avvikelser och tolkningar

- Kontrakts-ID för p-platser anges inte i bilagan; demot använder `PK-<hus>-P<nr>`.
- Komponent-ID följer `hus-ID + typkod + löpnummer`, t.ex. `H01A-TAK-01`; stammar `H01A-S1`.
- LIKV-2028 räknas med ingående projektkassa 10 mnkr (= golvet), vilket ger tabellens utgående saldon.
