import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { areas, gap, mySlope, publishedSlope, ranked, source } from "../../data/screening";

// Every full stop is a door. Scrolling falls through the full stop of the
// headline into the brief, the decision, the evidence and the check, down to the
// one cell of public data it rests on. Every figure is from the NHS Lanarkshire
// project; see data/screening.ts for where each one comes from.

type G = CanvasRenderingContext2D;
type Door = { x: number; y: number; r: number };
type Level = { bg: string; draw: (g: G, tall: boolean) => Door | null };

const INK = "#111110", PAPER = "#ebe6dd", CREAM = "#f6eedd", ORANGE = "#d6532b", NAVY = "#1f3352", GOLD = "#efc650", NIGHT = "#0e0e0d", SAGE = "#a9bfa5";
const sans = "Montserrat, sans-serif", mono = "'Space Mono', monospace";

function text(g: G, s: string, x: number, y: number, size: number, color: string, weight = 800, face = sans, align: CanvasTextAlign = "left") {
  g.font = `${weight} ${size}px ${face}`;
  g.letterSpacing = face === sans ? `${-size * 0.045}px` : "0px";
  g.textAlign = align;
  g.fillStyle = color;
  g.fillText(s, x, y);
  return g.measureText(s).width;
}
// A number (or word) whose point is a door to the next level.
function point(g: G, a: string, b: string, x: number, y: number, size: number, color: string, door: string, face = sans, weight = 800): Door {
  const w = text(g, a, x, y, size, color, weight, face);
  const r = size * 0.1;
  const d = { x: x + w + r * (b ? 1.25 : 1.75), y: y - r, r };
  g.fillStyle = door;
  g.beginPath();
  g.arc(d.x, d.y, r, 0, 7);
  g.fill();
  if (b) text(g, b, d.x + r * 1.7, y, size, color, weight, face);
  return d;
}

const split = (n: number, places: number) => n.toFixed(places).split(".") as [string, string];
const [gapA, gapB] = split(gap, 1);
const [upA, upB] = split(areas[0].uptake, 1);
const [pubA, pubB] = split(publishedSlope, 2);
const [srcA, srcB] = source.value.split(".");
const lines = (g: G, rows: string[], x: number, y: number, step: number, size: number, color: string) =>
  rows.forEach((l, i) => text(g, l, x, y + i * step, size, color, 700));

