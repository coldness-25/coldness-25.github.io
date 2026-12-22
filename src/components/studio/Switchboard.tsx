import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as RPE } from "react";
import { colour, projectName, projects, skills, skillsFor, toolkitCats, type ToolkitCat } from "../../data/toolkit";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useVisible } from "../../hooks/useVisible";

// A telephone switchboard: skills on the left, projects on the right, patched
// together with cables. Press either side, or drag a cable to test a link.

type P = { x: number; y: number };
type Rope = { pts: (P & { ox: number; oy: number })[]; from: P; to: P; t0: number; len: number; el: SVGGElement; held: boolean };
type Sel = { kind: "skill"; i: number } | { kind: "project"; id: string };
const N = 16;
const NS = "http://www.w3.org/2000/svg";

export function Switchboard() {
  const reduced = usePrefersReducedMotion();
  const sec = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const layer = useRef<SVGGElement>(null);
  const ropes = useRef<Rope[]>([]);
  const raf = useRef(0);
  const drag = useRef<{ i: number; start: P; rope: Rope | null } | null>(null);
  const visible = useVisible(sec);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 800);
  const [sel, setSel] = useState<Sel | null>(null);
  const [test, setTest] = useState<{ i: number; id: string; ok: boolean } | null>(null);

  useEffect(() => {
    const f = () => setNarrow(window.innerWidth < 800);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  // The board grows with the number of skills, so adding a line never
  // pushes jacks off the panel.
  const L = useMemo(() => {
    const cols = narrow ? 4 : 6;
    const skillRows = Math.ceil(skills.length / cols);
    if (narrow) {
      const top = 54 + (skillRows - 1) * 74 + 112;
      return {
        w: 390,
        h: top + (Math.ceil(projects.length / 3) - 1) * 72 + 58,
        s: skills.map((_, i) => ({ x: 54 + (i % cols) * 94, y: 54 + Math.floor(i / cols) * 74 })),
        p: projects.map((_, i) => ({ x: 75 + (i % 3) * 120, y: top + Math.floor(i / 3) * 72 })),
      };
    }
    const h = Math.max(540, 62 + (skillRows - 1) * 99 + 78);
    const plateRows = Math.ceil(projects.length / 2);
    const gap = plateRows > 1 ? Math.min(150, (h - 120) / (plateRows - 1)) : 0;
    return {
      w: 1300,
      h,
      s: skills.map((_, i) => ({ x: 92 + (i % cols) * 130, y: 62 + Math.floor(i / cols) * 99 })),
      p: projects.map((_, i) => ({ x: 978 + (i % 2) * 200, y: 60 + Math.floor(i / 2) * gap })),
    };
  }, [narrow]);

  const draw = (r: Rope) => {
    const q = r.pts;
    let d = `M${q[0].x} ${q[0].y}`;
    for (let i = 1; i < N - 1; i++) d += `Q${q[i].x} ${q[i].y} ${(q[i].x + q[i + 1].x) / 2} ${(q[i].y + q[i + 1].y) / 2}`;
    d += `L${q[N - 1].x} ${q[N - 1].y}`;
    r.el.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
    const end = r.el.lastElementChild!;
    end.setAttribute("cx", String(q[N - 1].x));
    end.setAttribute("cy", String(q[N - 1].y));
  };

  const stepRope = (r: Rope, now: number) => {
    const k = r.held ? 1 : Math.max(0, Math.min(1, (now - r.t0) / 420));
    const e = 1 - (1 - k) ** 3;
    const q = r.pts;
    const goal = { x: r.from.x + (r.to.x - r.from.x) * e, y: r.from.y + (r.to.y - r.from.y) * e };
    const seg = (Math.hypot(goal.x - r.from.x, goal.y - r.from.y) * 1.08 + r.len * e) / (N - 1);
    for (const p of q) {
      const vx = (p.x - p.ox) * 0.965;
      const vy = (p.y - p.oy) * 0.965;
      p.ox = p.x;
      p.oy = p.y;
      p.x += vx;
      p.y += vy + 0.55;
    }
    for (let it = 0; it < 14; it++) {
      q[0].x = r.from.x;
      q[0].y = r.from.y;
      q[N - 1].x = goal.x;
      q[N - 1].y = goal.y;
      for (let i = 0; i < N - 1; i++) {
        const a = q[i];
        const b = q[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        const f = ((dist - seg) / dist) * 0.5;
        a.x += dx * f;
        a.y += dy * f;
        b.x -= dx * f;
        b.y -= dy * f;
      }
    }
    q[0].x = r.from.x;
    q[0].y = r.from.y;
    q[N - 1].x = goal.x;
    q[N - 1].y = goal.y;
  };

  const run = () => {
    cancelAnimationFrame(raf.current);
    const tick = (now: number) => {
      let live = false;
      for (const r of ropes.current) {
        if (!r.held && now - r.t0 > 5000) continue;
        live = true;
        stepRope(r, now);
        draw(r);
      }
      if (live) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const addRope = (from: P, to: P, c: string, n: number, held = false) => {
    const el = document.createElementNS(NS, "g");
    el.innerHTML =
      `<path class="cb-sh"/><path class="cb" stroke="${c}"/><path class="cb-hi"/>` +
      `<circle class="plug" r="9" fill="${c}" cx="${from.x}" cy="${from.y}"/><circle class="plug" r="9" fill="${c}"/>`;
    layer.current!.append(el);
    const r: Rope = {
      from, to, el, held,
      t0: performance.now() + n * 70,
      len: 26 + ((n * 37) % 60),
      pts: Array.from({ length: N }, () => ({ x: from.x, y: from.y, ox: from.x, oy: from.y })),
    };
    ropes.current.push(r);
    if (reduced && !held) {
      for (let i = 0; i < 400; i++) stepRope(r, r.t0 + 1000);
      draw(r);
      r.t0 = -1e9;
    } else run();
    return r;
  };

  const clear = () => {
    ropes.current.forEach((r) => r.el.remove());
    ropes.current = [];
  };

  useEffect(() => {
    if (!sel) return;
    clear();
    const pos = (id: string) => L.p[projects.findIndex((p) => p.id === id)];
    if (sel.kind === "skill") {
      const s = skills[sel.i];
      s.links.forEach((id, n) => addRope(L.s[s.i], pos(id), colour[s.cat], n));
    } else skillsFor(sel.id).forEach((s, n) => addRope(L.s[s.i], pos(sel.id), colour[s.cat], n));
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, L]);

  // Open with one skill already patched through.
  useEffect(() => {
    if (visible) setSel((s) => s ?? { kind: "skill", i: skills.findIndex((k) => k.cap === "MCDA") });
  }, [visible]);

  const at = (e: RPE): P => {
    const b = svg.current!.getBoundingClientRect();
    return { x: ((e.clientX - b.left) / b.width) * L.w, y: ((e.clientY - b.top) / b.height) * L.h };
  };
  const pick = (s: Sel) => {
    setTest(null);
    setSel(s);
  };
  const down = (e: RPE, i: number) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { i, start: at(e), rope: null };
    svg.current!.setPointerCapture(e.pointerId);
  };
  const move = (e: RPE) => {
    const d = drag.current;
    if (!d) return;
    const p = at(e);
    if (!d.rope) {
      if (Math.hypot(p.x - d.start.x, p.y - d.start.y) < 8) return;
      setSel(null);
      setTest(null);
      clear();
      d.rope = addRope(L.s[d.i], p, colour[skills[d.i].cat], 0, true);
    }
    d.rope.to = p;
  };
  const up = (e: RPE) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (!d.rope) return pick({ kind: "skill", i: d.i });
    const p = at(e);
    const hit = L.p.findIndex((q) => Math.hypot(q.x - p.x, q.y - p.y) < 46);
    if (hit < 0) {
      clear();
      setSel({ kind: "skill", i: d.i });
      return;
    }
    const id = projects[hit].id;
    const ok = skills[d.i].links.includes(id);
    d.rope.to = L.p[hit];
    d.rope.held = false;
    d.rope.t0 = performance.now() - 420;
    setTest({ i: d.i, id, ok });
  };

  const onSkill = (i: number) =>
    test ? test.i === i : sel?.kind === "skill" ? sel.i === i : sel ? skills[i].links.includes(sel.id) : false;
  const onProject = (id: string) =>
    test ? test.id === id : sel?.kind === "project" ? sel.id === id : sel ? skills[sel.i].links.includes(id) : false;

  const active = test ? skills[test.i] : sel?.kind === "skill" ? skills[sel.i] : null;
  const list = sel?.kind === "project" ? skillsFor(sel.id) : [];
  const view = test
    ? { left: test.ok ? "CONNECTED" : "NO LINE", name: skills[test.i].name, tag: test.ok ? "USED IN" : "NOT LISTED FOR", text: projectName(test.id) }
    : active
      ? { left: `LINE ${String(active.i + 1).padStart(2, "0")} / ${skills.length}`, name: active.name, tag: "USED IN", text: active.usedIn }
      : sel?.kind === "project"
        ? { left: `${list.length} ${list.length === 1 ? "LINE" : "LINES"} OPEN`, name: projectName(sel.id), tag: "SKILLS", text: list.map((k) => k.cap).join(", ") }
        : { left: "LINE OPEN", name: "Drop it on a project", tag: "TEST", text: "See if the skill was used there" };

  return (
    <section id="toolkit" ref={sec} className="switchboard" aria-labelledby="toolkit-title">
      <div className="sb-head">
        <div className="toolkit-copy">
          <p className="mono-tag">THE TOOLKIT</p>
          <h2 id="toolkit-title">Every skill has a line to real work.</h2>
          <p className="toolkit-sub">
            Press a skill to see its projects, or a project to see its skills.
            <span className="sb-mouse"> Or drag a cable across and test a connection.</span>
          </p>
          <ul className="toolkit-legend" aria-label="Cable colours">
            {(Object.keys(toolkitCats) as ToolkitCat[]).map((c) => (
              <li key={c}>
                <i className="sw" style={{ background: colour[c] }} />
                {toolkitCats[c]}
              </li>
            ))}
          </ul>
        </div>
        <div className={`readout ${active ? `cat-${active.cat}` : "cat-ba"}`} aria-live="polite">
          <div className="readout-top">
            <span className={test ? (test.ok ? "sb-ok" : "sb-no") : ""}>{view.left}</span>
            <span className="readout-cat">{active ? toolkitCats[active.cat] : sel ? "Project" : ""}</span>
          </div>
          <p className="readout-name" key={view.name}>
            {view.name}
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="readout-used">
            <span>{view.tag}</span> {view.text}
          </p>
        </div>
      </div>
      <div className="sb-panel">
        <svg ref={svg} viewBox={`0 0 ${L.w} ${L.h}`} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = null)}>
          {skills.map((s, i) => (
            <g
              key={s.cap}
              className={`jack ${onSkill(i) ? "on" : ""}`}
              transform={`translate(${L.s[i].x} ${L.s[i].y})`}
              role="button"
              tabIndex={0}
              aria-label={`${s.name}. Used in ${s.usedIn}`}
              onPointerDown={(e) => down(e, i)}
              onClick={() => !drag.current && pick({ kind: "skill", i })}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick({ kind: "skill", i }))}
            >
              <rect x={narrow ? -45 : -56} y="-28" width={narrow ? 90 : 112} height={narrow ? 66 : 88} rx="8" fill="transparent" />
              <circle r="17" className="ring" style={{ stroke: colour[s.cat] }} />
              <circle r="8" className="hole" />
            </g>
          ))}
          {projects.map((p, i) => (
            <g
              key={p.id}
              className={`jack proj ${onProject(p.id) ? "on" : ""}`}
              transform={`translate(${L.p[i].x} ${L.p[i].y})`}
              role="button"
              tabIndex={0}
              aria-label={`${p.name}: show skills used`}
              onClick={() => pick({ kind: "project", id: p.id })}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick({ kind: "project", id: p.id }))}
            >
              <rect x={narrow ? -56 : -90} y="-32" width={narrow ? 112 : 180} height={narrow ? 66 : 74} rx="8" className="plate" />
              <circle r="15" className="ring" />
              <circle r="8" className="hole" />
              <circle cx={narrow ? 42 : 74} cy="-14" r="5" className="lamp" />
            </g>
          ))}
          <g ref={layer} className="cables" />
          {/* Labels sit above the cables so a name is never hidden. */}
          <g className="sb-labels" aria-hidden="true">
            {skills.map((s, i) => (
              <text key={s.cap} className={onSkill(i) ? "on" : ""} x={L.s[i].x} y={L.s[i].y + (narrow ? 33 : 38)}>
                {s.cap}
              </text>
            ))}
            {projects.map((p, i) => (
              <g key={p.id} className={onProject(p.id) ? "on" : ""} transform={`translate(${L.p[i].x} ${L.p[i].y})`}>
                <text className="code" x={narrow ? -50 : -80} y="-13">
                  {p.code}
                </text>
                <text y={narrow ? 28 : 33}>{p.name}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
}
