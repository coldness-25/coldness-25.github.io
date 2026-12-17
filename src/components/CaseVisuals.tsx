import type { CSSProperties } from "react";
import type { CaseVisual } from "../data/profile";

// Small explanatory diagrams drawn from each report's own figures and wording.

export function CaseVisualBlock({ kind }: { kind: CaseVisual }) {
  switch (kind) {
    case "tsmc-scenarios":
      return <TsmcScenarios />;
    case "mad-forecast":
      return <MadForecast />;
    case "solar-model":
      return <SolarModel />;
    case "llm-verification":
      return <LlmVerification />;
    case "fixfx-severity":
      return <FixfxSeverity />;
    case "wb-chain":
      return <WbChain />;
    case "amazon-ranking":
      return <AmazonRanking />;
  }
}

function TsmcScenarios() {
  const cells = [
    { n: "1", name: "Silicon Renaissance", code: "A1 / B1", text: "Licensed US–China trade and compounding AI demand. Overseas fabs serve local customers; pricing power peaks." },
    { n: "3", name: "Global Silicon Glut", code: "A1 / B2", text: "Efficiency gains cut leading-edge demand as subsidised fabs arrive. Share holds, pricing power erodes." },
    { n: "2", name: "Foundry Fortress", code: "A2 / B1", text: "A 2028 crisis reprices Taiwan risk. Dual-jurisdiction sourcing becomes contractual. Developed in full.", hot: true },
    { n: "4", name: "Fragmented Downturn", code: "A2 / B2", text: "Decoupling and retrenchment together. A smaller, politicised industry; overseas fabs survive on subsidy." },
  ];
  return (
    <figure className="cv cv-tsmc">
      <div className="cv-axis-y">
        <span>MANAGED INTERDEPENDENCE</span>
        <b>GEOPOLITICS</b>
        <span>HARD DECOUPLING</span>
      </div>
      <div className="cv-grid2">
        {cells.map((c) => (
          <div key={c.name} className={c.hot ? "hot" : ""}>
            <i>SCENARIO {c.n} · {c.code}</i>
            <b>{c.name}</b>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
      <div className="cv-axis-x">
        <span>SUSTAINED AI SUPERCYCLE</span>
        <b>AI COMPUTE DEMAND</b>
        <span>COMPUTE CORRECTION</span>
      </div>
      <figcaption>Four futures to 2033 from the two critical uncertainties. Distributed Excellence was stress-tested against each.</figcaption>
    </figure>
  );
}

function MadForecast() {
  const q = [
    { q: "Q1", v: 40.4 },
    { q: "Q2", v: 47.4 },
    { q: "Q3", v: 35.7 },
    { q: "Q4", v: 73.3 },
  ];
  return (
    <figure className="cv cv-mad">
      <div className="cv-mad-err">
        <p>FORECAST ERROR (MAPE)</p>
        <div className="cv-bar-row">
          <span>Simple smoothing</span>
          <i style={{ "--w": "100%" } as CSSProperties} className="bad" />
          <b>24.8%</b>
        </div>
        <div className="cv-bar-row">
          <span>Holt-Winters</span>
          <i style={{ "--w": `${(7.9 / 24.8) * 100}%` } as CSSProperties} className="good" />
          <b>7.9%</b>
        </div>
        <p className="cv-note">Tracking signal 3.84, inside the ±4 limits.</p>
      </div>
      <div className="cv-mad-fc">
        <p>2018 FORECAST, PRODUCT X1 (UNITS)</p>
        <div className="cv-cols">
          {q.map((d, i) => (
            <div key={d.q} style={{ "--h": `${(d.v / 80) * 100}%`, "--i": i } as CSSProperties} className={d.q === "Q4" ? "peak" : ""}>
              <b>{d.v}</b>
              <i />
              <span>{d.q}</span>
            </div>
          ))}
        </div>
        <p className="cv-note">Q4 seasonal index 1.447: plan stock for the peak.</p>
      </div>
    </figure>
  );
}

function SolarModel() {
  const rows = [
    ["U + X = 950 S", "All solar generated is used on site or exported"],
    ["U + G = 600,000", "Annual demand met by solar plus grid imports"],
    ["U ≤ 617.5 S + 270 B", "Self-use limited by daytime overlap, plus what the battery shifts"],
    ["6 S ≤ 6,000", "Panels must fit the usable roof"],
    ["800 S + 350 B + 15,000 yS + 5,000 yB ≤ 600,000", "Capital budget, including one-off project costs"],
    ["S ≤ 1,000 yS · B ≤ 1,000 yB", "No capacity unless the system is installed (big-M)"],
    ["yB ≤ yS", "A battery only if there is solar"],
  ];
  return (
    <figure className="cv cv-solar">
      <div className="cv-obj">
        <span>MINIMISE EQUIVALENT ANNUAL COST</span>
        <code>Z = 62.6 S + 41.8 B + 1,173 yS + 597 yB + 0.26 G − 0.08 X</code>
      </div>
      <ol>
        {rows.map(([m, t], i) => (
          <li key={m} style={{ "--i": i } as CSSProperties}>
            <code>{m}</code>
            <span>{t}</span>
          </li>
        ))}
      </ol>
      <figcaption>S solar kWp · B battery kWh · U used on site · X exported · G imported · yS, yB install decisions (0 or 1).</figcaption>
    </figure>
  );
}

function LlmVerification() {
  return (
    <figure className="cv cv-llm">
      <div className="cv-llm-col cheap">
        <p>CHEAP TO CHECK</p>
        <b>The AI was strong</b>
        <ul>
          <li>A complete, correct formulation</li>
          <li>Reframing as set covering, then rostering</li>
          <li>Building breaks into shift patterns</li>
          <li>Refusing a wrong shortcut, with the maths why</li>
        </ul>
      </div>
      <div className="cv-llm-arrow" aria-hidden="true">
        <span>VERIFICATION COST</span>
        <i />
      </div>
      <div className="cv-llm-col dear">
        <p>COSTLY TO CHECK</p>
        <b>Only the floor knows</b>
        <ul>
          <li>How many people a Saturday lunch needs</li>
          <li>When breaks really happen</li>
          <li>Who is trained on which station</li>
          <li>Availability data that does not exist</li>
        </ul>
      </div>
      <figcaption>Usefulness depended on what it cost to check the answer, not on how good the answer looked.</figcaption>
    </figure>
  );
}

function FixfxSeverity() {
  const items = [
    { t: "Manual data entry", s: "critical" },
    { t: "No real-time visibility", s: "critical" },
    { t: "Cannot scale with volume", s: "critical" },
    { t: "Weak data security", s: "critical" },
    { t: "Poor usability", s: "high" },
    { t: "Missing automation logic", s: "high" },
    { t: "No performance monitoring", s: "high" },
  ];
  return (
    <figure className="cv cv-fixfx">
      <ol>
        {items.map((d, i) => (
          <li key={d.t} className={d.s} style={{ "--i": i } as CSSProperties}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <b>{d.t}</b>
            <i>{d.s === "critical" ? "CRITICAL · FIX NOW" : "HIGH · NEAR TERM"}</i>
          </li>
        ))}
      </ol>
      <figcaption>Seven deficiencies across the two production spreadsheets, rated by severity.</figcaption>
    </figure>
  );
}

function WbChain() {
  const chain = [
    { t: "No designed architecture", d: "Root cause" },
    { t: "Retrieval failure", d: "≈ £149k a year in lost time" },
    { t: "Workarounds create duplicates", d: "Same criteria in many places" },
    { t: "Version control breaks", d: "Which copy is current?" },
    { t: "Audit vulnerability", d: "Open ISO 9001 7.5 non-conformity" },
  ];
  const phases = [
    { t: "Document audit sprint", w: "Weeks 1–6", g: "Audit-ready inventory signed off" },
    { t: "Platform build and migration", w: "Weeks 7–20", g: "Live everywhere, no broken links" },
    { t: "Embed and verify", w: "Weeks 21–30", g: "Clause 7.5 evidence complete" },
  ];
  return (
    <figure className="cv cv-wb">
      <ol className="cv-chain">
        {chain.map((c, i) => (
          <li key={c.t} style={{ "--i": i } as CSSProperties} className={i === 0 ? "root" : ""}>
            <b>{c.t}</b>
            <span>{c.d}</span>
          </li>
        ))}
      </ol>
      <div className="cv-phases">
        {phases.map((p, i) => (
          <div key={p.t} style={{ "--i": i } as CSSProperties}>
            <i>PHASE {i + 1} · {p.w}</i>
            <b>{p.t}</b>
            <span>◆ Gate: {p.g}</span>
          </div>
        ))}
      </div>
      <figcaption>Four symptoms, one chain. The fix starts with the audit sprint, before any software is bought.</figcaption>
    </figure>
  );
}

function AmazonRanking() {
  const rows = [
    { a: "A1 · Statutory cap on targets", v: [59.1, 64.5, 69.3] },
    { a: "A4 · Worker councils", v: [54.5, 55.6, 57.1] },
    { a: "A2 · Expanded HSE inspection", v: [56.8, 54.1, 51.3] },
    { a: "A3 · Voluntary charter", v: [50.3, 47.1, 43.8] },
  ];
  const keys = ["Wellbeing 20%", "Base case 40%", "Wellbeing 60%"];
  return (
    <figure className="cv cv-amazon">
      <div className="cv-legend">
        {keys.map((k, i) => (
          <span key={k} className={`k${i}`}>
            <i />
            {k}
          </span>
        ))}
      </div>
      {rows.map((r, ri) => (
        <div key={r.a} className={`cv-am-row ${ri === 0 ? "win" : ""}`}>
          <b>{r.a}</b>
          <div>
            {r.v.map((v, i) => (
              <p key={i} className={`k${i}`}>
                <i style={{ "--w": `${v}%`, "--d": `${ri * 0.12 + i * 0.05}s` } as CSSProperties} />
                <span>{v}</span>
              </p>
            ))}
          </div>
        </div>
      ))}
      <figcaption>Weighted MCDA score out of 100 as the worker wellbeing weight moves. The statutory cap stays first in all three.</figcaption>
    </figure>
  );
}
