import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useVisible } from "../../hooks/useVisible";

// The Accenture job as a machine: requirements go in, get tested, and ship or
// come back as defects. Its whole state is a function of one number, t, so
// turning the wheel backwards really does retrace every step.
//
// The totals and the two stories come from the Accenture entry in
// data/profile.ts. The other items on the belt carry no names or numbers,
// because they only illustrate the flow.

type Story = { mark: string; name: string; leg: number; text: string };
const stories: Record<number, Story> = {
  2: {
    mark: "£",
    name: "The price mismatch",
    leg: 2,
    text: "It was logged as an interface fault. I traced it with SQL, and the real cause was the data.",
  },
  5: {
    mark: "ƒ",
    name: "The missing formula",
    leg: 1,
    text: "An updated formula never reached testing. The numbers didn't match and the release slipped. So now I make sure changes reach everyone.",
  },
};
const COUNT = 8;
const totals = [
  { after: 1, big: "200+", small: "test cases written" },
  { after: 3, big: "60+", small: "defects closed" },
  { after: 5, big: "~30%", small: "quicker approvals" },
  { after: 7, big: "15", small: "releases in a row" },
];

const BEAT = 1.6, MOVE = 0.9; // the belt moves, then rests while the stations work
const X = [130, 430, 730, 1010];
const BELT = 300, TOP = BELT - 24;
const END = (COUNT + 3) * BEAT + 0.7;
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const ease = (n: number) => n * n * (3 - 2 * n);

const rest = Array.from({ length: COUNT }, (_, i) => {
  const bad = i in stories;
  const n = Array.from({ length: i }, (_, k) => k).filter((k) => k in stories === bad).length;
  return { x: (bad ? 1092 : 856) + (n % 3) * 52, y: n > 2 ? 503 : 554 };
});

function place(i: number, t: number) {
  const s = t - i * BEAT;
  if (s < 0) {
    const q = i - t / BEAT; // waiting in the hopper
    return { x: 130 + (Math.ceil(q) % 2 ? -20 : 20) * clamp(q), y: 168 - q * 23, leg: -1, hold: false };
  }
  if (s < 0.5) return { x: 130, y: 168 + (TOP - 168) * (s / 0.5) ** 2, leg: 0, hold: false };
  const leg = Math.min(3, Math.floor(s / BEAT)), into = s - leg * BEAT;
  if (leg < 3) {
    const m = ease(clamp((into - (BEAT - MOVE)) / MOVE));
    return { x: X[leg] + (X[leg + 1] - X[leg]) * m, y: TOP, leg, hold: m === 0 };
  }
  const f = clamp((into - 0.15) / 0.6), r = rest[i];
  return { x: X[3] + (r.x - X[3]) * ease(f), y: TOP + (r.y - TOP) * f * f, leg: 3, hold: f < 1 };
}

