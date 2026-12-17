import { useState } from "react";
import { Button, SectionBar } from "./RollText";

// Services as a casebook: pick a service, get the evidence. Every line below is
// taken from the Accenture ledger or the case files in profile.ts.

type Proof = { source: string; text: string; metric: string; unit: string };
type Service = {
  id: string;
  name: string;
  pitch: string;
  proofs: Proof[];
  methods: string[];
  caseId?: string;
  caseLabel?: string;
};

const services: Service[] = [
  {
    id: "req",
    name: "Requirements & UAT",
    pitch: "User stories, acceptance criteria, traceability and UAT built around how the business actually works.",
    proofs: [
      {
        source: "Accenture",
        text: "Rebuilt the UAT script set around how business users actually price and approve deals.",
        metric: "~30%",
        unit: "cut in approval turnaround",
      },
      {
        source: "Accenture",
        text: "Wrote 200+ test cases; raised, triaged and closed 60+ defects in Azure DevOps, prioritised by business exposure.",
        metric: "200+",
        unit: "test cases written",
      },
      {
        source: "Accenture",
        text: "Documented requirements, user stories and acceptance criteria with the BA team and kept the traceability matrix current through change requests.",
        metric: "15",
        unit: "consecutive releases",
      },
    ],
    methods: ["User stories", "Acceptance criteria", "Traceability matrix", "UAT", "Azure DevOps"],
  },
  {
    id: "process",
    name: "Process Mapping",
    pitch: "As-is and to-be maps, gap analysis and stakeholder workshops.",
    proofs: [
      {
        source: "Accenture",
        text: "Ran stakeholder workshops and produced as-is and to-be process maps with a gap analysis.",
        metric: "As-is → To-be",
        unit: "maps and gap analysis",
      },
      {
        source: "Case 05 · WB Alloys",
        text: "Traced four separately reported document-control symptoms to one root cause with Ishikawa and McKinsey 7S, then laid out a phased roadmap with three hard gates.",
        metric: "£149k",
        unit: "a year, one root cause",
      },
      {
        source: "Case 02 · Census 2031",
        text: "Wrote a persona and a five-stage citizen journey showing where people drop out of the digital service.",
        metric: "5",
        unit: "journey stages mapped",
      },
    ],
    methods: ["Workshops", "As-is / to-be", "Gap analysis", "Ishikawa", "McKinsey 7S", "Journey maps"],
    caseId: "wballoys",
    caseLabel: "Open Case 05",
  },
  {
    id: "decision",
    name: "Decision Analysis",
    pitch: "CATWOE, SODA, MCDA and SMAA to turn a messy problem into a ranked choice.",
    proofs: [
      {
        source: "Case 01 · NHS Lanarkshire",
        text: "Ranked screening interventions with MCDA and SMAA. One of the two lead actions came first under 86% of weightings.",
        metric: "20,000",
        unit: "weight sets tested",
      },
      {
        source: "Case 02 · Census 2031",
        text: "Rebuilt a weighted risk model as a Realised Risk Score; five priority authorities stood out, all more than 3 SD above the mean.",
        metric: "328",
        unit: "local authorities ranked",
      },
      {
        source: "Case 03 · GlobalTech",
        text: "Ranked four internal platforms for remediation with MCDA, then redesigned all four to WCAG 2.2 AA.",
        metric: "0",
        unit: "automated violations",
      },
    ],
    methods: ["CATWOE", "SODA", "MCDA", "SMAA", "Fault tree", "Impact/feasibility"],
    caseId: "nhs",
    caseLabel: "Open Case 01",
  },
  {
    id: "forecast",
    name: "Forecasting & Models",
    pitch: "Holt-Winters, Monte Carlo, scenario and optimisation models in Excel and Python.",
    proofs: [
      {
        source: "Case 06 · MAD Ltd",
        text: "Replaced simple exponential smoothing with Holt-Winters multiplicative forecasting in Excel, using Solver and VBA.",
        metric: "24.8 → 7.9%",
        unit: "MAPE",
      },
      {
        source: "Case 01 · NHS Lanarkshire",
        text: "Built a scenario model and an intervention model by deprivation quintile, with Monte Carlo uncertainty and sensitivity analysis.",
        metric: "340",
        unit: "automated checks",
      },
      {
        source: "Case 07 · Solar-plus-battery",
        text: "Formulated a mixed-integer linear programme minimising equivalent annual cost within the capital budget and roof area.",
        metric: "MILP",
        unit: "investment sizing",
      },
    ],
    methods: ["Holt-Winters", "Monte Carlo", "Scenarios", "MILP", "Excel Solver", "Python"],
    caseId: "madltd",
    caseLabel: "Open Case 06",
  },
  {
    id: "data",
    name: "Data & Dashboards",
    pitch: "SQL reconciliation, Power BI and spreadsheets people can check.",
    proofs: [
      {
        source: "Accenture",
        text: "Traced pricing mismatches logged as interface faults to their data root cause using SQL data mapping and reconciliation.",
        metric: "SQL",
        unit: "to the root cause",
      },
      {
        source: "Accenture",
        text: "Validated REST APIs in Postman and built Excel models to check pricing calculations before business sign-off.",
        metric: "API",
        unit: "checked before sign-off",
      },
      {
        source: "Case 01 · NHS Lanarkshire",
        text: "Analysed inequality with the slope index of inequality, reproducing Public Health Scotland's published figures exactly.",
        metric: "19.3 pts",
        unit: "deprivation gap",
      },
    ],
    methods: ["SQL", "Power BI (PL-300)", "Azure SQL (DP-300)", "Postman", "Excel"],
    caseId: "nhs",
    caseLabel: "Open Case 01",
  },
];

