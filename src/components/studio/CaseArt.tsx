import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

// One illustration per case, drawn from that case's own findings. Quantities
// shown (people, areas, chips, crates, cells) match the figures in profile.ts.
// Colours come from the cover: --bg, --ink and --accent.

const at = (i: number, extra?: CSSProperties) => ({ "--i": i, ...extra }) as CSSProperties;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// 62.5% uptake is exactly 25 people in every 40.
function People() {
  return range(40).map((i) => (
    <g key={i} transform={`translate(${20 + (i % 8) * 37} ${6 + Math.floor(i / 8) * 65})`}>
      <g className={`pop ${i < 25 ? "fa" : "person-out"}`} style={at(i)}>
        <circle cy="10" r="8.5" />
        <path d="M-13 54V35a13 13 0 0 1 26 0v19z" />
      </g>
    </g>
  ));
}

// 328 authorities, five of them the real priorities. Positions are not a map.
function Areas() {
  const five = [46, 115, 187, 236, 311];
  const pos = (i: number) => {
    const r = 7.9 * Math.sqrt(i + 0.5);
    const a = i * 2.39996;
    return [150 + r * Math.cos(a), 165 + r * Math.sin(a)];
  };
  return (
    <>
      {range(328).filter((i) => !five.includes(i)).map((i) => {
        const [x, y] = pos(i);
        return <circle key={i} className="pop fi dim" style={at(i / 9)} cx={x} cy={y} r="3.3" />;
      })}
      {five.map((i, n) => {
        const [x, y] = pos(i);
        return (
          <g key={i} className="pop" style={at(42 + n * 4)}>
            <circle className="fb" cx={x} cy={y} r="20" />
            <circle className="sa pulse" cx={x} cy={y} r="16" strokeWidth="3" />
            <circle className="fa" cx={x} cy={y} r="9.5" />
          </g>
        );
      })}
    </>
  );
}