const levels: Level[] = [
  {
    bg: PAPER,
    draw(g, tall) {
      const rows = tall ? ["Behind every", "recommen-", "dation, a", "model you", "can audit"] : ["Behind every", "recommendation,", "a model you", "can audit"];
      const s = tall ? 51 : 120, x = tall ? -170 : -600, y = tall ? -130 : -150;
      rows.slice(0, -1).forEach((l, i) => text(g, l, x, y + i * s * 0.98, s, INK, 800));
      return point(g, rows[rows.length - 1], "", x, y + (rows.length - 1) * s * 0.98, s, INK, ORANGE);
    },
  },
  {
    bg: ORANGE,
    draw(g, tall) {
      const x = tall ? -170 : -600, s = tall ? 45 : 104;
      text(g, "THE BRIEF", x, -235, tall ? 17 : 24, CREAM, 700, mono);
      text(g, tall ? "A free test." : "A free cancer test.", x, tall ? -175 : -122, s, CREAM, 900);
      const door = tall
        ? (text(g, "Too many", x, -130, s, CREAM, 900), point(g, "never do it", "", x, -85, s, CREAM, SAGE, sans, 900))
        : point(g, "Too many never do it", "", x, -12, s, CREAM, SAGE, sans, 900);
      if (tall) lines(g, ["Scotland posts a bowel cancer", "test to everyone aged 50 to 74.", "In the poorest areas, far fewer", "people send it back.", "", "My MSc project for NHS", "Lanarkshire asked: where", "should the board act first?"], x, -30, 29, 20.5, CREAM);
      else lines(g, ["Scotland posts a bowel cancer test to everyone aged 50 to 74.", "In the poorest areas, far fewer people send it back.", "", "My MSc project for NHS Lanarkshire asked:", "where should the health board act first?"], x, 66, 44, 31, CREAM);
      return door;
    },
  },
  {
    bg: SAGE,
    draw(g, tall) {
      const x = tall ? -170 : -600;
      text(g, "THE DECISION", x, tall ? -255 : -275, tall ? 17 : 24, INK, 700, mono);
      if (tall) {
        text(g, "Start with", x, -195, 58, INK, 900);
        text(g, "two things", x, -140, 58, INK, 900);
        lines(g, ["1. A reminder letter in the", "    most deprived areas.", "2. Extra follow-up after a", "    positive test."], x, -85, 28, 22, INK);
        lines(g, [`One of them ranked first in ${ranked.share}%`, `of ${ranked.weightings.toLocaleString("en-GB")} test weightings.`], x, 50, 26, 19, INK);
        text(g, "The gap to close", x, 135, 24, INK, 700);
        const d = point(g, gapA, gapB, x, 205, 76, INK, NAVY);
        text(g, "points", x + 150, 205, 26, INK, 700);
        return d;
      }
      text(g, "Start with two things", x, -165, 106, INK, 900);
      lines(g, ["1. A reminder letter in the most deprived areas.", "2. Extra follow-up after a positive test."], x, -85, 50, 39, INK);
      lines(g, [`One of the two ranked first in ${ranked.share}% of ${ranked.weightings.toLocaleString("en-GB")} random weightings.`], x, 32, 40, 28, INK);
      text(g, "The gap to close", x, 225, 50, INK, 700);
      const d = point(g, gapA, gapB, x + 425, 225, 150, INK, NAVY);
      text(g, "points", x + 722, 225, 50, INK, 700);
      return d;
    },
  },
  {
    bg: NAVY,
    draw(g, tall) {
      const x = tall ? -172 : -600;
      text(g, "THE GAP", x, tall ? -255 : -285, tall ? 17 : 24, GOLD, 700, mono);
      text(g, "Who sends the test back?", x, tall ? -215 : -220, tall ? 27 : 64, CREAM, 800);
      const step = tall ? 70 : 74, top = tall ? -170 : -150, size = tall ? 27 : 46;
      if (!tall) {
        text(g, "AREA", x, top, 19, "#a9bddb", 700, mono);
        text(g, "INVITED", x + 400, top, 19, "#a9bddb", 700, mono);
        text(g, "DID THE TEST", x + 620, top, 19, "#a9bddb", 700, mono);
      }
      let door: Door | null = null;
      areas.forEach((d, i) => {
        const end = i === 0 || i === 4, c = end ? CREAM : "#a9bddb";
        const y = top + step * (i + 0.85), bar = tall ? y + 12 : y - 34;
        text(g, tall ? d.short : d.name, x, y, tall ? 20 : 34, c, 700);
        if (!tall) text(g, d.invited.toLocaleString("en-GB"), x + 400, y, 34, c, 700);
        const bx = tall ? x : x + 780, full = tall ? 344 : 335;
        g.fillStyle = "#34496d";
        g.beginPath();
        g.roundRect(bx, bar, full, tall ? 12 : 36, 5);
        g.fill();
        g.fillStyle = i === 0 ? "#ff8a5c" : i === 4 ? GOLD : "#7fa3d6";
        g.beginPath();
        g.roundRect(bx, bar, (full * d.uptake) / 100, tall ? 12 : 36, 5);
        g.fill();
        const nx = tall ? x + 248 : x + 620;
        if (i === 0) door = point(g, upA, `${upB}%`, nx, y, size, "#ff9b78", GOLD);
        else text(g, `${d.uptake.toFixed(1)}%`, nx, y, size, i === 4 ? GOLD : c, 800);
      });
      text(g, `${areas[4].uptake.toFixed(1)} − ${areas[0].uptake.toFixed(1)} = ${gap.toFixed(1)} points`, x, tall ? 225 : 292, tall ? 22 : 34, CREAM, 800);
      return door;
    },
  },
  {
    bg: GOLD,
    draw(g, tall) {
      const x = tall ? -172 : -600, h = tall ? 39 : 84, s = tall ? 70 : 150;
      text(g, "THE CHECK", x, tall ? -255 : -280, tall ? 17 : 24, INK, 700, mono);
      text(g, "Could I trust", x, tall ? -208 : -195, h, INK, 900);
      text(g, "my own maths?", x, tall ? -166 : -111, h, INK, 900);
      const ay = tall ? -50 : 110, bx = tall ? x : 60, by = tall ? 85 : 110, label = tall ? 16 : 24;
      text(g, "MY RESULT", x, ay - s * 0.9, label, INK, 700, mono);
      text(g, mySlope.toFixed(2), x, ay, s, INK, 800);
      text(g, "PUBLISHED RESULT ✓", bx, by - s * 0.9, label, INK, 700, mono);
      const d = point(g, pubA, pubB, bx, by, s, INK, NIGHT);
      if (tall) lines(g, ["I tested my method on Scotland's", "official inequality score first.", "It matched in all three rounds.", `Then ${ranked.checks} automated checks.`], x, 135, 29, 20, INK);
      else lines(g, ["I tested my method on Scotland's official inequality score first.", `It matched in all three rounds. Then came ${ranked.checks} automated checks.`], x, 195, 44, 32, INK);
      return d;
    },
  },
  {
    bg: NIGHT,
    draw(g, tall) {
      const x = tall ? -172 : -600;
      text(g, "THE SOURCE", x, tall ? -235 : -275, tall ? 17 : 24, GOLD, 700, mono);
      text(g, "One cell in a public file", x, tall ? -193 : -205, tall ? 28 : 66, CREAM, 800);
      const rows: [string, string][] = [["File", tall ? "Bowel screening" : "Public Health Scotland, bowel screening"], ["Years", "2023/25"], ["Row", tall ? "Most deprived" : "Lanarkshire, most deprived"], ["Cell", `${source.sheet} ${source.cell}`]];
      const y = tall ? -135 : -120, step = tall ? 36 : 56, size = tall ? 19 : 33;
      rows.forEach(([k, v], i) => {
        text(g, k, x, y + i * step, size, "#9db39a", 700, mono);
        text(g, v, x + (tall ? 88 : 190), y + i * step, size, CREAM, 700, mono);
      });
      const top = tall ? 35 : 120, w = tall ? 344 : 1080, hgt = tall ? 90 : 160;
      g.strokeStyle = "#8fe07c";
      g.lineWidth = tall ? 3 : 5;
      g.strokeRect(x, top, w, hgt);
      return point(g, srcA, srcB, x + (tall ? 18 : 40), top + hgt * (tall ? 0.7 : 0.8), tall ? 51 : 138, CREAM, PAPER);
    },
  },
  {
    bg: PAPER,
    draw(g, tall) {
      const s = tall ? 42 : 120, x = tall ? -170 : -600;
      ["From decision", "to source,", "nothing hidden."].forEach((l, i) => text(g, l, x, (tall ? -130 : -150) + i * s, s, INK, 800));
      if (tall) lines(g, ["Every number here is real, from", "my project for NHS Lanarkshire."], x, 10, 30, 20.5, INK);
      else lines(g, ["Every number here is real, from my project for NHS Lanarkshire."], x, 190, 44, 33, INK);
      return null;
    },
  },
];
const names = ["Claim", "Brief", "Decision", "Gap", "Check", "Source"];
const last = levels.length - 1;
const RUN = 0.93; // the rest of the scroll holds the closing message on screen

