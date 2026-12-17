// Hand-drawn SVG "stickers" for the hero. All original artwork, kept flat and
// slightly vintage so they sit on the paper like cut-outs.

export function Calculator() {
  const keys = Array.from({ length: 20 }, (_, i) => i);
  const labels = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "%", "+", "Σ", "√", "M", "="];
  return (
    <svg viewBox="0 0 220 260" role="img" aria-label="Vintage calculator showing 62.5%">
      <rect x="6" y="6" width="208" height="248" rx="18" fill="#e9e1cf" stroke="#1d1c1a" strokeWidth="4" />
      <rect x="22" y="22" width="176" height="56" rx="6" fill="#33413a" />
      <text x="186" y="62" textAnchor="end" fontFamily="Space Mono, monospace" fontSize="30" fill="#c3dcae">
        62.5%
      </text>
      <rect x="22" y="86" width="40" height="6" rx="3" fill="#1d1c1a" opacity="0.25" />
      {keys.map((i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 22 + col * 45;
        const y = 102 + row * 30;
        const fill = i === 19 ? "#d6532b" : col === 3 ? "#2f5fae" : "#f8f3e7";
        const ink = i === 19 || col === 3 ? "#fff" : "#1d1c1a";
        return (
          <g key={i}>
            <rect x={x} y={y} width="40" height="24" rx="5" fill={fill} stroke="#1d1c1a" strokeWidth="2" />
            <text x={x + 20} y={y + 17} textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="13" fill={ink}>
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function BarChart() {
  const bars = [72.5, 67, 62, 58, 53.2];
  return (
    <svg viewBox="0 0 200 160" role="img" aria-label="Bar chart: uptake falls from 72.5% to 53.2% by deprivation">
      <rect x="4" y="4" width="192" height="152" rx="8" fill="#fbf7ef" stroke="#1d1c1a" strokeWidth="3" />
      <text x="16" y="26" fontFamily="Space Mono, monospace" fontSize="11" fill="#1d1c1a">
        UPTAKE BY SIMD
      </text>
      <line x1="16" y1="138" x2="186" y2="138" stroke="#1d1c1a" strokeWidth="2" />
      {bars.map((b, i) => {
        const h = (b - 40) * 2.8;
        return (
          <rect
            key={i}
            x={22 + i * 33}
            y={138 - h}
            width="24"
            height={h}
            fill={i === 4 ? "#d6532b" : "#23395b"}
          />
        );
      })}
    </svg>
  );
}

export function Receipt() {
  const lines = [
    ["UPTAKE", "62.5%"],
    ["GAP", "19.3 PTS"],
    ["WEIGHT SETS", "20,000"],
    ["CHECKS", "340 ✓"],
  ];
  return (
    <svg viewBox="0 0 180 210" role="img" aria-label="Receipt listing project figures">
      <path
        d="M8 6 H172 V190 l-10 12 -10 -12 -10 12 -10 -12 -10 12 -10 -12 -10 12 -10 -12 -10 12 -10 -12 -10 12 -10 -12 -10 12 -10 -12 -10 12 -14 -12 Z"
        fill="#fbf7ef"
        stroke="#1d1c1a"
        strokeWidth="2.5"
      />
      <text x="90" y="34" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="13" fontWeight="700" fill="#1d1c1a">
        ** RECEIPT **
      </text>
      <line x1="20" y1="46" x2="160" y2="46" stroke="#1d1c1a" strokeDasharray="4 4" />
      {lines.map(([k, v], i) => (
        <g key={k} fontFamily="Space Mono, monospace" fontSize="11" fill="#1d1c1a">
          <text x="20" y={70 + i * 24}>{k}</text>
          <text x="160" y={70 + i * 24} textAnchor="end">
            {v}
          </text>
        </g>
      ))}
      <line x1="20" y1="168" x2="160" y2="168" stroke="#1d1c1a" strokeDasharray="4 4" />
      <text x="90" y="184" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="9" fill="#1d1c1a">
        EVERY NUMBER HAS A SOURCE
      </text>
    </svg>
  );
}

export function Typewriter({ text }: { text: string }) {
  // Photo: "Hermes Baby typewriter", Wikimedia Commons, public domain. Cut out, maker's mark removed.
  return (
    <div className="typewriter">
      <div className="typewriter-paper" aria-live="polite">
        <span className="paper-head">MEMO · NO. 001</span>
        {text}
        <span className="caret" aria-hidden="true" />
      </div>
      <img src="/typewriter.webp" alt="Vintage typewriter" width={1100} height={902} loading="lazy" />
    </div>
  );
}

function coil() {
  // A curly telephone cord drawn as a run of small loops along a curve.
  let d = "M118 196";
  for (let i = 0; i < 26; i++) {
    const t = i / 26;
    const x = 118 - t * 96;
    const y = 196 + Math.sin(t * Math.PI) * 70;
    d += ` C ${x - 4} ${y - 14}, ${x - 12} ${y - 14}, ${x - 8} ${y + 2}`;
  }
  return d;
}

export function RotaryPhone() {
  const holes = Array.from({ length: 10 }, (_, i) => {
    const a = (-60 + i * 27) * (Math.PI / 180);
    return { x: 200 + Math.cos(a) * 36, y: 196 + Math.sin(a) * 36 };
  });
  return (
    <svg viewBox="0 0 360 330" role="img" aria-label="Vintage rotary telephone">
      <path d={coil()} fill="none" stroke="#1d1c1a" strokeWidth="5" />
      <path d="M96 300 L122 150 Q128 128 152 128 H248 Q272 128 278 150 L304 300 Z" fill="#161615" />
      <rect x="80" y="292" width="240" height="22" rx="8" fill="#0d0d0c" />
      <path d="M140 140 Q200 120 260 140" fill="none" stroke="#3a3a38" strokeWidth="3" />
      <circle cx="200" cy="196" r="56" fill="#e9e4da" stroke="#0d0d0c" strokeWidth="4" />
      {holes.map((h, i) => (
        <circle key={i} cx={h.x} cy={h.y} r="9" fill="#161615" stroke="#cfc8b9" strokeWidth="2" />
      ))}
      <circle cx="200" cy="196" r="18" fill="#cfc8b9" stroke="#0d0d0c" strokeWidth="3" />
      <path d="M92 112 Q100 66 150 68 H250 Q300 66 308 112" fill="none" stroke="#161615" strokeWidth="30" strokeLinecap="round" />
      <ellipse cx="84" cy="116" rx="36" ry="22" fill="#161615" />
      <ellipse cx="316" cy="116" rx="36" ry="22" fill="#161615" />
      <path d="M130 74 Q200 62 270 74" fill="none" stroke="#4a4a47" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const INK = "#1d1c1a";
const MONO = "Space Mono, monospace";

export function DashboardLaptop() {
  const line = [62, 58, 60, 52, 50, 44, 46, 38, 34, 30];
  return (
    <svg viewBox="0 0 300 210" role="img" aria-label="Laptop showing a KPI dashboard">
      <rect x="34" y="8" width="232" height="152" rx="10" fill="#2a2a28" stroke={INK} strokeWidth="3" />
      <rect x="44" y="18" width="212" height="132" rx="3" fill="#f6f1e6" />
      <rect x="44" y="18" width="212" height="14" fill="#23395b" />
      <circle cx="52" cy="25" r="2.5" fill="#d6532b" />
      <circle cx="60" cy="25" r="2.5" fill="#efc650" />
      <circle cx="68" cy="25" r="2.5" fill="#8fb39a" />
      <text x="248" y="28.5" textAnchor="end" fontFamily={MONO} fontSize="7" fill="#f6f1e6">Q3 REVIEW</text>
      {[
        ["UPTAKE", "62.5%", "#23395b"],
        ["DEFECTS", "−38%", "#d6532b"],
        ["RELEASES", "15", "#2f4a3a"],
      ].map(([k, v, col], i) => (
        <g key={k}>
          <rect x={52 + i * 67} y="38" width="60" height="30" rx="3" fill="#fff" stroke="#d8d0bf" />
          <text x={57 + i * 67} y="48" fontFamily={MONO} fontSize="5.5" fill="#7a776e">{k}</text>
          <text x={57 + i * 67} y="62" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12" fill={col}>{v}</text>
        </g>
      ))}
      <rect x="52" y="74" width="122" height="68" rx="3" fill="#fff" stroke="#d8d0bf" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="58" x2="168" y1={86 + i * 14} y2={86 + i * 14} stroke="#ece6d9" />
      ))}
      <polyline
        points={line.map((y, i) => `${60 + i * 11.5},${y + 70}`).join(" ")}
        fill="none"
        stroke="#23395b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polyline
        points={line.map((y, i) => `${60 + i * 11.5},${y + 82 - i * 1.5}`).join(" ")}
        fill="none"
        stroke="#d6532b"
        strokeWidth="1.8"
        strokeDasharray="3 3"
      />
      <rect x="180" y="74" width="68" height="68" rx="3" fill="#fff" stroke="#d8d0bf" />
      <circle cx="214" cy="108" r="22" fill="none" stroke="#ece6d9" strokeWidth="10" />
      <circle cx="214" cy="108" r="22" fill="none" stroke="#23395b" strokeWidth="10" strokeDasharray="86 200" transform="rotate(-90 214 108)" />
      <circle cx="214" cy="108" r="22" fill="none" stroke="#efc650" strokeWidth="10" strokeDasharray="30 200" strokeDashoffset="-86" transform="rotate(-90 214 108)" />
      <path d="M8 162 H292 L280 188 Q278 194 270 194 H30 Q22 194 20 188 Z" fill="#cfc8b9" stroke={INK} strokeWidth="3" />
      <rect x="124" y="166" width="52" height="6" rx="3" fill="#a9a293" />
    </svg>
  );
}

export function StickyNotes() {
  const notes = [
    { x: 8, y: 30, r: -6, bg: "#f6d96b", t: "MUST", l: ["Single source", "of pricing"] },
    { x: 98, y: 12, r: 4, bg: "#f4a9a0", t: "SHOULD", l: ["Weekly KPI", "dashboard"] },
    { x: 56, y: 104, r: -2, bg: "#a9cbe0", t: "COULD", l: ["Self-serve", "reports"] },
  ];
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Sticky notes prioritised with MoSCoW">
      {notes.map((n) => (
        <g key={n.t} transform={`rotate(${n.r} ${n.x + 44} ${n.y + 44})`}>
          <rect x={n.x + 2} y={n.y + 4} width="88" height="86" fill="#000" opacity="0.12" />
          <rect x={n.x} y={n.y} width="88" height="86" fill={n.bg} stroke={INK} strokeWidth="1.5" />
          <rect x={n.x} y={n.y} width="88" height="12" fill="#000" opacity="0.06" />
          <text x={n.x + 8} y={n.y + 32} fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="14" fill={INK}>{n.t}</text>
          {n.l.map((t, i) => (
            <text key={t} x={n.x + 8} y={n.y + 52 + i * 13} fontFamily={MONO} fontSize="8.5" fill={INK}>{t}</text>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function ProcessClipboard() {
  return (
    <svg viewBox="0 0 220 280" role="img" aria-label="Clipboard with a process map">
      <rect x="8" y="18" width="204" height="254" rx="12" fill="#b07a4a" stroke={INK} strokeWidth="3" />
      <rect x="22" y="38" width="176" height="222" fill="#fbf8f0" stroke={INK} strokeWidth="1.5" />
      <rect x="74" y="6" width="72" height="28" rx="6" fill="#9aa1a6" stroke={INK} strokeWidth="3" />
      <text x="34" y="58" fontFamily={MONO} fontSize="8" fill="#7a776e">TO-BE PROCESS · v3</text>
      <g fontFamily={MONO} fontSize="8.5" fill={INK} textAnchor="middle">
        <ellipse cx="110" cy="80" rx="30" ry="11" fill="#cfe0c9" stroke={INK} strokeWidth="1.8" />
        <text x="110" y="83">Request</text>
        <line x1="110" y1="91" x2="110" y2="104" stroke={INK} strokeWidth="1.8" markerEnd="url(#ah)" />
        <rect x="70" y="106" width="80" height="24" rx="4" fill="#fff" stroke={INK} strokeWidth="1.8" />
        <text x="110" y="121">Elicit needs</text>
        <line x1="110" y1="130" x2="110" y2="143" stroke={INK} strokeWidth="1.8" markerEnd="url(#ah)" />
        <path d="M110 145 L140 166 L110 187 L80 166 Z" fill="#f6d96b" stroke={INK} strokeWidth="1.8" />
        <text x="110" y="169">Valid?</text>
        <path d="M80 166 H48 V118 H68" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#ah)" />
        <text x="56" y="160" fontSize="7">no</text>
        <line x1="110" y1="187" x2="110" y2="202" stroke={INK} strokeWidth="1.8" markerEnd="url(#ah)" />
        <text x="120" y="198" fontSize="7">yes</text>
        <rect x="70" y="204" width="80" height="24" rx="4" fill="#fff" stroke={INK} strokeWidth="1.8" />
        <text x="110" y="219">Build + UAT</text>
        <line x1="150" y1="216" x2="168" y2="216" stroke={INK} strokeWidth="1.8" markerEnd="url(#ah)" />
        <circle cx="178" cy="216" r="8" fill={INK} />
      </g>
      <defs>
        <marker id="ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={INK} />
        </marker>
      </defs>
    </svg>
  );
}

export function UserStoryCard() {
  return (
    <svg viewBox="0 0 260 170" role="img" aria-label="User story index card with acceptance criteria">
      <rect x="4" y="4" width="252" height="162" rx="4" fill="#fbf8f0" stroke={INK} strokeWidth="2.5" />
      <line x1="4" y1="36" x2="256" y2="36" stroke="#d6532b" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="4" x2="256" y1={56 + i * 18} y2={56 + i * 18} stroke="#a9cbe0" strokeWidth="0.8" />
      ))}
      <text x="16" y="26" fontFamily={MONO} fontSize="11" fontWeight="700" fill={INK}>USER STORY #042</text>
      <text x="244" y="26" textAnchor="end" fontFamily={MONO} fontSize="9" fill="#d6532b">5 PTS</text>
      <g fontFamily="Caveat, 'Segoe Print', 'Bradley Hand', cursive" fontSize="14" fill="#23395b">
        <text x="16" y="52">As a pricing manager,</text>
        <text x="16" y="70">I want deal checks in one view</text>
        <text x="16" y="88">so that approvals take less time.</text>
      </g>
      <g fontFamily={MONO} fontSize="8.5" fill={INK}>
        {["Given a new deal", "When margin < floor", "Then flag for review"].map((t, i) => (
          <g key={t}>
            <rect x="16" y={100 + i * 18} width="10" height="10" fill="none" stroke={INK} strokeWidth="1.3" />
            <path d={`M18 ${105 + i * 18} l3 3 l6 -7`} fill="none" stroke="#2f7a4a" strokeWidth="2" />
            <text x="32" y={109 + i * 18}>{t}</text>
          </g>
        ))}
      </g>
      <rect x="196" y="120" width="50" height="22" rx="3" fill="none" stroke="#2f7a4a" strokeWidth="2" transform="rotate(-10 221 131)" />
      <text x="221" y="135" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#2f7a4a" transform="rotate(-10 221 131)">DONE</text>
    </svg>
  );
}

export function Magnifier() {
  const pts = [
    [40, 92], [52, 80], [60, 86], [70, 70], [78, 74], [86, 58], [96, 62], [104, 48], [62, 64], [90, 82], [48, 70], [100, 74],
  ];
  return (
    <svg viewBox="0 0 220 220" role="img" aria-label="Magnifying glass over a scatter plot">
      <line x1="128" y1="128" x2="200" y2="200" stroke="#6b4a2e" strokeWidth="22" strokeLinecap="round" />
      <line x1="128" y1="128" x2="200" y2="200" stroke={INK} strokeWidth="26" strokeLinecap="round" opacity="0.15" />
      <line x1="122" y1="122" x2="140" y2="140" stroke="#b8b2a6" strokeWidth="18" />
      <circle cx="76" cy="76" r="66" fill="#eef4f6" stroke="#b8b2a6" strokeWidth="12" />
      <circle cx="76" cy="76" r="66" fill="none" stroke={INK} strokeWidth="2.5" />
      <circle cx="76" cy="76" r="54" fill="none" stroke={INK} strokeWidth="1.5" />
      <line x1="34" y1="104" x2="116" y2="104" stroke={INK} strokeWidth="1.5" />
      <line x1="34" y1="40" x2="34" y2="104" stroke={INK} strokeWidth="1.5" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill={i % 3 === 0 ? "#d6532b" : "#23395b"} />
      ))}
      <line x1="38" y1="98" x2="112" y2="44" stroke="#d6532b" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M40 40 Q60 22 90 24" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function StakeholderGrid() {
  const people = [
    { x: 136, y: 58, c: "#d6532b", t: "Sponsor" },
    { x: 186, y: 74, c: "#23395b", t: "Finance" },
    { x: 68, y: 66, c: "#8a6fb0", t: "Legal" },
    { x: 154, y: 150, c: "#2f7a4a", t: "Users" },
    { x: 64, y: 154, c: "#b07a4a", t: "Vendors" },
  ];
  return (
    <svg viewBox="0 0 220 210" role="img" aria-label="Stakeholder power and interest grid">
      <rect x="4" y="4" width="212" height="202" rx="8" fill="#fbf8f0" stroke={INK} strokeWidth="2.5" />
      <text x="16" y="24" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>STAKEHOLDER MAP</text>
      <g transform="translate(28 34)">
        <rect x="0" y="0" width="80" height="70" fill="#f3e3c9" />
        <rect x="82" y="0" width="98" height="70" fill="#f6d2c4" />
        <rect x="0" y="72" width="80" height="78" fill="#ece8de" />
        <rect x="82" y="72" width="98" height="78" fill="#dfe9e0" />
        <g fontFamily={MONO} fontSize="6.5" fill="#6a675f">
          <text x="4" y="10">KEEP SATISFIED</text>
          <text x="86" y="10">MANAGE CLOSELY</text>
          <text x="4" y="82">MONITOR</text>
          <text x="86" y="82">KEEP INFORMED</text>
        </g>
      </g>
      <line x1="28" y1="186" x2="208" y2="186" stroke={INK} strokeWidth="1.5" markerEnd="url(#ah2)" />
      <line x1="28" y1="186" x2="28" y2="32" stroke={INK} strokeWidth="1.5" markerEnd="url(#ah2)" />
      <text x="208" y="200" textAnchor="end" fontFamily={MONO} fontSize="7" fill={INK}>INTEREST</text>
      <text x="16" y="110" fontFamily={MONO} fontSize="7" fill={INK} transform="rotate(-90 16 110)" textAnchor="middle">POWER</text>
      {people.map((p, i) => (
        <g key={p.t} className="sh-dot" style={{ animationDelay: `${i * 0.5}s` }}>
          <circle cx={p.x} cy={p.y} r="9" fill={p.c} stroke={INK} strokeWidth="1.5" />
          <text x={p.x} y={p.y + 19} textAnchor="middle" fontFamily={MONO} fontSize="7" fill={INK}>{p.t}</text>
        </g>
      ))}
      <defs>
        <marker id="ah2" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={INK} />
        </marker>
      </defs>
    </svg>
  );
}

export function GapAnalysis() {
  return (
    <svg viewBox="0 0 230 180" role="img" aria-label="Gap analysis: current state versus future state">
      <rect x="4" y="4" width="222" height="172" rx="8" fill="#fbf8f0" stroke={INK} strokeWidth="2.5" />
      <text x="16" y="24" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>GAP ANALYSIS</text>
      <line x1="16" y1="146" x2="214" y2="146" stroke={INK} strokeWidth="1.5" />
      <g>
        <rect x="26" y="100" width="22" height="46" fill="#9aa1a6" stroke={INK} strokeWidth="1.2" />
        <rect x="52" y="88" width="22" height="58" fill="#9aa1a6" stroke={INK} strokeWidth="1.2" />
        <rect x="78" y="108" width="22" height="38" fill="#9aa1a6" stroke={INK} strokeWidth="1.2" />
        <text x="63" y="162" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={INK}>AS-IS</text>
      </g>
      <g>
        <rect x="132" y="52" width="22" height="94" fill="#23395b" stroke={INK} strokeWidth="1.2" />
        <rect x="158" y="40" width="22" height="106" fill="#23395b" stroke={INK} strokeWidth="1.2" />
        <rect x="184" y="58" width="22" height="88" fill="#23395b" stroke={INK} strokeWidth="1.2" />
        <text x="169" y="162" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={INK}>TO-BE</text>
      </g>
      <line x1="40" y1="84" x2="200" y2="36" stroke={INK} strokeWidth="1" strokeDasharray="3 3" />
      <g className="gap-arrow">
        <path d="M106 112 C 116 80, 120 70, 126 60" fill="none" stroke="#d6532b" strokeWidth="3" strokeLinecap="round" />
        <path d="M118 60 L127 57 L128 67" fill="none" stroke="#d6532b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="92" y="34" width="44" height="18" rx="3" fill="#d6532b" />
      <text x="114" y="47" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#fff">GAP</text>
    </svg>
  );
}

export function BugTicket() {
  return (
    <svg viewBox="0 0 240 180" role="img" aria-label="Defect ticket: a bug being resolved">
      <rect x="4" y="4" width="232" height="172" rx="8" fill="#fbf8f0" stroke={INK} strokeWidth="2.5" />
      <rect x="4" y="4" width="8" height="172" rx="4" fill="#d6532b" />
      <text x="22" y="26" fontFamily={MONO} fontSize="10" fontWeight="700" fill={INK}>BUG-217</text>
      <rect x="84" y="15" width="42" height="15" rx="3" fill="#fbe3da" stroke="#b5452f" />
      <text x="105" y="26" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill="#b5452f">HIGH</text>
      <g fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="12.5" fill={INK}>
        <text x="22" y="52">Price mismatch on</text>
        <text x="22" y="68">approved deals</text>
      </g>
      <g fontFamily={MONO} fontSize="8" fill="#5e5d58">
        <text x="22" y="92">STEPS TO REPRODUCE  ✓</text>
        <text x="22" y="106">ROOT CAUSE  data mapping</text>
        <text x="22" y="120">FIX VERIFIED IN  UAT</text>
      </g>
      <g className="status-flip">
        <g className="s-open">
          <rect x="22" y="136" width="64" height="22" rx="11" fill="#fbe3da" stroke="#b5452f" strokeWidth="1.5" />
          <text x="54" y="151" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#b5452f">OPEN</text>
        </g>
        <g className="s-done">
          <rect x="22" y="136" width="84" height="22" rx="11" fill="#e1f0e5" stroke="#2f7a4a" strokeWidth="1.5" />
          <text x="64" y="151" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#2f7a4a">RESOLVED ✓</text>
        </g>
      </g>
      <g className="bug" transform="translate(186 128)">
        <ellipse cx="0" cy="4" rx="17" ry="21" fill="#1d1c1a" />
        <ellipse cx="0" cy="6" rx="14" ry="18" fill="#c8402b" />
        <line x1="0" y1="-12" x2="0" y2="24" stroke="#1d1c1a" strokeWidth="2" />
        <circle cx="-6" cy="2" r="3" fill="#1d1c1a" />
        <circle cx="6" cy="10" r="3" fill="#1d1c1a" />
        <circle cx="-5" cy="15" r="2.5" fill="#1d1c1a" />
        <circle cx="0" cy="-16" r="7" fill="#1d1c1a" />
        <path d="M-4 -21 L-9 -30 M4 -21 L9 -30" stroke="#1d1c1a" strokeWidth="2" strokeLinecap="round" />
        <path d="M-14 -2 L-24 -8 M-15 8 L-26 8 M-13 18 L-22 26 M14 -2 L24 -8 M15 8 L26 8 M13 18 L22 26" stroke="#1d1c1a" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
