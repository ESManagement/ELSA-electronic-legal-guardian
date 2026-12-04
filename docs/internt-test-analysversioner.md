# Internt test: analysversioner, status och spårbarhet (VÖ-03 till VÖ-07)

**Status:** klar för granskning. Inte pilottestad, inte godkänd av verksamheten.

## Beslut som arbetet bygger på

Daniel Svensson godkände 2026-12-04 rekommendationen i frågelistan för Val & Överförmyndare:

- internt test med syntetiska uppgifter, utan extern AI, valdata eller återföring till verksamhetssystem;
- Daniel är tillfällig produktägare;
- VÖ-01 till VÖ-14 är preliminär kravbas, inte ett lanseringslöfte.

Ingen kommun eller leverantör har kontaktats. All testdata är syntetisk (`src/exempeldata.ts`).

## Vad som är byggt

Koden ligger i `src/analysversion/`. Testerna finns i `test/analysversion.test.ts`.

| Krav | Vad som finns | Acceptanskriterium och test |
|---|---|---|
| VÖ-03 Ändringsspårning per uppgift | `andraUppgift`, `listaUppgifter` med stabil referens per uppgift, t.ex. `transaktioner/T7/belopp` | Varje ändring kräver motivering och loggas med version, före, efter, aktör och tid i den hashkedjade loggen. Originalvärde och källa ändras aldrig. Bara en människa kan verifiera; AI kan bara föreslå ett utläst värde. |
| VÖ-04 Analysversion och omräkning | `Analys.andraUppgifter`, `andraParametrar`, `jamfor` | Varje omräkning skapar en ny version med SHA-256 över indata och parametrar. Tidigare versioner är oförändrade. Jämförelsen visar ändrade kontroller, sammanställning, parametrar och uppgiftsändringar. |
| VÖ-05 Analysstatus | Utkast, under granskning, godkänd per version | Kontroller som inte kunde genomföras och kritiska avvikelser (kontobalans, ägande, intern överföring) blockerar alltid. Övriga avvikelser måste kvitteras med motivering. Godkännande kräver giltig delegation (G-02). En version under granskning kan inte ändras. Efter godkännande blir nästa ändring en ny utkastversion. |
| VÖ-06 Spårbarhet till underlag | `sparaResultat`, `sparaKorning` | Varje belägg i en körning knyts till en uppgift eller till förra årets verifierade balans. Kontobalansen visar alla transaktioner på kontot med originalvärde, värde, status och källa. |
| VÖ-07 Uppmätt, beräknat, prognos, bedömning | `typadeVarden`, `vardetypEtikett` | Varje värde har en typ. Ett uppmätt värde som inte är verifierat märks till exempel "Uppmätt, inte verifierat (olaslig)". Motorn producerar inga prognoser. |

## Förslag som behöver beslut

- **Fyra ögon vid godkännande** är påslaget som standard: den som skapat versionen eller skickat den till granskning får inte godkänna den. Det är ett förslag, inte ett beslut från verksamheten.
- **Vilka avvikelser som alltid blockerar** följer granskningens klassning av kritiska kontroller. Klassningen är inte juristgranskad.

## Inte gjort i detta steg

- Ingen vy i gränssnittet ännu. Motorn och testerna finns, och frontend-bygget går igenom.
- Ingen import (VÖ-02), inga exporter (VÖ-08 till VÖ-11) och ingen frågefunktion (VÖ-15).
- Regelkorten är inte uppdaterade mot lagändringarna 2026-07-01 (VÖ-01).
- Analyserna sparas bara i minnet. Lagring kräver beslut om driftmiljö (VÖ-12).
