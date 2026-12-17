import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useVisible } from "../../hooks/useVisible";
import { deals, gain, gbp, low, pct } from "./data";

// A machine whose whole state is a function of one number, t. That is what lets
// the visitor crank it backwards: every deal really does retrace its route.

const BEAT = 1.6, MOVE = 0.9; // the belt moves, then rests while stations work
const X = [130, 430, 730, 1010];
const BELT = 300;
const END = (deals.length + 3) * BEAT + 0.7;
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const ease = (n: number) => n * n * (3 - 2 * n);

// Where each deal comes to rest in its bin.
const rest = deals.map((d, i) => {
  const n = deals.slice(0, i).filter((o) => o.low === d.low).length;
  return { x: (d.low ? 1066 : 856) + (n % 3) * 52 + (n > 2 ? 26 : 0), y: n > 2 ? 506 : 552 };
});

function place(i: number, t: number) {
  const s = t - i * BEAT;
  if (s < 0) {
    const q = Math.min(i - t / BEAT, 8); // waiting in the hopper
    return { x: 130 + (Math.ceil(q) % 2 ? -20 : 20) * clamp(q), y: 168 - q * 23, leg: -1, hold: 0 };
  }
  if (s < 0.5) return { x: 130, y: 170 + (BELT - 24 - 170) * (s / 0.5) ** 2, leg: 0, hold: 0 };
  const b = s / BEAT, leg = Math.min(3, Math.floor(b)), into = s - leg * BEAT;
  if (leg < 3) {
    const m = ease(clamp((into - (BEAT - MOVE)) / MOVE));
    return { x: X[leg] + (X[leg + 1] - X[leg]) * m, y: BELT - 24, leg, hold: m > 0 ? 0 : 1 };
  }
  const f = clamp((into - 0.15) / 0.6), r = rest[i];
  return { x: X[3] + (r.x - X[3]) * ease(f), y: BELT - 24 + (r.y - BELT + 24) * f * f, leg: 3, hold: f < 1 ? 1 : 0 };
}

