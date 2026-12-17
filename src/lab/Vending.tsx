import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { colour, skills } from "./data";

// Every pairing below comes from a project where those tools were used together.
const problems: { text: string; caps: string[]; from: string }[] = [
  { text: "We can't predict demand", caps: ["Holt-Winters", "Excel"], from: "Case 06 MAD Ltd" },
  { text: "Everyone wants something different", caps: ["SODA", "MCDA"], from: "Case 09 Amazon" },
  { text: "Waiting lists, and no clear fix", caps: ["CATWOE", "Monte Carlo", "SMAA"], from: "Case 01 NHS" },
  { text: "The same thing keeps going wrong", caps: ["Ishikawa"], from: "Case 05 WB Alloys" },
  { text: "Not everyone can use our site", caps: ["WCAG 2.2", "Ishikawa", "MCDA"], from: "Case 03 GlobalTech" },
  { text: "Is this release safe to ship?", caps: ["UAT", "RTM", "Release"], from: "Accenture" },
];
const code = (i: number) => "ABCDE"[Math.floor(i / 6)] + ((i % 6) + 1);

export function Vending() {
  const glass = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [out, setOut] = useState<number[]>([]);
  const [drop, setDrop] = useState<Record<number, number>>({});
  const [order, setOrder] = useState<{ title: string; items: number[]; from: string; n: number } | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const vend = (items: number[], title: string, from: string) => {
    if (busy) return;
    setBusy(true);
    setOrder(null);
    setOut([]);
    const floor = glass.current!.getBoundingClientRect().bottom;
    const d: Record<number, number> = {};
    items.forEach((i) => {
      d[i] = floor - glass.current!.querySelector(`[data-i="${i}"]`)!.getBoundingClientRect().top + 20;
    });
    setDrop(d);
    items.forEach((i, n) => timers.current.push(window.setTimeout(() => setOut((o) => [...o, i]), 60 + n * 420)));
    timers.current.push(
      window.setTimeout(() => {
        setOrder({ title, items, from, n: Date.now() });
        setBusy(false);
      }, 1250 + items.length * 420),
    );
  };

  return (
    <section id="c" className="lab-sec vm-sec">
      <div className="vm-copy">
        <header className="lab-head">
          <p className="mono-tag">C · THE VENDING MACHINE</p>
          <h2>What's the problem?</h2>
          <p>Pick one and the machine drops the tools I used on it. Or press any item to buy it on its own.</p>
        </header>
        <div className="vm-problems">
          {problems.map((p) => (
            <button
              type="button"
              key={p.text}
              disabled={busy}
              aria-pressed={order?.title === p.text}
              onClick={() => vend(p.caps.map((c) => skills.findIndex((s) => s.cap === c)), p.text, p.from)}
            >
              {p.text}
            </button>
          ))}
        </div>
        <div className="vm-slot" aria-live="polite">
          <div className="vm-printer" />
          {order && (
            <div className="vm-receipt" key={order.n}>
              <b>{order.title}</b>
              <ul>
                {order.items.map((i) => (
                  <li key={i}>
                    <span>{code(i)}</span>
                    {skills[i].name}
                  </li>
                ))}
              </ul>
              <p>
                <span>USED IN</span>
                {order.from}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="vm">
        <div className="vm-sign">
          TOOLS<small>27 kinds, all tested on real work</small>
        </div>
        <div className="vm-glass" ref={glass}>
          {[0, 1, 2, 3, 4].map((r) => (
            <div className="vm-shelf" key={r}>
              {skills.slice(r * 6, r * 6 + 6).map((s) => (
                <button
                  type="button"
                  key={s.cap}
                  data-i={s.i}
                  className={`item ${s.cat} ${out.includes(s.i) ? "out" : ""}`}
                  style={{ "--c": colour[s.cat], "--dy": `${drop[s.i] ?? 0}px`, "--rot": `${(s.i % 2 ? 1 : -1) * (50 + s.i * 4)}deg` } as CSSProperties}
                  disabled={busy}
                  aria-label={`${code(s.i)}: ${s.name}`}
                  onClick={() => vend([s.i], s.name, s.usedIn)}
                >
                  <span className="pack">
                    <b>{s.cap}</b>
                  </span>
                  <span className="coil" />
                  <span className="tag">{code(s.i)}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className={`vm-hatch ${order ? "full" : ""}`}>
          <div>
            {order?.items.map((i) => (
              <span key={i} style={{ background: colour[skills[i].cat] }}>
                {skills[i].cap}
              </span>
            ))}
          </div>
          <small>PUSH</small>
        </div>
      </div>
    </section>
  );
}
