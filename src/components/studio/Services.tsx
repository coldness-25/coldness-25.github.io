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
    pitch: "BRDs, FRDs, user stories, acceptance criteria and UAT built around how the business actually works.",
    proofs: [
      {
        source: "Accenture",
        text: "Rebuilt the UAT script set around how business users actually price and approve deals. The rework loop that had been delaying sign-off disappeared.",
        metric: "~30%",
        unit: "cut in approval turnaround",
      },
      {
        source: "Accenture",
        text: "Gathered and documented requirements as BRDs, FRDs and user stories with testable acceptance criteria, working with the BA team.",
        metric: "BRD · FRD",
        unit: "and user stories",
      },
      {
        source: "Accenture",
        text: "Wrote 200+ test cases across functional, regression, integration and UAT testing.",
        metric: "200+",
        unit: "test cases written",
      },
    ],
    methods: ["Requirements elicitation", "BRD / FRD", "User stories", "Acceptance criteria", "Traceability matrix", "UAT"],
  },
  {
    id: "agile",
    name: "Agile Delivery & Backlogs",
    pitch: "PI planning, backlog refinement, sprint ceremonies and release sign-off, so the team builds the right thing in the right order.",
    proofs: [
      {
        source: "Accenture",
        text: "Contributed to PI planning, and took part in every sprint ceremony: stand-ups, backlog refinement, sprint planning, reviews and retrospectives.",
        metric: "PI + 5",
        unit: "planning and sprint ceremonies",
      },
      {
        source: "Accenture",
        text: "Held the end-of-sprint acceptance decision. Work that missed its agreed acceptance criteria went back before it reached the release candidate.",
        metric: "15",
        unit: "consecutive releases",
      },
      {
        source: "Accenture",
        text: "Raised, triaged and closed defects in Azure DevOps, ordering the backlog by exposure on the pricing calculation rather than raw severity.",
        metric: "60+",
        unit: "defects triaged and closed",
      },
    ],
    methods: ["PI planning", "Backlog refinement", "Sprint planning", "Reviews & retros", "Release sign-off", "Azure DevOps", "JIRA"],
  },
  {
    id: "stake",
    name: "Stakeholders & Change",
    pitch: "Workshops, change control and reporting that keep business owners, developers and delivery leads working from the same page.",
    proofs: [
      {
        source: "Accenture",
        text: "Ran stakeholder workshops with business owners and developers, and turned what came out of them into requirements the team could estimate.",
        metric: "Business ↔ Dev",
        unit: "workshops",
      },
      {
        source: "Accenture",
        text: "Assessed every late change request against the requirements traceability matrix, so added scope still had an owner and a rationale.",
        metric: "Every",
        unit: "change request traced",
      },
      {
        source: "Accenture",
        text: "Produced status and exception reporting for delivery leads on schedule, open defects and outstanding risk, and kept the defect, change request and issue registers.",
        metric: "3",
        unit: "registers kept current",
      },
    ],
    methods: ["Workshops", "Stakeholder mapping", "Change control", "Risk & issue registers", "Status reporting", "CATWOE"],
    caseId: "nhs",
    caseLabel: "Open Case 01",
  },
  {
    id: "process",
    name: "Process Mapping",
    pitch: "As-is and to-be maps, gap analysis and root cause analysis that find the real problem before anyone builds a fix.",
    proofs: [
      {
        source: "Accenture",
        text: "Produced as-is and to-be process maps with a gap analysis, and fed the gaps into requirements.",
        metric: "As-is → To-be",
        unit: "maps and gap analysis",
      },
      {
        source: "Case 04 · WB Alloys",
        text: "Showed that four document-control complaints were one chain: no design, then retrieval failure, duplication, broken version control and audit risk. Ishikawa and McKinsey 7S placed the cause in governance, not software.",
        metric: "4 → 1",
        unit: "symptoms to one root cause",
      },
      {
        source: "Case 02 · Census 2031",
        text: "Wrote a persona and a five-stage citizen journey showing where people drop out of the digital service.",
        metric: "5",
        unit: "journey stages mapped",
      },
    ],
    methods: ["As-is / to-be", "Gap analysis", "Ishikawa", "McKinsey 7S", "Fault tree", "Journey maps"],
    caseId: "wballoys",
    caseLabel: "Open Case 04",
  },
  {
    id: "case",
    name: "Business Cases & Options",
    pitch: "Put a price on the problem, compare real options and recommend one, with the trade-offs stated.",
    proofs: [
      {
        source: "Case 04 · WB Alloys",
        text: "Priced document friction at about £149,000 a year, flagged the assumption behind it, and proposed a staff survey to validate it before any business case.",
        metric: "£149k",
        unit: "a year, cost of doing nothing",
      },
      {
        source: "Case 04 · WB Alloys",
        text: "Compared a SharePoint QMS, a purpose-built eQMS and a hybrid on compliance rigour against cost and risk, then recommended the hybrid with a gated 28 to 32 week roadmap.",
        metric: "3",
        unit: "paths appraised",
      },
      {
        source: "Case 03 · GlobalTech",
        text: "Framed accessibility as legal exposure under the Equality Act plus staff retention: disabled workers leave their jobs at 10.1% a year against 4.6%.",
        metric: "10.1%",
        unit: "vs 4.6% a year leaving",
      },
    ],
    methods: ["Cost of doing nothing", "Options appraisal", "Business case", "Phased roadmaps", "Risk framework"],
    caseId: "wballoys",
    caseLabel: "Open Case 04",
  },
  {
    id: "decision",
    name: "Decision Analysis",
    pitch: "CATWOE, MCDA and SMAA to turn a messy problem into a ranked choice that holds up when priorities change.",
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
    methods: ["CATWOE", "MCDA", "SMAA", "Impact/feasibility", "Sensitivity analysis"],
    caseId: "nhs",
    caseLabel: "Open Case 01",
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
  {
    id: "forecast",
    name: "Forecasting & Models",
    pitch: "Holt-Winters, Monte Carlo, scenario and optimisation models in Excel and Python.",
    proofs: [
      {
        source: "MSc · MAD Ltd",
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
        source: "MSc · Solar-plus-battery",
        text: "Formulated a mixed-integer linear programme minimising equivalent annual cost within the capital budget and roof area.",
        metric: "MILP",
        unit: "investment sizing",
      },
    ],
    methods: ["Holt-Winters", "Monte Carlo", "Scenarios", "MILP", "Excel Solver", "Python"],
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
    case "agile":
      return (
        <svg viewBox="0 0 320 120" className="dg">
          <text x="10" y="16" className="dg-lbl">PI</text>
          <path d="M30 12 H310" className="dg-link" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={10 + i * 76} y="26" width="68" height="22" rx="4" className="dg-box" />
              <text x={20 + i * 76} y="41">SPRINT {i + 1}</text>
              <text x={66 + i * 76} y="66" className="dg-tick" style={{ animationDelay: `${0.4 + i * 0.25}s` }}>
                ✓
              </text>
            </g>
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={10 + i * 60} y="82" width={50 - i * 4} height="10" rx="2" className={`dg-bar ${i === 0 ? "hot" : ""}`} style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
          <text x="10" y="112" className="dg-lbl">BACKLOG · BY EXPOSURE</text>
        </svg>
      );
    case "stake":
      return (
        <svg viewBox="0 0 320 120" className="dg">
          <path d="M160 8 V96 M10 54 H310" className="dg-link dim" />
          <text x="14" y="20" className="dg-lbl">KEEP SATISFIED</text>
          <text x="172" y="20" className="dg-lbl">MANAGE CLOSELY</text>
          <text x="14" y="92" className="dg-lbl">MONITOR</text>
          <text x="172" y="92" className="dg-lbl">KEEP INFORMED</text>
          {[
            [262, 34, 1],
            [220, 42, 1],
            [104, 36, 0],
            [250, 74, 0],
            [70, 72, 0],
          ].map(([x, y, hot], i) => (
            <circle key={i} cx={x} cy={y} r={hot ? 6 : 4.5} className={`dg-dot ${hot ? "" : "dim"}`} style={{ animationDelay: `${0.3 + i * 0.15}s` }} />
          ))}
          <text x="10" y="115" className="dg-lbl">↑ POWER</text>
          <text x="310" y="115" className="dg-lbl" textAnchor="end">INTEREST →</text>
        </svg>
      );
    case "case":
      return (
        <svg viewBox="0 0 320 120" className="dg">
          <text x="10" y="16" className="dg-lbl">PROBLEM PRICED · THEN THREE PATHS</text>
          <path d="M10 28 H310" className="dg-link" />
          {["SharePoint", "eQMS", "Hybrid"].map((label, i) => (
            <g key={label}>
              <rect x={10 + i * 102} y="44" width="94" height="40" rx="5" className={`dg-box ${i === 2 ? "hot" : ""}`} />
              <text x={20 + i * 102} y="68">{label}</text>
              {i === 2 && (
                <text x={92 + i * 102} y="68" className="dg-tick" textAnchor="end" style={{ animationDelay: "0.9s" }}>
                  ✓
                </text>
              )}
            </g>
          ))}
          <text x="10" y="108" className="dg-lbl">GATE 1 → GATE 2 → GATE 3</text>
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
          {["list_price", "discount", "net_price", "currency"].map((v, i) => (
            <g key={v}>
              <text x="10" y={40 + i * 22}>{v}</text>
              <path d={`M80 ${36 + i * 22} H160`} className="dg-link" style={{ animationDelay: `${i * 0.2}s` }} />
              <text x="170" y={40 + i * 22}>{i === 2 ? "net_amt" : v}</text>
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
            {services.reduce((n, s) => n + s.proofs.length, 0)} proof points · Accenture, four case files and MSc coursework
          </p>
        </div>
        <div className="svc-aside">
          <Dossier key={services[active].id} s={services[active]} index={active} onOpen={onOpen} />
        </div>
      </div>
    </section>
  );
}
