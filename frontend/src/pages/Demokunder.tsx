// ELSA:s två demokunder: Björkhamnsbostäder Demo AB (DEM-BHB) och Björkhamns kommun (DEM-BHK).
// All data är syntetisk och genereras i webbläsaren ur samma regler som enhetstesterna prövar.
// "Facit kontrollerat i demodata" är inte körbevis från en ELSA-miljö: körjournalen står kvar på "Ej kört".
import { useMemo, useState } from "react";
import {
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
  kontrollsummor,
  korDemokontroller,
  type Demokund,
  type KundId,
  type Tabell,
} from "../../../src/index.js";
import { Flikar, Kort, Markning, Nyckeltal, Sida } from "../components/ui";

const sv = (v: number, d = 0) => v.toLocaleString("sv-SE", { minimumFractionDigits: d, maximumFractionDigits: d });

function TabellVy({ t }: { t: Tabell }) {
  return (
    <Kort titel={t.rubrik}>
      <div className="tabellram">
        <table>
          <thead>
            <tr>{t.kolumner.map((k) => <th key={k}>{k}</th>)}</tr>
          </thead>
          <tbody>
            {t.rader.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j}>{typeof c === "number" ? sv(c, Number.isInteger(c) ? 0 : 2) : c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.not && <p className="dampad">{t.not}</p>}
    </Kort>
  );
}

const FLIKAR = [
  { id: "oversikt", namn: "Översikt" },
  { id: "bestand", namn: "Bestånd" },
  { id: "pilot", namn: "Pilot H01A" },
  { id: "styrning", namn: "Styrning och beslut" },
  { id: "ekonomi", namn: "Ekonomi och energi" },
  { id: "moduler", namn: "Modulmatris M01–M32" },
  { id: "tester", namn: "Tester och facit" },
  { id: "hinder", namn: "Hinder 1–520" },
  { id: "filer", namn: "Importfiler" },
];

export default function Demokunder() {
  const [kundId, setKundId] = useState<KundId>("DEM-BHB");
  const [flik, setFlik] = useState("oversikt");
  const d = DEMOKUNDER[kundId];
  return (
    <Sida
      titel="Demokunder"
      ingress="Två kompletta, helt syntetiska demokunder för visning och test av ELSA-modulerna. Ingen verklig organisation, fastighet eller person. Inga kopplingar till bank, utskick eller e-signering."
      atgarder={
        <div className="knapprad" role="group" aria-label="Välj demokund">
          {(Object.values(DEMOKUNDER) as Demokund[]).map((k) => (
            <button key={k.id} className={k.id === kundId ? "primar" : ""} aria-pressed={k.id === kundId} onClick={() => setKundId(k.id)}>
              {k.kortnamn} ({k.id})
            </button>
          ))}
        </div>
      }
    >
      <Flikar flikar={FLIKAR} aktiv={flik} valj={setFlik} />
      {flik === "oversikt" && <Oversikt d={d} />}
      {flik === "bestand" && <Bestand d={d} />}
      {flik === "pilot" && <Pilot d={d} />}
      {flik === "styrning" && (
        <>
          <TabellVy t={d.styrning} />
          <TabellVy t={d.beslut} />
          <TabellVy t={d.grindar} />
          {d.program.map((t) => <TabellVy key={t.id} t={t} />)}
          <TabellVy t={d.risker} />
        </>
      )}
      {flik === "ekonomi" && <Ekonomi d={d} />}
      {flik === "moduler" && <Moduler d={d} />}
      {flik === "tester" && <Tester d={d} />}
      {flik === "hinder" && <HinderVy d={d} />}
      {flik === "filer" && <Filer d={d} />}
    </Sida>
  );
}

