import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useVisible } from "../../hooks/useVisible";
import { deals, gain, gbp, low, pct } from "./data";

// The workbook pulled apart into its four layers, with each deal as one thread
// running through all of them.

const ROW = 40, HEAD = 92, SW = 330, SH = HEAD + ROW * 8 + 16;
const titles = [["01", "Pull", "CRM and billing"], ["02", "Reconcile", "One agreed price"], ["03", "Model", "Margin against a 10% floor"], ["04", "Decide", "What to do about it"]];

export function Thread() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const seen = useVisible(root, 0.12);
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(0);
  const [yaw, setYaw] = useState(0);
  const [pick, setPick] = useState(0);
  const [held, setHeld] = useState(false);
  const [size, setSize] = useState({ w: 1300, h: 560 });
  const drag = useRef<number | null>(null);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(stage.current!);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (reduced) return setOpen(1);
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const u = Math.min(1, Math.max(0, (now - t0 - 500) / 1500));
      setOpen(1 - (1 - u) ** 4);
      if (u < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced]);
  useEffect(() => {
    if (!seen || held || reduced) return;
    const order = [0, 5, 3, 6];
    const id = setInterval(() => setPick((p) => order[(order.indexOf(p) + 1) % order.length]), 3600);
    return () => clearInterval(id);
  }, [seen, held, reduced]);

  const tall = size.w < 800;
  const a = (tall ? 0.16 : 0.5) + yaw;
  const cos = Math.cos(a), skew = -Math.sin(a) * 0.34;
  const base = tall ? Math.min(1, (size.w - 40) / (SW * cos)) * 0.94 : Math.min(1.16, size.w / 1330, size.h / 540);
  const sheets = [0, 1, 2, 3].map((k) => {
    const s = base * (tall ? 1 : 0.88 + k * 0.07 * open);
    const gap = tall ? 0 : (size.w - SW * cos * base) / 3.15;
    const cx = size.w / 2 + (tall ? 0 : (k - 1.5) * (gap * open + 9 * (1 - open)));
    const cy = tall ? size.h * (0.125 + k * 0.25) * open + (size.h / 2) * (1 - open) : size.h / 2 + (1.5 - k) * 10;
    const m = [s * cos, s * skew, 0, s] as const;
    return { m, x: cx - (SW / 2) * m[0], y: cy - (SW / 2) * m[1] - (SH / 2) * s };
  });
  const at = (k: number, x: number, y: number) => {
    const { m, x: ox, y: oy } = sheets[k];
    return [ox + m[0] * x, oy + m[1] * x + m[3] * y];
  };
  const lowRow = (i: number) => low.findIndex((d) => d.id === deals[i].id);
  const rowY = (k: number, i: number) => (k === 3 ? 198 + lowRow(i) * 50 : HEAD + ROW * (i + 0.5));
  const path = (i: number) => {
    const stop = deals[i].low ? 3 : 2;
    let d = "";
    for (let k = 0; k < stop; k++) {
      const [x1, y1] = at(k, SW, rowY(k, i)), [x2, y2] = at(k + 1, 0, rowY(k + 1, i));
      const b = Math.max(24, Math.abs(x2 - x1) * 0.5);
      d += `M${x1} ${y1}C${x1 + b} ${y1 + skew * b} ${x2 - b} ${y2 - skew * b} ${x2} ${y2}`;
    }
    return d;
  };
  const d = deals[pick];
  const story = d.clash
    ? `The CRM says ${d.crm.toFixed(2)}. Billing says ${d.billing.toFixed(2)}. Two digits were swapped, and it would have hidden a ${pct(d.margin)} margin.`
    : d.low
      ? `Both systems agree on ${d.billing.toFixed(2)}, but it costs ${d.cost.toFixed(2)}. That leaves ${pct(d.margin)}, so it needs a new price.`
      : `Both systems agree, and ${pct(d.margin)} clears the 10% floor. No action, so its thread stops at the model.`;
  const row = (i: number, cells: React.ReactNode) => (
    <button key={i} type="button" className={`et-row ${pick === i ? "on" : ""}`} onPointerEnter={() => choose(i)} onFocus={() => choose(i)} onClick={() => choose(i)}>
      {cells}
    </button>
  );
  const choose = (i: number) => {
    if (drag.current !== null) return;
    setHeld(true);
    setPick(i);
  };

  return (
    <section ref={root} className="et" aria-labelledby="et-title">
      <header className="et-head">
        <h2 id="et-title">Behind every recommendation, a model you can audit.</h2>
        <p aria-live={held ? "polite" : "off"}><b>Deal {d.id}, {d.region}.</b> {story}</p>
      </header>
      <div
        ref={stage}
        className="et-stage"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") drag.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          const dx = e.clientX - drag.current;
          drag.current = e.clientX;
          setYaw((y) => Math.max(-0.45, Math.min(0.45, y - dx * 0.0022)));
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
      >
        {sheets.map((s, k) => (
          <div key={k} className={`et-sheet s${k}`} style={{ width: SW, height: SH, transform: `matrix(${s.m.join(",")},${s.x},${s.y})` }}>
            <div className="et-cap"><i>{titles[k][0]}</i><strong>{titles[k][1]}</strong><span>{titles[k][2]}</span></div>
            {k === 0 && deals.map((o, i) => row(i, <><b>{o.id}</b><span className={o.clash ? "bad" : ""}>{o.crm.toFixed(2)}</span><span>{o.billing.toFixed(2)}</span></>))}
            {k === 1 && deals.map((o, i) => row(i, <><b>{o.id}</b><span>{o.volume}</span><span>{o.billing.toFixed(2)}</span></>))}
            {k === 2 && deals.map((o, i) => row(i, <><b>{o.id}</b><em style={{ width: o.margin * 260 }} className={o.low ? "low" : ""} /><span>{pct(o.margin)}</span></>))}
            {k === 3 && (
              <>
                <p className="et-big">Reprice {low.length} deals</p>
                <div className="et-lows">{low.map((o) => row(deals.indexOf(o), <><b>{o.id}</b><span>{o.billing.toFixed(2)} → {o.target.toFixed(2)}</span></>))}</div>
                <p className="et-sum">+£{gbp(gain)}<small>if volumes hold</small></p>
              </>
            )}
          </div>
        ))}
        {!tall && (
          <svg className="et-threads" aria-hidden="true" style={{ opacity: Math.max(0, open * 2 - 1) }}>
            {deals.map((o, i) => <path key={o.id} d={path(i)} className={i === pick ? "off" : o.low ? "warm" : ""} />)}
            <path d={path(pick)} className="glow" />
            <path d={path(pick)} className="lit" />
            <path key={pick} d={path(pick)} className="run" />
          </svg>
        )}
      </div>
      <p className="et-tip">{tall ? "Tap any deal to follow it through" : "Point at any deal to follow its thread. Drag to turn the model."}</p>
    </section>
  );
}