export function ReleaseMachine() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const seen = useVisible(root, 0.25);
  const [t, setT] = useState(0);
  const [auto, setAuto] = useState(true);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 800);
  const goal = useRef<number | null>(null);

  useEffect(() => {
    const f = () => setNarrow(window.innerWidth < 800);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  useEffect(() => {
    if (reduced) return setT(END);
    if (!seen) return;
    let raf = 0, prev = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = clamp((now - prev) / 1000, 0, 0.05);
      prev = now;
      const to = goal.current;
      if (to !== null)
        setT((v) => {
          const step = dt * 5;
          if (Math.abs(to - v) > step) return v + Math.sign(to - v) * step;
          goal.current = null;
          return to;
        });
      else if (auto) setT((v) => Math.min(END, v + dt * 1.15));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [seen, auto, reduced]);

  const turn = useCallback((d: number) => {
    goal.current = null;
    setAuto(false);
    setT((v) => clamp(v + d, 0, END));
  }, []);
  const trace = (i: number) => {
    setAuto(false);
    const to = (i + stories[i].leg) * BEAT + 0.35;
    if (reduced) setT(to);
    else goal.current = to;
  };
  const replay = () => {
    goal.current = null;
    setT(0);
    setAuto(true);
  };

  const spots = Array.from({ length: COUNT }, (_, i) => place(i, t));
  const at = (leg: number) => spots.findIndex((s) => s.leg === leg && (leg < 3 || s.hold));
  const define = at(1), test = at(2), gate = at(3);
  const bad = (i: number) => i in stories;
  const done = t >= END - 0.01;
  const beats = t / BEAT;
  const belt = (Math.floor(beats) + ease(clamp(((beats % 1) * BEAT - (BEAT - MOVE)) / MOVE))) * 300;
  const press = test >= 0 && spots[test].hold ? Math.sin(clamp((t % BEAT) / (BEAT - MOVE)) * Math.PI) * 24 : 0;
  // What went wrong only shows once the visitor is the one doing the tracing.
  const found = auto ? undefined : [define, test].find((i) => bad(i) && spots[i].leg === stories[i].leg && spots[i].hold);
  const slow = !auto && bad(define) && stories[define].leg === 1;
  const wrong = !auto && bad(test) && stories[test].leg === 2;
  const moving = spots.filter((s) => s.leg >= 0 && (s.leg < 3 || s.hold)).map((s) => s.x);
  const focus = found !== undefined ? spots[found].x : done ? 1200 : Math.max(130, ...moving);
  const printed = totals.map((p) => ease(clamp((t - (p.after + 3) * BEAT - 0.8) / 0.5)));
  const paper = 36 + printed.reduce((a, b) => a + b, 0) * 80;

  return (
    <div ref={root} className="rm">
      <header className="rm-head">
        <h3>What it took to get past me</h3>
        <p>
          At Accenture I stood between the requirement and the release. Watch the work go through, then turn the wheel back and
          trace a defect to where it started.
        </p>
      </header>
      <p className="sr-only">
        An illustration of the testing work: requirements are given acceptance criteria, tested, and either shipped or sent back
        as defects. Totals: {totals.map((p) => `${p.big.replace("~", "about ")} ${p.small}`).join(", ")}.
      </p>
      <div className="rm-stage">
        <svg className="rm-rig" viewBox={narrow ? `${clamp(focus, 225, 1175) - 225} -40 450 640` : "0 -40 1400 640"} aria-hidden="true">
          {/* hopper */}
          <path d="M60 -32V96L104 190V214H156V190L200 96V-32" fill="#fffaf0" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
          {/* belt */}
          <path d="M180 346V584M150 584H210M790 346V584M760 584H812" stroke="#1d1d1c" strokeWidth="12" />
          <rect x="70" y={BELT} width="968" height="46" rx="23" fill="#1d1d1c" />
          <line x1="92" x2="1016" y1={BELT + 8} y2={BELT + 8} stroke="#efc650" strokeWidth="5" strokeDasharray="26 24" strokeDashoffset={-belt} />
          {[93, 280, 467, 654, 841, 1015].map((x) => (
            <g key={x} transform={`rotate(${belt * 2.4} ${x} ${BELT + 25})`}>
              <circle cx={x} cy={BELT + 25} r="13" fill="#ebe6dd" />
              <path d={`M${x - 9} ${BELT + 25}h18M${x} ${BELT + 16}v18`} stroke="#1d1d1c" strokeWidth="3" />
            </g>
          ))}
          {/* the trail a traced defect leaves behind it */}
          {found !== undefined && (
            <path d={`M${rest[found].x} ${rest[found].y}Q${X[3]} 420 ${X[3]} ${TOP}H${spots[found].x + 32}`} className="rm-trail" />
          )}

          {spots.map((s, i) => {
            const judged = s.leg >= 3 || (s.leg === 2 && s.x > X[2] + 8);
            const fill = judged ? (bad(i) ? "#d6532b" : "#9db39a") : "#efc650";
            const home = s.leg === 3 && !s.hold;
            return (
              <g key={i} transform={`translate(${s.x} ${s.y})`} className={home && bad(i) ? "rm-item pick" : "rm-item"} onClick={home && bad(i) ? () => trace(i) : undefined}>
                <circle r="25" fill={fill} stroke="#111110" strokeWidth="4" />
                {bad(i) ? (
                  <text y="9" textAnchor="middle" fill={judged ? "#fff6ea" : "#111110"}>{stories[i].mark}</text>
                ) : judged ? (
                  <path d="M-10 1L-3 9L11 -8" fill="none" stroke="#111110" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <path d="M-10 -7H10M-10 1H10M-10 9H3" stroke="#111110" strokeWidth="3.5" strokeLinecap="round" />
                )}
              </g>
            );
          })}

          {/* define */}
          <path d="M318 60H542V214H318Z" fill="#1f3352" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
          <path d="M340 214V300M520 214V300" stroke="#111110" strokeWidth="10" />
          <text x="430" y="92" className="rm-name" fill="#f1e9d8">DEFINE</text>
          <rect x="336" y="106" width="188" height="62" rx="6" fill="#0e0e0d" />
          <text x="348" y="131" className="rm-lcd" fill="#b9d8a8">{define < 0 ? "REQUIREMENT" : slow ? "NEW FORMULA" : "REQUIREMENT"}</text>
          <text x="348" y="156" className="rm-lcd" fill={slow ? "#ff8a5c" : "#b9d8a8"}>{define < 0 ? "--" : slow ? "QA TOLD? NO" : "+ CRITERIA"}</text>
          <circle cx="500" cy="137" r="12" fill={define < 0 ? "#3a3a36" : slow ? "#ff5a2b" : "#8fe07c"} />
          <text x="430" y="196" className="rm-note" fill="#f1e9d8">{define < 0 ? "WAITING" : slow ? "CHANGE NOT SHARED" : "READY TO TEST"}</text>
          {/* test */}
          <path d="M618 60H842V190H618Z" fill="#9db39a" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
          <path d="M640 190V300M820 190V300" stroke="#111110" strokeWidth="10" />
          <text x="690" y="92" className="rm-name" fill="#111110">TEST</text>
          <rect x="636" y="106" width="188" height="62" rx="6" fill="#0e0e0d" />
          <text x="648" y="131" className="rm-lcd" fill="#b9d8a8">{wrong ? "LOG: INTERFACE" : "RESULT"}</text>
          <text x="648" y="157" className="rm-lcd big" fill={bad(test) ? "#ff8a5c" : "#b9d8a8"}>{test < 0 ? "--" : wrong ? "SQL: DATA" : bad(test) ? "NO MATCH" : "MATCH"}</text>
          <g transform={`rotate(${belt * 1.2} 836 62)`}>
            {[0, 45, 90, 135].map((a) => <rect key={a} x="792" y="55" width="88" height="14" rx="3" fill="#111110" transform={`rotate(${a} 836 62)`} />)}
            <circle cx="836" cy="62" r="33" fill="#efc650" stroke="#111110" strokeWidth="5" />
            <circle cx="836" cy="62" r="9" fill="#111110" />
          </g>
          <path d={`M722 190h16v${14 + press}h26v14h-68v-14h26z`} fill="#111110" />
          {/* accept */}
          <path d="M918 92H1106V214H918Z" fill="#d6532b" stroke="#111110" strokeWidth="5" strokeLinejoin="round" />
          <path d="M940 214V300" stroke="#111110" strokeWidth="10" />
          <text x="1012" y="124" className="rm-name" fill="#fff6ea">ACCEPT?</text>
          <rect x="934" y="138" width="156" height="58" rx="6" fill="#0e0e0d" />
          <text x="1012" y="175" className="rm-lcd big mid" fill={bad(gate) ? "#ff8a5c" : "#b9d8a8"}>{gate < 0 ? "--" : bad(gate) ? "SEND BACK" : "SHIP IT"}</text>
          <path d="M1012 424V372" stroke="#111110" strokeWidth="9" strokeLinecap="round" transform={`rotate(${gate < 0 ? 0 : bad(gate) ? -38 : 38} 1012 424)`} />
          {/* bins */}
          <path d="M820 440V584H996V440M1028 440V584H1208V440" fill="none" stroke="#111110" strokeWidth="6" strokeLinejoin="round" />
          <text x="908" y="468" className="rm-name" fill="#111110">SHIPPED</text>
          <text x="1118" y="468" className="rm-name" fill="#a93a18">DEFECTS</text>
          {/* receipt */}
          <svg x="1160" y="66" width="230" height={paper} overflow="hidden">
            <g transform={`translate(0 ${paper - 400})`}>
              <path d={`M12 0H218V392${"l-10.3 8l-10.3 -8".repeat(10)}Z`} fill="#fffdf6" stroke="#111110" strokeWidth="2.5" />
            </g>
            {totals.map((p, i) => {
              const y = printed.slice(i).reduce((a, b) => a + b, 0) * 80;
              return printed[i] > 0 ? (
                <g key={p.big} transform={`translate(30 ${y - 68})`}>
                  <text y="48" className="rm-big">{p.big}</text>
                  <text y="72" className="rm-small">{p.small}</text>
                </g>
              ) : null;
            })}
          </svg>
          <rect x="1146" y="30" width="248" height="46" rx="8" fill="#1d1d1c" />
          <text x="1270" y="60" className="rm-name" fill="#f1e9d8">THE RESULT</text>
        </svg>

        <Wheel t={t} turn={turn} />
        <div className="rm-tip">
          <p aria-live="polite">
            {found !== undefined ? (
              <><b>{stories[found].name}</b>{stories[found].text}</>
            ) : done ? (
              <><b>Now trace one back.</b>Turn the wheel left, or pick a true story.</>
            ) : auto ? (
              <><b>Running.</b>Grab the wheel to take over.</>
            ) : (
              <><b>You have the wheel.</b>Left rewinds, right runs.</>
            )}
          </p>
          <div className="rm-picks">
            {Object.entries(stories).map(([i, s]) => (
              <button key={i} type="button" onClick={() => trace(+i)} aria-pressed={found === +i}>
                <i aria-hidden="true">{s.mark}</i> {s.name}
              </button>
            ))}
            {!auto && !reduced && <button type="button" className="quiet" onClick={replay}>Run again</button>}
          </div>
        </div>
      </div>
      <p className="rm-foot">The machine is an illustration. The totals and both stories are real.</p>
    </div>
  );
}

function Wheel({ t, turn }: { t: number; turn: (d: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<number | null>(null);
  const angle = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
  };
  const release = () => {
    last.current = null;
  };
  return (
    <div
      ref={ref}
      className="rm-wheel"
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
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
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