function Diagram({ id }: { id: string }) {
  // One small animated drawing per service. Remounted on change so it replays.
  switch (id) {
    case "req":
      return (
        <svg viewBox="0 0 320 120" className="dg">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="10" y={10 + i * 36} width="86" height="26" rx="4" className="dg-box" />
              <text x="20" y={27 + i * 36}>REQ-0{i + 1}</text>
              <path d={`M96 ${23 + i * 36} C 160 ${23 + i * 36}, 160 ${23 + ((i + 1) % 3) * 36}, 224 ${23 + ((i + 1) % 3) * 36}`} className="dg-link" style={{ animationDelay: `${i * 0.25}s` }} />
              <rect x="224" y={10 + i * 36} width="86" height="26" rx="4" className="dg-box" />
              <text x="234" y={27 + i * 36}>TEST-{i + 4}</text>
              <text x="292" y={28 + i * 36} className="dg-tick" style={{ animationDelay: `${0.8 + i * 0.25}s` }}>
                ✓
              </text>
            </g>
          ))}
        </svg>
      );
    case "process":
      return (
        <svg viewBox="0 0 320 120" className="dg">
          <text x="10" y="18" className="dg-lbl">AS-IS</text>
          <path d="M14 40 L60 40 L60 62 L104 62 L104 30 L150 30 L150 58 L196 58 L196 36 L250 36 L250 50 L306 50" className="dg-link dim" />
          {[14, 104, 196, 306].map((x, i) => (
            <circle key={x} cx={x} cy={[40, 30, 36, 50][i]} r="4" className="dg-dot dim" />
          ))}
          <text x="10" y="86" className="dg-lbl">TO-BE</text>
          <path d="M14 104 L306 104" className="dg-link" style={{ animationDelay: "0.4s" }} />
          {[14, 112, 210, 306].map((x, i) => (
            <circle key={x} cx={x} cy="104" r="5" className="dg-dot" style={{ animationDelay: `${0.6 + i * 0.15}s` }} />
          ))}
        </svg>
      );
    case "decision":
      return (
        <svg viewBox="0 0 320 120" className="dg">
          {[92, 74, 58, 40].map((w, i) => (
            <g key={i}>
              <text x="10" y={22 + i * 27}>OPT {"ABCD"[i]}</text>
              <rect x="62" y={10 + i * 27} width={w * 2.3} height="16" rx="3" className={`dg-bar ${i === 0 ? "hot" : ""}`} style={{ animationDelay: `${i * 0.15}s` }} />
            </g>
          ))}
          <text x="314" y="22" className="dg-tick" textAnchor="end" style={{ animationDelay: "0.9s" }}>
            #1
          </text>
        </svg>
      );
    case "forecast":
      return (
        <svg viewBox="0 0 320 120" className="dg">
          <path d="M190 60 C 215 40, 235 30, 255 52 S 290 26, 310 30 L 310 70 C 290 72, 270 96, 255 90 S 215 82, 190 72 Z" className="dg-band" />
          <path d="M10 96 C 30 70, 45 70, 60 88 S 90 60, 110 74 S 140 48, 160 64 S 180 44, 190 66" className="dg-link" />
          <path d="M190 66 C 215 46, 235 40, 255 70 S 290 40, 310 50" className="dg-link dash" style={{ animationDelay: "0.8s" }} />
          <line x1="190" x2="190" y1="12" y2="112" className="dg-now" />
          <text x="196" y="20" className="dg-lbl">FORECAST</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 120" className="dg">
          <text x="10" y="16" className="dg-lbl">SOURCE</text>
          <text x="170" y="16" className="dg-lbl">TARGET</text>
          {["£37.10", "£22.40", "£18.95", "£41.00"].map((v, i) => (
            <g key={v}>
              <text x="10" y={40 + i * 22}>{v}</text>
              <path d={`M66 ${36 + i * 22} H160`} className="dg-link" style={{ animationDelay: `${i * 0.2}s` }} />
              <text x="170" y={40 + i * 22}>{i === 2 ? "£19.85" : v}</text>
              <text x="236" y={40 + i * 22} className={i === 2 ? "dg-flag" : "dg-tick"} style={{ animationDelay: `${0.6 + i * 0.2}s` }}>
                {i === 2 ? "✕ MISMATCH" : "✓"}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}

function Dossier({ s, index, onOpen }: { s: Service; index: number; onOpen: (id: string) => void }) {
  return (
    <div className="dossier" key={s.id}>
      <div className="dossier-head">
        <span>
          SERVICE 0{index + 1} / 0{services.length}
        </span>
        <span>EVIDENCE FILE</span>
      </div>
      <p className="dossier-pitch">{s.pitch}</p>
      <div className="dossier-diagram" aria-hidden="true">
        <Diagram id={s.id} />
      </div>
      <p className="dossier-sub">HOW I'VE USED IT</p>
      <ol className="proofs">
        {s.proofs.map((p, i) => (
          <li key={p.text} style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
            <div className="proof-metric">
              <b>{p.metric}</b>
              <span>{p.unit}</span>
            </div>
            <div className="proof-body">
              <span className="proof-src">{p.source}</span>
              <p>{p.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="dossier-foot">
        <ul className="methods" aria-label="Methods">
          {s.methods.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        {s.caseId && <Button label={s.caseLabel ?? "Open case"} variant="secondary" onClick={() => onOpen(s.caseId!)} />}
      </div>
    </div>
  );
}

export function Services({ onOpen }: { onOpen: (id: string) => void }) {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <SectionBar label="SERVICES" />
      <p id="services-title" className="services-kicker">
        <span className="dot" aria-hidden="true" /> What I can help with
      </p>
      <p className="services-hint">Pick a service to open its evidence file.</p>

      <div className="svc-grid">
        <div className="svc-tabs" role="tablist" aria-orientation="vertical" aria-label="Services">
          {services.map((s, i) => (
            <div key={s.id} className="svc-item">
              <button
                type="button"
                role="tab"
                id={`svc-tab-${s.id}`}
                aria-selected={i === active}
                aria-controls={`svc-panel-${s.id}`}
                className={`svc-tab ${i === active ? "is-active" : ""}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => window.matchMedia("(min-width: 1000px)").matches && setActive(i)}
              >
                <span className="svc-num">0{i + 1}</span>
                <span className="svc-name">{s.name}</span>
                <span className="svc-plus" aria-hidden="true">
                  <i>→</i>
                </span>
              </button>
              {/* On small screens the evidence opens right under its title. */}
              {i === active && (
                <div className="svc-inline" role="tabpanel" id={`svc-panel-${s.id}`} aria-labelledby={`svc-tab-${s.id}`}>
                  <Dossier s={s} index={i} onOpen={onOpen} />
                </div>
              )}
            </div>
          ))}
          <p className="svc-tally">
            {services.reduce((n, s) => n + s.proofs.length, 0)} proof points · Accenture and six case files
          </p>
        </div>
        <div className="svc-aside">
          <Dossier key={services[active].id} s={services[active]} index={active} onOpen={onOpen} />
        </div>
      </div>
    </section>
  );
}
