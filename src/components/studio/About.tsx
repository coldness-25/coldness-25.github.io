import type React from "react";
import { useEffect, useRef, useState } from "react";
import { cover, identity, letter } from "../../data/profile";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { Typewriter } from "./Stickers";

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

function TiltPortrait() {
  const reduced = usePrefersReducedMotion();
  const { ref, seen } = useInView<HTMLDivElement>();
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 30 });

  return (
    <div ref={ref} className={`portrait3d ${seen ? "in" : ""}`}>
      <div
        className="portrait-card"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        onPointerMove={(e) => {
          if (reduced) return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          setTilt({ x: (0.5 - py) * 10, y: (px - 0.5) * 12, gx: px * 100, gy: py * 100 });
        }}
        onPointerLeave={() => setTilt({ x: 0, y: 0, gx: 50, gy: 30 })}
      >
        <picture>
          <source srcSet="/photo/Phaneendra_Yeminedi_Portrait_HD.webp" type="image/webp" />
          <img src="/photo/Phaneendra_Yeminedi_Portrait_HD.jpg" alt={identity.photo.alt} width={1592} height={1592} />
        </picture>
        <span className="portrait-sheen" style={{ background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgb(255 255 255 / 0.28), transparent 55%)` }} />
        <span className="portrait-tag">
          <b>P. YEMINEDI</b>
          <i>BUSINESS ANALYST · GLASGOW</i>
        </span>
      </div>
      <span className="tape t1" aria-hidden="true" />
      <span className="tape t2" aria-hidden="true" />
    </div>
  );
}

function useCount(to: number, start: boolean, ms = 1400) {
  const reduced = usePrefersReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, start, reduced, ms]);
  return v;
}

const tools = ["SQL", "Excel", "Power BI", "JIRA", "Postman", "Azure DevOps", "Process maps", "Python"];

// Fills the space under the portrait: a pinned fact card, tool stamps and a
// sticky note. Every figure here comes from the profile text above.
function DeskNotes() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const approval = useCount(30, seen);
  const scholarship = useCount(11, seen);
  const years = useCount(2, seen, 900);

  return (
    <div ref={ref} className={`desk ${seen ? "in" : ""}`}>
      <div className="glance">
        <span className="pin" aria-hidden="true" />
        <p className="glance-head">
          <span>AT A GLANCE</span>
          <span>FILE · PY-01</span>
        </p>
        <dl>
          <div>
            <dt>
              {years}+<small>yrs</small>
            </dt>
            <dd>QA Test Engineer at Accenture, enterprise pricing platform</dd>
          </div>
          <div>
            <dt>
              ~{approval}%<small>faster</small>
            </dt>
            <dd>business approval turnaround after I rebuilt UAT around real pricing flows</dd>
          </div>
          <div>
            <dt>
              £{scholarship}k<small>merit</small>
            </dt>
            <dd>Dean's Excellence Scholarship, Strathclyde Business School</dd>
          </div>
          <div>
            <dt className="word">Distinction</dt>
            <dd>Expected · MSc Business Analysis and Consulting, Strathclyde</dd>
          </div>
        </dl>
        <span className="glance-stamp" aria-hidden="true">
          CHECKED ✓
        </span>
      </div>

      <div className="desk-row">
        <div className="stamps" aria-label="Tools I use">
          <p className="mono-small">TOOLKIT</p>
          <ul>
            {tools.map((t, i) => (
              <li key={t} style={{ "--i": i, "--r": `${((i * 37) % 9) - 4}deg` } as React.CSSProperties}>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <a className="sticky" href="#works">
          <span className="sticky-tape" aria-hidden="true" />
          Ask me about the NHS bowel screening project
          <span className="sticky-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </div>
  );
}

function useTyped(text: string, start: boolean) {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setN(text.length);
      return;
    }
    const id = window.setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          window.clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, 55);
    return () => window.clearInterval(id);
  }, [start, reduced, text]);
  return text.slice(0, n);
}

export function About() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const typed = useTyped(cover.headline, seen);
  const paras = letter.paragraphs.slice(0, 3);

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-left">
        <h2 id="about-title" className="about-name">
          <span>Phaneendra</span>
          <span className="indent">Yeminedi</span>
        </h2>
        <div className="about-copy">
          <p>
Hello, I'm Phaneendra.</p>
          {paras.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div ref={ref} className="about-typewriter">
          <Typewriter text={typed} />
        </div>
      </div>
      <div className="about-right">
        <TiltPortrait />
        <p className="mono-caption">GLASGOW · 2026 · {identity.headline.toUpperCase()}</p>
        <DeskNotes />
      </div>
    </section>
  );
}
