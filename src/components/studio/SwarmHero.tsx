import { useEffect, useRef, useState } from "react";
import { identity } from "../../data/profile";
import { heroSwarm } from "./heroSwarm";

const stages = ["Raw data", "Structure", "Model", "Decision"];

function Words({ stage, copy }: { stage: number; copy?: boolean }) {
  const Title = copy ? "p" : "h1";
  return (
    <div className={`sh-words ${copy ? "sh-ink" : ""}`} aria-hidden={copy || undefined}>
      <p className="sh-role">
        <strong>Business Analyst &amp; Consultant</strong>
        <small>Glasgow · Ex-Accenture</small>
        <small>MSc Business Analysis &amp; Consulting, Strathclyde</small>
      </p>
      <Title className="sh-title" id={copy ? undefined : "hero-title"}>
        DATA <br />
        DECISIONS <span className="sh-sub">Good questions, fewer guesses.</span>
      </Title>
      <ol className="sh-stages" aria-hidden="true">
        {stages.map((s, i) => (
          <li key={s} className={i === stage ? "on" : ""}>
            {s}
          </li>
        ))}
      </ol>
      <a className="sh-meet" href="#about" tabIndex={copy ? -1 : undefined}>
        MEET PHANEENDRA <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}

// The words exist twice, cream and ink. The ink copy is revealed by the same
// circle of light that turns the background to paper.
export function SwarmHero() {
  const root = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    const el = root.current!;
    // A fresh canvas per mount: once its context is released it cannot restart.
    const cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    el.prepend(cv);
    const lost = () => setPlain(true);
    cv.addEventListener("webglcontextlost", lost);
    let stop: (() => void) | undefined;
    try {
      stop = heroSwarm(cv, setStage, (w) => {
        el.style.setProperty("--wave", w.done ? "none" : `circle(${(w.r * el.clientHeight).toFixed(1)}px at ${(w.x * 100).toFixed(2)}% ${(w.y * 100).toFixed(2)}%)`);
        el.classList.toggle("is-day", w.done);
      });
    } catch {
      setPlain(true); // No WebGL: plain paper with ink words.
    }
    return () => {
      cv.removeEventListener("webglcontextlost", lost);
      stop?.();
      cv.remove();
    };
  }, []);

  return (
    <section id="top" ref={root} className={`sh ${plain ? "is-plain" : ""}`} aria-labelledby="hero-title">
      <Words stage={stage} />
      <Words stage={stage} copy />
      <p className="sr-only">
        {identity.name}, business analyst and consultant in Glasgow. Ex-Accenture QA Test Engineer, MSc Business
        Analysis and Consulting at Strathclyde, expected Distinction.
      </p>
    </section>
  );
}
