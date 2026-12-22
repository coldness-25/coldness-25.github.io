import type { CSSProperties, ReactNode } from "react";
import { identity } from "../../data/profile";
import { BugTicket, DashboardLaptop, GapAnalysis, ProcessClipboard, StakeholderGrid, UserStoryCard } from "./Stickers";

type StickerDef = {
  id: string;
  style: CSSProperties;
  rotate: number;
  label: string;
  body: ReactNode;
};

const stickers: StickerDef[] = [
  {
    id: "dashboard",
    style: { left: "3%", top: "9%", width: "clamp(150px, 19vw, 300px)" },
    rotate: -8,
    label: "Laptop with a KPI dashboard",
    body: <DashboardLaptop />,
  },
  {
    id: "notes",
    style: { left: "28%", top: "6%", width: "clamp(110px, 13vw, 200px)" },
    rotate: 5,
    label: "Gap analysis chart",
    body: <GapAnalysis />,
  },
  {
    id: "calc",
    style: { right: "4%", top: "7%", width: "clamp(110px, 14vw, 215px)" },
    rotate: 9,
    label: "Stakeholder power and interest grid",
    body: <StakeholderGrid />,
  },
  {
    id: "process",
    style: { left: "5%", bottom: "6%", width: "clamp(110px, 12vw, 190px)" },
    rotate: 7,
    label: "Clipboard with a process map",
    body: <ProcessClipboard />,
  },
  {
    id: "story",
    style: { left: "36%", bottom: "8%", width: "clamp(140px, 16vw, 250px)" },
    rotate: -4,
    label: "User story card",
    body: <UserStoryCard />,
  },
  {
    id: "magnifier",
    style: { right: "5%", bottom: "8%", width: "clamp(120px, 15vw, 230px)" },
    rotate: -6,
    label: "Bug ticket being resolved",
    body: <BugTicket />,
  },
];

function Sticker({ def, index }: { def: StickerDef; index: number }) {
  // Fixed in place: no dragging, no mouse-follow.
  return (
    <div
      className="sticker"
      style={{ ...def.style, transform: `rotate(${def.rotate}deg)`, "--i": index } as CSSProperties}
      role="img"
      aria-label={def.label}
    >
      <span className="sticker-inner">{def.body}</span>
    </div>
  );
}

function InsightChip() {
  // Raw numbers on the left turn into a rising chart: data into a decision.
  return (
    <svg viewBox="0 0 140 100" className="chip-svg">
      <rect width="140" height="100" fill="#1f3352" />
      <g className="chip-cells">
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1].map((c) => (
            <rect key={`${r}-${c}`} x={8 + c * 22} y={10 + r * 16} width="19" height="12" rx="1.5" className={`cell c${(r + c) % 3}`} />
          )),
        )}
      </g>
      <path d="M56 50 H66" stroke="#efc650" strokeWidth="3" strokeLinecap="round" />
      <path d="M62 45 L68 50 L62 55" fill="none" stroke="#efc650" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="76" y1="88" x2="134" y2="88" stroke="#f1e9d8" strokeOpacity="0.5" strokeWidth="1.5" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={80 + i * 13} y={88 - (18 + i * 14)} width="9" height={18 + i * 14} className={`chip-bar b${i}`} />
      ))}
      <polyline points="84,66 97,54 110,40 123,22" fill="none" stroke="#d6532b" strokeWidth="2.5" className="chip-trend" />
      <circle cx="123" cy="22" r="3.5" fill="#d6532b" className="chip-dot" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-sky" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <svg className="hero-thread" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 140 C 220 60, 380 260, 250 420 S 120 760, 420 700 S 760 520, 640 640 S 560 900, 900 820 S 1180 520, 1300 600 S 1460 420, 1480 380" />
      </svg>
      <svg className="hero-trend" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
        {[60, 120, 180, 240].map((y) => (
          <line key={y} x1="0" x2="1440" y1={y} y2={y} className="trend-grid" />
        ))}
        <path className="trend-line" d="M0 250 C 160 240, 240 200, 360 214 S 560 150, 700 170 S 920 96, 1060 110 S 1300 40, 1440 30" />
        {[
          [360, 214],
          [700, 170],
          [1060, 110],
          [1300, 52],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" className="trend-dot" />
        ))}
      </svg>

      {stickers.map((s, i) => (
        <Sticker key={s.id} def={s} index={i} />
      ))}

      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">
          <span className="hero-line">
            DATA
            <span className="hero-chip" aria-hidden="true">
              <InsightChip />
            </span>
            DECISIONS
          </span>
          <span className="hero-line hero-line-2">GOOD QUESTIONS, FEWER GUESSES.</span>
        </h1>
        <p className="sr-only">
          {identity.name}, business analyst in Glasgow. Ex-Accenture QA Test Engineer, MSc Business Analysis and
          Consulting, expected Distinction.
        </p>
      </div>

      <a className="hero-meet" href="#about">
        MEET PHANEENDRA <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