// Four platforms; the front one has readable type and a visible keyboard focus.
function Windows() {
  return (
    <>
      {[3, 2, 1].map((k) => (
        <g key={k} className="pop" style={at((3 - k) * 5)}>
          <rect className="fb si" x={6 + k * 20} y={106 - k * 32} width="228" height="206" rx="9" strokeWidth="4" />
          <path className="si" d={`M${6 + k * 20} ${128 - k * 32}h228`} strokeWidth="4" />
        </g>
      ))}
      <g className="pop" style={at(16)}>
        <rect className="si" x="6" y="106" width="228" height="206" rx="9" strokeWidth="4" fill="#fbf8f0" />
        <path className="fi" d="M6 132v-17a9 9 0 0 1 9-9h210a9 9 0 0 1 9 9v17z" />
        <circle className="fb" cx="22" cy="119" r="4.5" />
        <circle className="fb" cx="37" cy="119" r="4.5" />
        <circle className="fb" cx="52" cy="119" r="4.5" />
        <text className="fi art-type" x="22" y="206" fontSize="74">Aa</text>
        <path className="si" d="M136 164h78M136 183h78M136 202h50" strokeWidth="8" />
        {[0, 1, 2].map((n) => (
          <rect key={n} className="fi" x={24 + n * 67} y="244" width="54" height="36" rx="6" />
        ))}
        <rect className="sa focus" x="17" y="237" width="68" height="50" rx="11" strokeWidth="6" />
      </g>
      <g className="pop" style={at(30)}>
        <circle className="fa" cx="240" cy="286" r="35" />
        <path d="M224 287l12 12 21-24" fill="none" stroke="#fbf8f0" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

// A silicon wafer with 72% of its chips lit.
function Wafer() {
  const R = 142;
  const dies = range(144)
    .map((i) => ({ x: (i % 12) * 23.5 - 141, y: Math.floor(i / 12) * 23.5 - 141 }))
    .filter((d) => [0, 20.5].every((a) => [0, 20.5].every((b) => Math.hypot(d.x + a, d.y + b) < R - 5)))
    .sort((a, b) => b.y - b.x * 0.45 - (a.y - a.x * 0.45));
  const lit = Math.round(dies.length * 0.72);
  return (
    <g transform="translate(150 165)">
     <g className="spin">
      <circle className="si" r={R} strokeWidth="4" />
      <path className="fb si" d="M-9 141a9 9 0 0 1 18 0" strokeWidth="4" />
      {dies.map((d, i) => (
        <rect key={i} className={`pop ${i < lit ? "fa" : "si dim"}`} style={at(i / 2.6)} x={d.x} y={d.y} width="20.5" height="20.5" rx="2" strokeWidth="1.6" />
      ))}
     </g>
    </g>
  );
}

// One badly designed file topples the four complaints behind it.
function Binders() {
  const tilt = [51, 37, 24, 12, 0];
  return (
    <>
      <path className="si" d="M0 300h300" strokeWidth="5" />
      {[4, 3, 2, 1, 0].map((i) => {
        const x = 12 + i * 57;
        return (
          <g key={i} className="topple" style={at(i, { "--r": `${tilt[i]}deg`, transformOrigin: `${x + 46}px 297px` } as CSSProperties)}>
            <rect className={i ? "fi" : "fa"} x={x} y="112" width="46" height="185" rx="5" stroke="var(--bg)" strokeWidth="4" />
            <rect className={i ? "fb" : "fi"} x={x + 10} y="134" width="26" height="62" rx="2" />
            <path stroke={i ? "var(--ink)" : "var(--accent)"} strokeWidth="4" d={`M${x + 15} 148h16M${x + 15} 160h16M${x + 15} 172h10`} />
            <circle className="fb" cx={x + 23} cy="262" r="10" />
          </g>
        );
      })}
    </>
  );
}

// The 2018 quarterly forecast in crates: one full crate is ten units.
function Crates() {
  const U = 36;
  return [40.4, 47.4, 35.7, 73.3].map((units, q) => {
    const x = 4 + q * 75;
    return (
      <g key={q}>
        {range(Math.ceil(units / 10)).map((n) => {
          const h = Math.min(1, units / 10 - n) * U;
          const y = 290 - n * U - h;
          return (
            <g key={n} className="drop" style={at(q * 3 + n * 2)}>
              <rect className={q === 3 ? "fa" : "fi"} x={x} y={y} width="66" height={Math.max(2, h - 3)} rx="2" />
              {h > 12 && <rect className="fb" x={x + 28} y={y} width="10" height={h - 3} opacity="0.45" />}
            </g>
          );
        })}
        <text className={`${q === 3 ? "fa" : "fi"} art-type`} x={x + 33} y="322" fontSize="24" textAnchor="middle">Q{q + 1}</text>
      </g>
    );
  });
}

// The warehouse, its roof of panels and the battery on its wall.
function Warehouse() {
  const S = 26;
  const iso = (x: number, y: number, z: number) => `${(139 + (x - y) * 0.866 * S).toFixed(1)},${(174 + (x + y) * 0.5 * S - z * S).toFixed(1)}`;
  const H = 1.9;
  const quad = (...p: [number, number, number][]) => p.map((q) => iso(...q)).join(" ");
  return (
    <>
      <g className="sun">
        <circle className="fa" cx="228" cy="56" r="27" />
        <g className="rays">
          {range(12).map((i) => (
            <path key={i} className="sa" d="M228 18v-13" strokeWidth="6" transform={`rotate(${i * 30} 228 56)`} />
          ))}
        </g>
      </g>
      <polygon className="fi" points={quad([0, 5, 0], [6, 5, 0], [6, 5, H], [0, 5, H])} />
      <polygon className="fi" points={quad([6, 0, 0], [6, 5, 0], [6, 5, H], [6, 0, H])} />
      <polygon points={quad([6, 0, 0], [6, 5, 0], [6, 5, H], [6, 0, H])} fill="var(--bg)" opacity="0.3" />
      <polygon className="fb si" points={quad([0, 0, H], [6, 0, H], [6, 5, H], [0, 5, H])} strokeWidth="4" strokeLinejoin="round" />
      {range(20).map((i) => {
        const x = 0.35 + (i % 5) * 1.08;
        const y = 0.35 + Math.floor(i / 5) * 1.1;
        return <polygon key={i} className="pop fa" style={at(8 + i)} points={quad([x, y, H], [x + 0.94, y, H], [x + 0.94, y + 0.96, H], [x, y + 0.96, H])} />;
      })}
      {[0.5, 2.1, 3.7].map((x) => (
        <polygon key={x} className="fb" points={quad([x, 5, 0], [x + 1.1, 5, 0], [x + 1.1, 5, 1.15], [x, 5, 1.15])} />
      ))}
      <polygon className="fb" points={quad([6, 1.1, 0.4], [6, 3.9, 0.4], [6, 3.9, 1.4], [6, 1.1, 1.4])} />
      {range(4).map((i) => (
        <polygon key={i} className="fa cell" style={at(i)} points={quad([6, 3.7 - i * 0.64, 0.55], [6, 3.2 - i * 0.64, 0.55], [6, 3.2 - i * 0.64, 1.25], [6, 3.7 - i * 0.64, 1.25])} />
      ))}
    </>
  );
}

// Outside: the AI's three tidy eight-hour shifts. Inside: what breaks do to them.
function Clock() {
  const arc = (r: number, from: number, to: number) => {
    const p = (h: number) => {
      const a = (h / 24) * Math.PI * 2 - Math.PI / 2;
      return `${(150 + r * Math.cos(a)).toFixed(1)} ${(165 + r * Math.sin(a)).toFixed(1)}`;
    };
    return `M${p(from)}A${r} ${r} 0 ${to - from > 12 ? 1 : 0} 1 ${p(to)}`;
  };
  return (
    <>
      {[6.2, 14.2, 22.2].map((h, i) => (
        <path key={h} className="si draw" pathLength="1" style={at(i)} d={arc(135, h, h + 7.6)} strokeWidth="18" />
      ))}
      {[[6.3, 9.6], [10.4, 13.1], [13.9, 17.2], [18.1, 21.4], [22.2, 25.1], [26, 29.7]].map(([a, b], i) => (
        <path key={a} className="sa draw" pathLength="1" style={at(3 + i)} d={arc(106, a, b)} strokeWidth="20" />
      ))}
      {range(24).map((i) => (
        <path key={i} className="si" d={`M150 ${i % 6 ? 92 : 86}v${i % 6 ? 6 : 14}`} strokeWidth="4" transform={`rotate(${i * 15} 150 165)`} />
      ))}
      <path className="si hand-h" d="M150 165V124" strokeWidth="10" strokeLinecap="round" />
      <path className="sa hand-m" d="M150 165V104" strokeWidth="6" strokeLinecap="round" />
      <circle className="fi" cx="150" cy="165" r="9" />
    </>
  );
}

// Five stakeholder groups, each pulling the same parcel their own way.
function TugOfWar() {
  return (
    <>
      {range(5).map((i) => (
        <g key={i} transform={`rotate(${i * 72} 150 170)`}>
          <path className="sa draw" pathLength="1" style={at(i)} d="M150 170V52" strokeWidth="7" />
          <path className="fa" d="M139 60l11-18 11 18z" />
          <g className="pop" style={at(10 + i * 2)}>
            <circle className="fb si" cx="150" cy="24" r="17" strokeWidth="6" />
            <circle className="fi" cx="150" cy="24" r="6" />
          </g>
        </g>
      ))}
      <g className="tug">
        <path className="fi" d="M150 103l62 33v68l-62 34-62-34v-68z" stroke="var(--bg)" strokeWidth="6" strokeLinejoin="round" />
        <path d="M150 170l62-34v68l-62 34z" fill="var(--bg)" opacity="0.28" />
        <path d="M150 170l-62-34M150 170l62-34M150 170v68" stroke="var(--bg)" strokeWidth="4" fill="none" />
        <path className="fa" d="M112 123l62 33.500v22l14-7.500v-22l-62-33.500z" />
        <path className="fa" d="M98 180l5 2.700v18l-5-2.700zM107 185l8 4.300v18l-8-4.300zM119 191.500l4 2.200v18l-4-2.200zM127 196l7 3.800v18l-7-3.800z" />
      </g>
    </>
  );
}

// A clapperboard that is really a spreadsheet: four critical faults, three high.
function Clapper() {
  const bad = [5, 8, 11, 17];
  const warn = [6, 14, 18];
  const stripes = range(6).map((i) => <path key={i} className="fb" d={`M${24 + i * 50} 0h24l-14 25h-24z`} />);
  return (
    <>
      <g className="clap">
        <rect className="fi" x="8" y="58" width="284" height="25" rx="3" />
        <g transform="translate(0 58)">{stripes}</g>
      </g>
      <rect className="fi" x="8" y="88" width="284" height="25" />
      <g transform="translate(0 88)">{stripes}</g>
      <rect className="fi" x="8" y="118" width="284" height="200" rx="4" />
      {range(20).map((i) => {
        const x = 17 + (i % 5) * 54;
        const y = 127 + Math.floor(i / 5) * 47;
        const b = bad.includes(i);
        const w = warn.includes(i);
        return (
          <g key={i} className={b || w ? "pop" : ""} style={at(6 + i)}>
            <rect x={x} y={y} width="49" height="41" rx="2" className={b ? "fa" : "fb"} opacity={b || w ? 1 : i < 5 ? 0.45 : 0.14} />
            {b && <path d={`M${x + 16} ${y + 12}l17 17m0-17l-17 17`} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />}
            {w && <path className="sa" d={`M${x + 24.500} ${y + 9}v13m0 8v1`} strokeWidth="6" strokeLinecap="round" />}
          </g>
        );
      })}
    </>
  );
}

// The same system runs the whole factory but only the university's back office.
function TwoSectors() {
  return (
    <>
      <g className="pop" style={at(2)}>
        <path className="fa si" d="M14 140V66l56-34v34l56-34v34l56-34v34h26V10h30v56h48v74z" strokeWidth="5" strokeLinejoin="round" />
        {range(5).map((i) => (
          <rect key={i} className="fi" x={34 + i * 50} y="90" width="28" height="22" />
        ))}
      </g>
      <path className="sa dash" d="M150 143v36" strokeWidth="7" />
      <g className="pop" style={at(14)}>
        <path className="fb si" d="M18 232l132-50 132 50z" strokeWidth="5" strokeLinejoin="round" />
        <circle className="si" cx="150" cy="214" r="9" strokeWidth="5" />
        {range(5).map((i) => (
          <rect key={i} className="fb si" x={34 + i * 52} y="236" width="24" height="54" strokeWidth="5" />
        ))}
        <rect className="fa si" x="14" y="292" width="272" height="28" strokeWidth="5" />
      </g>
    </>
  );
}

const art: Record<string, () => ReactNode> = {
  nhs: People,
  census: Areas,
  globaltech: Windows,
  tsmc: Wafer,
  wballoys: Binders,
  madltd: Crates,
  solar: Warehouse,
  mcdonalds: Clock,
  amazon: TugOfWar,
  fixfx: Clapper,
  erp: TwoSectors,
};

export function CaseArt({ id }: { id: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setSeen(true);
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const Art = art[id];
  if (!Art) return null;
  return (
    <svg ref={ref} viewBox="0 0 300 330" className={`case-art ${seen ? "seen" : ""}`} aria-hidden="true">
      <Art />
    </svg>
  );
}