function Oversikt({ d }: { d: Demokund }) {
  return (
    <>
      <div className="nyckeltalsrad">
        {d.nyckeltal.map((n) => <Nyckeltal key={n.etikett} etikett={n.etikett} varde={n.varde} undertext={n.undertext} />)}
      </div>
      <Kort titel={d.namn} extra={<Markning varde="forslag" text={`Version ${d.version} · ${d.datum}`} />}>
        <p>{d.ingress}</p>
        <p><strong>Börja här:</strong> {d.borjaHar}</p>
        <dl className="faktalista">
          <dt>Kund-ID</dt><dd>{d.id}</dd>
          <dt>Typ</dt><dd>{d.typ}</dd>
          <dt>Ägare</dt><dd>{d.agare}</dd>
          <dt>Organisation</dt><dd>{d.organisation}</dd>
          {d.kontakt && (<><dt>Kontakt</dt><dd>{d.kontakt} (fiktiv, går inte att nå)</dd></>)}
          <dt>Period</dt><dd>Basår {d.period.basar} · genomförande {d.period.genomforande} · effektår {d.period.effektar}</dd>
          <dt>Källa</dt><dd>{d.kalla}</dd>
        </dl>
      </Kort>
      <Kort titel="Roller i demot">
        <ul>{d.roller.map((r) => <li key={r.id}><strong>{r.id}</strong> · {r.namn}. {r.beskrivning}</li>)}</ul>
        <p className="dampad">Registrering, granskning och attest utförs av skilda testidentiteter. Inget självgodkännande.</p>
      </Kort>
      <Kort titel="Datarum och källregister">
        <ul>{d.datarum.map((r) => <li key={r.id}><strong>{r.id}</strong> · {r.namn}: {r.innehall}</li>)}</ul>
        <ul>{d.kallregister.map((r) => <li key={r.id}><strong>{r.id}</strong>: {r.innehall}</li>)}</ul>
      </Kort>
      {d.demomanus && (
        <Kort titel="Presentatörens körning · 45 minuter">
          <ol>{d.demomanus.map((m) => <li key={m.tid}><strong>{m.tid} · {m.rubrik}.</strong> {m.text}</li>)}</ol>
        </Kort>
      )}
      <Kort titel="Körordning">
        <ol>{d.korordning.map((k) => <li key={k}>{k}</li>)}</ol>
      </Kort>
    </>
  );
}

