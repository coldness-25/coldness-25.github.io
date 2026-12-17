import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { rows, toolkitCats as cats, type ToolkitCat as Cat } from "../../data/toolkit";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

// A 3D keyboard where every keycap is a skill. It "types" on its own; any key
// can be pressed to read what it is and where it was used. Wording comes from
// the skills catalogue in profile.ts.

const flat = rows.flat();
// A fixed, scattered typing order so it looks like real typing, not a sweep.
const order = flat.map((_, i) => (i * 11) % flat.length);

export function Toolkit() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [pressed, setPressed] = useState<number | null>(null);
  const resume = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((seen) => setVisible(seen[seen.length - 1].isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = picked === null && visible && !reduced;
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => setStep((s) => s + 1), 1500);
    return () => window.clearInterval(id);
  }, [auto]);

  const current = picked ?? order[step % order.length];

  // Flash the key down briefly every time the current key changes.
  useEffect(() => {
    setPressed(current);
    const t = window.setTimeout(() => setPressed(null), 220);
    return () => window.clearTimeout(t);
  }, [current, step]);

  useEffect(() => () => window.clearTimeout(resume.current), []);

  const choose = (i: number) => {
    setPicked(i);
    setPressed(i);
    window.setTimeout(() => setPressed(null), 220);
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => setPicked(null), 7000);
  };

  const k = flat[current];
  let idx = -1;

  return (
    <section ref={ref} className="toolkit" aria-labelledby="toolkit-title">
      <div className="toolkit-copy">
        <p className="mono-tag">THE TOOLKIT</p>
        <h2 id="toolkit-title">Twenty-seven keys I reach for.</h2>
        <p className="toolkit-sub">Press any key to see where I've used it.</p>

        <div className={`readout cat-${k.cat}`} aria-live="polite">
          <div className="readout-top">
            <span>KEY {String(current + 1).padStart(2, "0")} / {flat.length}</span>
            <span className="readout-cat">{cats[k.cat]}</span>
          </div>
          <p className="readout-name" key={k.name}>
            {k.name}
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="readout-used">
            <span>USED IN</span> {k.usedIn}
          </p>
        </div>

        <ul className="toolkit-legend" aria-label="Key colours">
          {(Object.keys(cats) as Cat[]).map((c) => (
            <li key={c}>
              <i className={`sw cat-${c}`} />
              {cats[c]}
            </li>
          ))}
        </ul>
      </div>

      <div className="kb-stage">
        <div className="kb">
          <div className="kb-top" aria-hidden="true">
            <span className="kb-brand">PY · MODEL 27</span>
            <span className="kb-leds">
              <i className={auto ? "on" : ""} />
              <i className="on" />
              <i />
            </span>
          </div>
          {rows.map((row, r) => (
            <div key={r} className={`kb-row r${r}`}>
              {row.map((key) => {
                idx += 1;
                const i = idx;
                return (
                  <button
                    type="button"
                    key={key.cap}
                    className={`key cat-${key.cat} ${i === current ? "is-current" : ""} ${i === pressed ? "is-down" : ""}`}
                    style={{ "--w": key.w ?? 1 } as CSSProperties}
                    onClick={() => choose(i)}
                    onMouseEnter={() => choose(i)}
                    onFocus={() => choose(i)}
                    aria-label={`${key.name}. Used in ${key.usedIn}`}
                  >
                    <span className="key-cap">{key.cap}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="kb-shadow" aria-hidden="true" />
      </div>
    </section>
  );
}