export function AuditDive({ onOpen }: { onOpen: (id: string) => void }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [at, setAt] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const cv = canvas.current!, el = root.current!, g = cv.getContext("2d")!;
    let raf = 0, depth = -1, dead = false, tall = false, unit = 1, W = 0, H = 0;
    let doors: (Door | null)[] = [];
    const measure = () => {
      const dpr = Math.min(2, devicePixelRatio);
      W = cv.width = cv.clientWidth * dpr;
      H = cv.height = cv.clientHeight * dpr;
      tall = W < H;
      unit = tall ? Math.min(W / 390, H / 700) : Math.min(W / 1360, H / 760);
      g.setTransform(1, 0, 0, 1, 1e6, 0); // off screen: only the positions matter
      doors = levels.map((l) => l.draw(g, tall));
      depth = -1;
    };
    const target = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight) / RUN)) * last;
      const k = Math.min(last - 1, Math.floor(p));
      if (reduced) return Math.round(p);
      // Each level rests on screen for a moment before the next fall.
      const f = Math.max(0, Math.min(1, (p - k - 0.24) / 0.66));
      return k + f * f * (3 - 2 * f);
    };
    const paint = (d: number, now: number) => {
      const k = Math.min(last, Math.floor(d)), f = d - k;
      const cover = Math.hypot(W, H) / 2 / unit + 2;
      const door = doors[k];
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = levels[k].bg;
      g.fillRect(0, 0, W, H);
      const s = door ? door.r / cover : 1;
      const z = s ** -f; // constant speed of zoom
      // The one point that stays still while falling from this level to the next.
      const px = door ? door.x / (1 - s) : 0, py = door ? door.y / (1 - s) : 0;
      const ox = px - px * z, oy = py - py * z;
      const view = (q: number, x: number, y: number) => g.setTransform(q * unit, 0, 0, q * unit, W / 2 + x * unit, H / 2 + y * unit);
      if (f < 0.97) {
        view(z, ox, oy);
        levels[k].draw(g, tall);
      }
      if (!door) return;
      const cx = door.x * z + ox, cy = door.y * z + oy;
      if (f < 0.05 && !reduced) {
        const pulse = (now / 1500) % 1;
        view(1, 0, 0);
        g.globalAlpha = (1 - pulse) * (1 - f * 20);
        g.strokeStyle = levels[k + 1].bg;
        g.lineWidth = 3;
        g.beginPath();
        g.arc(door.x, door.y, door.r * 1.2 + pulse * (tall ? 20 : 34), 0, 7);
        g.stroke();
        g.globalAlpha = 1;
      }
      if (f > 0) {
        g.save();
        view(1, 0, 0);
        g.beginPath();
        g.arc(cx, cy, door.r * z, 0, 7);
        g.fillStyle = levels[k + 1].bg;
        g.fill();
        g.clip();
        if (f > 0.35) {
          view(z * s, cx, cy);
          levels[k + 1].draw(g, tall);
        }
        g.restore();
      }
    };
    let shown = 0, inView = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // Measured on every frame on purpose. An IntersectionObserver can deliver
      // "left" and "came back" in one batch, which once left this stuck on the intro.
      const box = el.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= innerHeight) {
        inView = false;
        return;
      }
      const t = target();
      if (!inView) {
        inView = true;
        shown = t;
        depth = -1; // always repaint on the way back in
      }
      shown += (t - shown) * (reduced ? 1 : 0.16);
      if (Math.abs(t - shown) < 0.0005) shown = t;
      const resting = shown === depth && (reduced || shown % 1 > 0.05 || shown === last);
      if (resting) return;
      depth = shown;
      paint(shown, now);
      setAt(Math.round(shown));
    };
    const ro = new ResizeObserver(measure);
    void Promise.all(["700", "800", "900"].map((w) => document.fonts.load(`${w} 40px Montserrat`)).concat(document.fonts.load("700 20px 'Space Mono'"))).then(() => {
      if (dead) return;
      ro.observe(cv);
      measure();
      raf = requestAnimationFrame(loop);
    });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduced]);

  const go = (k: number) => {
    const el = root.current!;
    const y = el.getBoundingClientRect().top + scrollY + ((k + 0.1) / last) * RUN * (el.offsetHeight - innerHeight);
    scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section ref={root} className="ez" aria-labelledby="ez-title">
      <div className="ez-stick">
        <canvas ref={canvas} aria-hidden="true" />
        <h2 id="ez-title" className="sr-only">Behind every recommendation, a model you can audit.</h2>
        <p className="sr-only">
          A worked example from my MSc project for NHS Lanarkshire. The brief: Scotland posts a bowel cancer test to everyone
          aged 50 to 74, but far fewer people in the poorest areas return it. The decision: start with a reminder letter in the
          most deprived areas and extra follow-up after a positive test; one of the two ranked first in {ranked.share}% of{" "}
          {ranked.weightings.toLocaleString("en-GB")} random weightings. The evidence: uptake was {areas[4].uptake.toFixed(1)}% in the
          least deprived areas and {areas[0].uptake.toFixed(1)}% in the most deprived, a gap of {gap.toFixed(1)} points. The check: my
          method gave {mySlope.toFixed(2)} for Scotland's published inequality score of {publishedSlope.toFixed(2)}. The source:
          Public Health Scotland, 2023/25, sheet {source.sheet}, cell {source.cell}.
        </p>
        <ol className="ez-depth">
          {names.map((n, i) => (
            <li key={n}>
              <button type="button" aria-current={at === i ? "step" : undefined} onClick={() => go(i)}>{n}</button>
            </li>
          ))}
          <li>
            <a href="#toolkit">Skip ↓</a>
          </li>
        </ol>
        <button type="button" className="ez-more" data-show={at === last} tabIndex={at === last ? 0 : -1} onClick={() => onOpen("nhs")}>
          Open the full NHS case →
        </button>
        <p className="ez-hint" data-hide={at > 0}>Keep scrolling. The full stop is a door.</p>
      </div>
    </section>
  );
}