function Bestand({ d }: { d: Demokund }) {
  const objekt = useMemo(() => (d.id === "DEM-BHB" ? bhbBestand() : bhkBestand()), [d.id]);
  const k = useMemo(() => kontrollsummor(objekt), [objekt]);
  const hus = objekt.filter((o) => o.objekttyp === "hus" || o.objekttyp === "byggnad");
  const [valt, setValt] = useState("H01A");
  const barn = objekt.filter((o) => o.parent_id === valt || o.parent_id?.startsWith(`${valt}-E`));
  const ordning: [string, string][] = [["fastighet", "fastigheter"], ["hus", "hus"], ["byggnad", "byggnader"], ["entre", "entréer"], ["vaning", "våningar"], ["lagenhet", "lägenheter"], ["rum", "rum"], ["lokal", "lokaler"], ["parkering", "p-platser"], ["stam", "stammar"], ["komponent", "komponenter"], ["matare", "mätare"]];
  return (
    <>
      <TabellVy t={d.fastigheter} />
      <Kort titel="Kontrollsummor ur det genererade registret" extra={<Markning varde={k.dubbletter.length || k.saknadForalder.length ? "overskriden" : "klar"} text={k.dubbletter.length || k.saknadForalder.length ? "Avvikelse" : "Stämmer"} />}>
        <div className="nyckeltalsrad">
          <Nyckeltal etikett="Atemp" varde={`${sv(k.atemp)} m²`} />
          {k.boa > 0 && <Nyckeltal etikett="BOA / LOA" varde={`${sv(k.boa)} / ${sv(k.loa)} m²`} />}
          <Nyckeltal etikett="Objekt totalt" varde={sv(objekt.length)} undertext="Unika objekt-ID inom kunden" />
        </div>
        <p>{ordning.filter(([t]) => k.antal[t]).map(([t, n]) => `${sv(k.antal[t]!)} ${n}`).join(" · ")}</p>
        {d.id === "DEM-BHB" && <p className="dampad">{sv(bhbKontrakt().length)} kontrakt (1 170 bostäder, 38 lokaler, 560 p-platser). Hushåll anges som HH-ID utan personuppgifter.</p>}
      </Kort>
      <Kort titel="Hus och byggnader">
        <div className="tabellram">
          <table>
            <thead><tr><th>Objekt-ID</th><th>Fastighet</th><th>Atemp, m²</th><th>Byggår / verksamhet</th><th>Egenskaper</th><th /></tr></thead>
            <tbody>
              {hus.map((h) => (
                <tr key={h.objekt_id}>
                  <td>{h.objekt_id}</td><td>{h.parent_id}</td><td>{sv(h.area_m2 ?? 0)}</td><td>{h.ar ?? h.verksamhet}</td>
                  <td>{h.attribut ? Object.entries(h.attribut).map(([a, b]) => `${a}: ${b}`).join(", ") : "–"}</td>
                  <td><button onClick={() => setValt(h.objekt_id)} aria-pressed={valt === h.objekt_id}>Visa</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kort>
      <Kort titel={`Objekt under ${valt} (${barn.length})`}>
        <div className="tabellram" style={{ maxHeight: 420, overflowY: "auto" }}>
          <table>
            <thead><tr><th>Objekt-ID</th><th>Typ</th><th>Förälder</th><th>Area</th><th>Status</th><th>Attribut</th></tr></thead>
            <tbody>
              {barn.map((o) => (
                <tr key={o.objekt_id}>
                  <td>{o.objekt_id}</td><td>{o.objekttyp}</td><td>{o.parent_id}</td><td>{o.area_m2 ? `${sv(o.area_m2)} m² ${o.areatyp}` : "–"}</td><td>{o.status}</td>
                  <td>{o.attribut ? Object.entries(o.attribut).map(([a, b]) => `${a}: ${b}`).join(", ") : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kort>
    </>
  );
}

function Pilot({ d }: { d: Demokund }) {
  return (
    <Kort titel={d.pilot.rubrik}>
      <p>{d.pilot.ingress}</p>
      <ol className="tidslinje">
        {d.pilot.handelser.map((h) => (
          <li key={h.id + h.datum}>
            <strong>{h.datum} · {h.id}</strong> <span className="dampad">({h.objekt}{h.fas ? ` · ${h.fas}` : ""})</span>
            <div>{h.text}</div>
          </li>
        ))}
      </ol>
      <p><strong>Facit:</strong> {d.pilot.facit}</p>
    </Kort>
  );
}

function Ekonomi({ d }: { d: Demokund }) {
  const mat = useMemo(() => (d.id === "DEM-BHB" ? bhbMatserier() : bhkMatserier()), [d.id]);
  const manad = (ar: number, m: number) =>
    mat.filter((r) => r.period === `${ar}-${String(m).padStart(2, "0")}` && r.medium !== "VATTEN").reduce((a, r) => a + (r.varde ?? 0), 0);
  const enhet = d.id === "DEM-BHB" ? "kWh" : "MWh";
  const serie = Array.from({ length: 12 }, (_, i) => ({ m: i + 1, a: manad(2026, i + 1), b: manad(2032, i + 1) }));
  const max = Math.max(...serie.map((s) => s.a));
  const namn = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
  return (
    <>
      {d.ekonomi.map((t) => <TabellVy key={t.id} t={t} />)}
      {d.energi.map((t) => <TabellVy key={t.id} t={t} />)}
      <Kort titel={`Köpt energi per månad, portfölj (${enhet}): basår 2026 och effektår 2032`}>
        <div className="staplar" role="img" aria-label="Köpt energi per månad 2026 och 2032">
          {serie.map((s) => (
            <div key={s.m}>
              <div className="stapelrad"><span className="stapeletikett">{namn[s.m - 1]} 2026</span><span className="stapel"><span style={{ width: `${(s.a / max) * 100}%` }} /></span><span className="stapelvarde">{sv(s.a)}</span></div>
              <div className="stapelrad"><span className="stapeletikett">{namn[s.m - 1]} 2032</span><span className="stapel"><span style={{ width: `${(s.b / max) * 100}%`, opacity: 0.6 }} /></span><span className="stapelvarde">{sv(s.b)}</span></div>
            </div>
          ))}
        </div>
        <p className="dampad">{sv(mat.length)} syntetiska mätrader (SIM_MÄTT). Värdena är demofacit, inte uppmätt utfall.</p>
      </Kort>
      <TabellVy t={d.scenarier} />
    </>
  );
}

function Moduler({ d }: { d: Demokund }) {
  const kontroller = useMemo(() => new Map(korDemokontroller(d.id).map((k) => [k.id, k])), [d.id]);
  return (
    <Kort titel="Modulmatris M01–M32">
      <div className="tabellram">
        <table>
          <thead><tr><th>Modul</th><th>Spår</th><th>Testindata</th><th>Förväntad kontroll</th><th>Facit i demodata</th></tr></thead>
          <tbody>
            {d.modulmatris.map((m) => {
              const k = m.kontroll ? kontroller.get(m.kontroll) : undefined;
              return (
                <tr key={m.modul}>
                  <td><strong>{m.modul}</strong> {m.namn}</td>
                  <td>{m.spar}{m.krav ? <div className="dampad">{m.krav}</div> : null}</td>
                  <td>{m.indata}</td>
                  <td>{m.facit}</td>
                  <td>{k ? <Markning varde={k.stammer ? "klar" : "overskriden"} text={k.stammer ? "Stämmer" : "Avviker"} /> : <span className="dampad">Beskrivet</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="dampad">Funktion, modulversion och importformat behöver bekräftas i ELSA-miljön. Sidofall körs i eget datarum och räknas aldrig in i portföljens nyckeltal.</p>
    </Kort>
  );
}

function Tester({ d }: { d: Demokund }) {
  const kontroller = useMemo(() => korDemokontroller(d.id), [d.id]);
  const karta = new Map(kontroller.map((k) => [k.id, k]));
  const ok = kontroller.filter((k) => k.stammer).length;
  const rad = (t: Demokund["tester"][number]) => {
    const k = t.kontroll ? karta.get(t.kontroll) : undefined;
    return (
      <tr key={t.id}>
        <td><strong>{t.id}</strong> {t.rubrik}</td><td>{t.indata}</td><td>{t.forvantat}</td>
        <td>{k ? <Markning varde={k.stammer ? "klar" : "overskriden"} text={k.stammer ? "Stämmer" : "Avviker"} /> : <span className="dampad">Beskrivet</span>}</td>
        <td><Markning varde="ej_paborjad" text="Ej kört" /></td>
      </tr>
    );
  };
  return (
    <>
      <div className="nyckeltalsrad">
        <Nyckeltal etikett="Facit kontrollerat i demodata" varde={`${ok} av ${kontroller.length}`} undertext="ELSA:s beräkningar ger bilagans facit" />
        <Nyckeltal etikett="Körda i ELSA-miljö" varde="0" undertext="Körbevis saknas: status Ej kört" />
      </div>
      <Kort titel="Tester och felvarianter">
        <div className="tabellram">
          <table>
            <thead><tr><th>Test</th><th>Indata eller ändring</th><th>Förväntat utfall</th><th>Facit i demodata</th><th>Körjournal</th></tr></thead>
            <tbody>{[...d.tester, ...d.felvarianter].map(rad)}</tbody>
          </table>
        </div>
      </Kort>
      <Kort titel="Alla kontroller: facit mot beräknat">
        <div className="tabellram">
          <table>
            <thead><tr><th>Kontroll</th><th>Facit i bilagan</th><th>Beräknat ur demodata</th><th /></tr></thead>
            <tbody>
              {kontroller.map((k) => (
                <tr key={k.id}><td><strong>{k.id}</strong> {k.rubrik}</td><td>{k.facit}</td><td>{k.beraknat}</td><td><Markning varde={k.stammer ? "klar" : "overskriden"} text={k.stammer ? "Stämmer" : "Avviker"} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kort>
      {d.fordjupning.map((t) => <TabellVy key={t.id} t={t} />)}
    </>
  );
}

function HinderVy({ d }: { d: Demokund }) {
  const [familj, setFamilj] = useState("TF-01");
  if (d.id === "DEM-BHK")
    return (
      <Kort titel="Spårbarhet mot hinder 1–520 (26 grupper ur ELSA 500 problem)">
        <div className="tabellram">
          <table>
            <thead><tr><th>Hindergrupp</th><th>Moduler</th><th>Prov</th><th>Ansvar och kontrollbevis</th></tr></thead>
            <tbody>{HINDERGRUPPER_BHK.map((g) => <tr key={g.fran}><td><strong>{g.fran}–{g.till}</strong> · {g.namn}</td><td>{g.moduler.join(", ")}</td><td>{g.prov}</td><td>{g.ansvar}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="dampad">Direkta kopplingar: 241 → T10; 421 → T11; 443 och 454 → T12; 479 → T13; 484 → T14; 501 och 517 → T18; 503 → T15; 520 → T16. Status för samtliga prov: ej kört.</p>
      </Kort>
    );
  const tf = TESTFAMILJER.find((f) => f.id === familj)!;
  const rader = HINDER_BHB.filter((h) => h.familj === familj);
  return (
    <>
      <Kort titel="Spårbarhetsregister för underhållshinder 1–520">
        <label className="falt">
          <span className="falt-etikett">Testfamilj</span>
          <select value={familj} onChange={(e) => setFamilj(e.target.value)}>
            {TESTFAMILJER.map((f) => <option key={f.id} value={f.id}>{f.id} · {f.fran}–{f.till} · {f.tema}</option>)}
          </select>
        </label>
        <p><strong>Underlag:</strong> {tf.underlag}. <strong>Beviskrav:</strong> {tf.beviskrav}</p>
        <p className="dampad">{HINDER_BHB.filter((h) => h.status.startsWith("Test beskrivet")).length} hinder har konkret facit och {HINDER_BHB.filter((h) => h.status.startsWith("Beredning")).length} är i beredning. Inget hinder är kört i ELSA.</p>
      </Kort>
      <Kort titel={`${tf.id}: hinder ${tf.fran}–${tf.till}`}>
        <div className="tabellram">
          <table>
            <thead><tr><th>Hinder</th><th>Testvariant</th><th>Status</th><th>Beviskrav och facit</th></tr></thead>
            <tbody>{rader.map((h) => <tr key={h.nr}><td>H-{String(h.nr).padStart(3, "0")}</td><td>{h.variant}</td><td>{h.status}</td><td>{h.beviskrav}</td></tr>)}</tbody>
          </table>
        </div>
      </Kort>
    </>
  );
}

function Filer({ d }: { d: Demokund }) {
  const filer = useMemo(() => demokundfiler(d.id), [d.id]);
  const ladda = (namn: string) => {
    const url = URL.createObjectURL(new Blob(["﻿" + filer[namn]], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${d.id}_${namn}`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <>
      <TabellVy t={d.importformat} />
      <Kort titel="Importfiler (UTF-8, semikolon, ISO-datum)">
        <p>Filerna följer importordningen: kund → objekt → kontrakt → mätvärden → ärenden → beslut → tester. Importera grundregister före transaktioner och förhandsgranska en rad per register.</p>
        <div className="tabellram">
          <table>
            <thead><tr><th>Fil</th><th>Rader</th><th /></tr></thead>
            <tbody>
              {Object.keys(filer).map((n) => (
                <tr key={n}><td>{d.id}_{n}</td><td>{sv(filer[n]!.trim().split("\n").length - 1)}</td><td><button onClick={() => ladda(n)}>Ladda ned</button></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kort>
    </>
  );
}