export function Machine() {
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const seen = useVisible(root, 0.2);
  const [t, setT] = useState(0);
  const [auto, setAuto] = useState(true);
  const [narrow, setNarrow] = useState(innerWidth < 800);
  const goal = useRef<number | null>(null);

  useEffect(() => {
    const f = () => setNarrow(innerWidth < 800);
    addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, []);

  useEffect(() => {
    if (reduced) return setT(END);
    if (!seen) return;
    let raf = 0, prev = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (goal.current !== null) {
        const g = goal.current;
        setT((v) => {
          const step = dt * 5;
          if (Math.abs(g - v) <= step) {
            goal.current = null;
            return g;
          }
          return v + Math.sign(g - v) * step;
        });
      } else if (auto) setT((v) => Math.min(END, v + dt * 1.15));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [seen, auto, reduced]);

  const turn = useCallback((d: number) => {
    goal.current = null;
    setAuto(false);
    setT((v) => clamp(v + d, 0, END));
  }, []);
  // Run back to the moment this deal was being reconciled.
  const trace = (i: number) => {
    setAuto(false);
    const to = (i + 1) * BEAT + 0.35;
    if (reduced) setT(to);
    else goal.current = to;
  };

  const spots = deals.map((_, i) => place(i, t));
  const atLeg = (leg: number) => spots.findIndex((s) => s.leg === leg && s.hold === 1);
  const shown = (leg: number) => {
    const i = spots.findIndex((s) => s.leg === leg);
    return i < 0 ? null : deals[i];
  };
  const rec = shown(1), mod = shown(2);
  const gateIdx = atLeg(3), gate = gateIdx < 0 ? null : deals[gateIdx];
  const printed = deals.filter((d, i) => d.low && t > (i + 3) * BEAT + 0.7);
  const done = t >= END - 0.01;
  const beats = t / BEAT, belt = (Math.floor(beats) + ease(clamp(((beats % 1) * BEAT - (BEAT - MOVE)) / MOVE))) * 300;
  const press = atLeg(2) >= 0 ? Math.sin(clamp(((t % BEAT) / (BEAT - MOVE))) * Math.PI) * 26 : 0;
  const follow = clamp(Math.max(...spots.filter((s) => s.leg >= 0 && (s.leg < 3 || s.hold)).map((s) => s.x), done ? 1200 : 130), 235, 1165);
  const paper = 84 + printed.length * 62 + (done ? 92 : 0);

  return (
    <section ref={root} className="em" aria-labelledby="em-title">
      <header className="em-head">
        <h2 id="em-title">Behind every recommendation, a model you can audit.</h2>
        <p>Watch eight deals become one decision. Then turn the wheel backwards and see where it came from.</p>
      </header>

      <svg className="em-rig" viewBox={narrow ? `${follow - 225} -40 450 640` : "0 -40 1400 640"} aria-hidden="true">
        {/* hopper */}
        <path d="M60 -32 V96 L104 190 V214 H156 V190 L200 96 V-32" fill="#fffaf0" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
        {/* belt */}
        <rect x="70" y={BELT} width="968" height="46" rx="23" fill="#1d1d1c" />
        <line x1="92" x2="1016" y1={BELT + 8} y2={BELT + 8} stroke="#efc650" strokeWidth="5" strokeDasharray="26 24" strokeDashoffset={-belt} />
        {[93, 280, 467, 654, 841, 1015].map((x) => (
          <g key={x} transform={`rotate(${belt * 2.4} ${x} ${BELT + 25})`}>
            <circle cx={x} cy={BELT + 25} r="13" fill="#ebe6dd" />
            <path d={`M${x - 9} ${BELT + 25}h18M${x} ${BELT + 16}v18`} stroke="#1d1d1c" strokeWidth="3" />
          </g>
        ))}
        <path d="M180 346V584M150 584H210M790 346V584M760 584H812" stroke="#1d1d1c" strokeWidth="12" />

        {/* deals */}
        {deals.map((d, i) => {
          const s = spots[i];
          const c = s.leg >= 3 || (s.leg === 2 && s.x > 740) ? (d.low ? "#d6532b" : "#9db39a") : "#efc650";
          const hop = s.leg === 3 && !s.hold;
          return (
            <g key={d.id} transform={`translate(${s.x} ${s.y})`} className={hop ? "em-deal pick" : "em-deal"} onClick={hop ? () => trace(i) : undefined}>
              <circle r="25" fill={c} stroke="#111110" strokeWidth="4" />
              <text y="5" textAnchor="middle" fill={d.low && c === "#d6532b" ? "#fff6ea" : "#111110"}>{d.id}</text>
            </g>
          );
        })}

        {/* reconcile */}
        <g>
          <path d="M318 60H542V214H318Z" fill="#1f3352" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
          <path d="M340 214V300M520 214V300" stroke="#111110" strokeWidth="10" />
          <text x="430" y="92" className="em-name" fill="#f1e9d8">RECONCILE</text>
          <rect x="336" y="106" width="188" height="62" rx="6" fill="#0e0e0d" />
          <text x="350" y="131" className="em-lcd" fill={rec?.clash ? "#ff8a5c" : "#b9d8a8"}>CRM  {rec ? rec.crm.toFixed(2) : "--.--"}</text>
          <text x="350" y="156" className="em-lcd" fill="#b9d8a8">BILL {rec ? rec.billing.toFixed(2) : "--.--"}</text>
          <circle cx="500" cy="137" r="13" fill={rec ? (rec.clash ? "#ff5a2b" : "#8fe07c") : "#3a3a36"} />
          <text x="430" y="196" className="em-note" fill="#f1e9d8">{rec ? (rec.clash ? "NO MATCH: USE BILLING" : "MATCH") : "WAITING"}</text>
        </g>
        {/* model */}
        <g>
          <path d="M618 60H842V190H618Z" fill="#9db39a" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
          <path d="M640 190V300M820 190V300" stroke="#111110" strokeWidth="10" />
          <text x="690" y="92" className="em-name" fill="#111110">MODEL</text>
          <rect x="636" y="106" width="188" height="62" rx="6" fill="#0e0e0d" />
          <text x="650" y="131" className="em-lcd" fill="#b9d8a8">MARGIN</text>
          <text x="650" y="156" className="em-lcd big" fill={mod?.low ? "#ff8a5c" : "#b9d8a8"}>{mod ? pct(mod.margin) : "--.-%"}</text>
          <g transform={`rotate(${belt * 1.2} 836 62)`}>
            {[0, 45, 90, 135].map((a) => <rect key={a} x="792" y="55" width="88" height="14" rx="3" fill="#111110" transform={`rotate(${a} 836 62)`} />)}
            <circle cx="836" cy="62" r="33" fill="#efc650" stroke="#111110" strokeWidth="5" />
            <circle cx="836" cy="62" r="9" fill="#111110" />
          </g>
          <path d={`M722 190h16v${14 + press}h26v14h-68v-14h26z`} fill="#111110" />
        </g>
        {/* decide */}
        <g>
          <path d="M918 92H1106V214H918Z" fill="#d6532b" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
          <path d="M940 214V300" stroke="#111110" strokeWidth="10" />
          <text x="1012" y="124" className="em-name" fill="#fff6ea">DECIDE</text>
          <rect x="934" y="138" width="156" height="58" rx="6" fill="#0e0e0d" />
          <text x="1012" y="162" className="em-lcd mid" fill="#b9d8a8">{gate ? `${pct(gate.margin)} ${gate.low ? "<" : ">"} 10%` : "FLOOR 10%"}</text>
          <text x="1012" y="186" className="em-lcd mid" fill={gate?.low ? "#ff8a5c" : "#b9d8a8"}>{gate ? (gate.low ? "REPRICE" : "KEEP") : "--"}</text>
          <path d="M1012 424L1012 372" stroke="#111110" strokeWidth="9" strokeLinecap="round" transform={`rotate(${gate ? (gate.low ? -38 : 38) : 0} 1012 424)`} />
        </g>
        {/* bins */}
        <path d="M820 440V584H996V440" fill="none" stroke="#111110" strokeWidth="6" strokeLinejoin="round" />
        <path d="M1028 440V584H1208V440" fill="none" stroke="#111110" strokeWidth="6" strokeLinejoin="round" />
        <text x="908" y="470" className="em-name" fill="#111110">KEEP</text>
        <text x="1118" y="470" className="em-name" fill="#b23c17">REPRICE</text>
        {/* receipt */}
        <svg x="1160" y="64" width="230" height={paper} overflow="hidden">
          <g transform={`translate(0 ${paper - 400})`}>
            <path d={`M12 0H218V392${"l-10.3 8l-10.3 -8".repeat(10)}Z`} fill="#fffdf6" stroke="#111110" strokeWidth="2.5" />
            <g className="em-slip">
              {done && (
                <>
                  <text x="26" y="84" fontWeight="700">REPRICE {low.length} DEALS</text>
                  <text x="26" y="118" className="sum">+£{gbp(gain)}</text>
                  <text x="26" y="142">if volumes hold</text>
                </>
              )}
              {[...printed].reverse().map((d, k) => (
                <g key={d.id} transform={`translate(0 ${(done ? 178 : 270 - (printed.length - 1) * 0) + (done ? k * 62 : k * 62 - (printed.length - 1) * 62 + 62)})`}>
                  <text x="26" y="0" fontWeight="700">{d.id} {d.region}</text>
                  <text x="26" y="24">{d.billing.toFixed(2)} → {d.target.toFixed(2)}</text>
                </g>
              ))}
            </g>
          </g>
        </svg>
        <rect x="1146" y="30" width="248" height="46" rx="8" fill="#1d1d1c" />
        <text x="1270" y="60" className="em-name" fill="#f1e9d8">THE DECISION</text>
      </svg>

      <Wheel t={t} turn={turn} />
      <p className="em-tip" aria-live="polite">
        {done ? <><b>Now audit it.</b> Turn the wheel backwards, or click an orange deal to trace it.</> : auto ? <><b>Running.</b> Grab the wheel to take over.</> : rec?.clash ? <><b>Found it.</b> The CRM has two digits swapped. At 14.60 this deal would have passed.</> : <><b>You have the wheel.</b> Turn left for rewind, right to run.</>}
      </p>
    </section>
  );
}

function Wheel({ t, turn }: { t: number; turn: (d: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<number | null>(null);
  const angle = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
  };
  return (
    <div
      ref={ref}
      className="em-wheel"
      role="slider"
      tabIndex={0}
      aria-label="Run the machine forwards or backwards"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((t / END) * 100)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        last.current = angle(e);
        turn(0);
      }}
      onPointerMove={(e) => {
        if (last.current === null) return;
        const a = angle(e);
        let d = a - last.current;
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        last.current = a;
        turn((d / (2 * Math.PI)) * 4);
      }}
      onPointerUp={() => (last.current = null)}
      onPointerCancel={() => (last.current = null)}
      onKeyDown={(e) => {
        const d = { ArrowRight: 0.4, ArrowUp: 0.4, ArrowLeft: -0.4, ArrowDown: -0.4, Home: -END, End: END }[e.key];
        if (d === undefined) return;
        e.preventDefault();
        turn(d);
      }}
    >
      <svg viewBox="-110 -110 220 220" aria-hidden="true">
        <g transform={`rotate(${(t / 4) * 360})`}>
          <circle r="84" fill="none" stroke="#111110" strokeWidth="24" />
          <circle r="84" fill="none" stroke="#d6532b" strokeWidth="14" />
          {[0, 60, 120].map((a) => <path key={a} d="M-76 0H76" stroke="#111110" strokeWidth="12" transform={`rotate(${a})`} />)}
          <circle r="22" fill="#efc650" stroke="#111110" strokeWidth="6" />
          <circle cy="-84" r="19" fill="#fff6ea" stroke="#111110" strokeWidth="6" />
        </g>
      </svg>
    </div>
  );
}
