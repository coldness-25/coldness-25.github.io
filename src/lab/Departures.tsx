import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { toolkitCats, type ToolkitCat } from "../data/toolkit";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { colour, projectName, skills, useVisible } from "./data";

const A = 12;
const B = 22;
const ROWS = 6;
const REEL = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-./+";
const order = Object.keys(toolkitCats) as ToolkitCat[];

const board = (cat: ToolkitCat) => {
  const list = skills.filter((s) => s.cat === cat);
  return Array.from({ length: ROWS }, (_, r) => {
    const s = list[r];
    const to = s ? s.links.map((l) => (l === "02" ? "CENSUS" : projectName(l))).join(" ") : "";
    return ((s?.cap ?? "").slice(0, A).padEnd(A) + to.slice(0, B).padEnd(B)).toUpperCase();
  }).join("");
};

export function Departures() {
  const reduced = usePrefersReducedMotion();
  const sec = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const visible = useVisible(sec);
  const [cat, setCat] = useState<ToolkitCat>("data");
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!visible || held || reduced) return;
    const t = window.setTimeout(() => setCat(order[(order.indexOf(cat) + 1) % order.length]), 7500);
    return () => window.clearTimeout(t);
  }, [visible, held, reduced, cat]);

  useEffect(() => {
    if (!visible) return;
    const cells = [...grid.current!.querySelectorAll<HTMLElement>(".flap")];
    const goal = board(cat);
    if (reduced) {
      cells.forEach((c, i) => (c.textContent = goal[i]));
      return;
    }
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      let moving = false;
      cells.forEach((c, i) => {
        const want = goal[i];
        const have = c.textContent || " ";
        const wait = (i % (A + B)) * 0.35 + Math.floor(i / (A + B)) * 2;
        if (have === want) return c.classList.remove("turn");
        moving = true;
        if (n < wait) return;
        // Flaps only turn forwards, but stop within about a dozen turns.
        const at = REEL.indexOf(have);
        c.textContent = n > wait + 5 + ((i * 7) % 8) ? want : REEL[(at + 1 + REEL.length) % REEL.length];
        c.classList.add("turn");
      });
      if (!moving) window.clearInterval(id);
    }, 55);
    return () => window.clearInterval(id);
  }, [cat, visible, reduced]);

  return (
    <section id="d" ref={sec} className="lab-sec dp-sec">
      <header className="lab-head">
        <p className="mono-tag">D · THE DEPARTURES BOARD</p>
        <h2>Now calling at.</h2>
        <p>Five lines, twenty-seven skills, and every project they've stopped at. Pick a line to turn the board.</p>
      </header>
      <div className="dp">
        <div className="dp-head">
          <span>Skill</span>
          <span>Calling at</span>
        </div>
        <div className="dp-grid" ref={grid} aria-hidden="true" style={{ "--c": colour[cat] } as CSSProperties}>
          {Array.from({ length: ROWS }, (_, r) => (
            <div className="dp-row" key={r}>
              <div>{Array.from({ length: A }, (_, i) => <span className="flap" key={i}> </span>)}</div>
              <div>{Array.from({ length: B }, (_, i) => <span className="flap" key={i}> </span>)}</div>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {skills.filter((s) => s.cat === cat).map((s) => (
            <li key={s.cap}>{s.name}: {s.usedIn}</li>
          ))}
        </ul>
      </div>
      <div className="dp-lines" role="group" aria-label="Lines">
        {order.map((c) => (
          <button type="button" key={c} aria-pressed={c === cat} style={{ "--c": colour[c] } as CSSProperties} onClick={() => (setHeld(true), setCat(c))}>
            <i />
            {toolkitCats[c]}
          </button>
        ))}
      </div>
    </section>
  );
}
