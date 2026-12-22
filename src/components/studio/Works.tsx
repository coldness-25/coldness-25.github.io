import type { CSSProperties } from "react";
import { caseFiles, categories, type CaseFile } from "../../data/profile";
import { CaseArt } from "./CaseArt";
import { Button, SectionBar } from "./RollText";

const palettes: Record<CaseFile["category"], { bg: string; ink: string; accent: string }[]> = {
  decision: [
    { bg: "#23395b", ink: "#f1e9d8", accent: "#e3a33b" },
    { bg: "#e8dcc0", ink: "#1b1b19", accent: "#23395b" },
  ],
  strategy: [
    { bg: "#b5452f", ink: "#f6ecdc", accent: "#1b1b19" },
    { bg: "#1b1b19", ink: "#efe6d2", accent: "#d6532b" },
  ],
  digital: [
    { bg: "#d9cfa8", ink: "#1b1b19", accent: "#2f5fae" },
    { bg: "#2f5fae", ink: "#f4eedf", accent: "#f0c04a" },
  ],
  ai: [
    { bg: "#2f4a3a", ink: "#efe6d2", accent: "#e8b04a" },
    { bg: "#efc650", ink: "#1b1b19", accent: "#b5452f" },
  ],
};

function Cover({ file, index }: { file: CaseFile; index: number }) {
  const list = palettes[file.category];
  const p = list[index % list.length];
  const fig = file.figures?.[0];
  return (
    <div className="wcover" style={{ "--bg": p.bg, "--ink": p.ink, "--accent": p.accent } as CSSProperties}>
      <div className="wcover-nav">
        <span className="wcase">
          <span>Case</span>
          <strong>{file.number}</strong>
        </span>
        <span className="wstamp">{categories[file.category].stamp}</span>
      </div>
      <p className="wcover-title">{file.shortTitle}</p>
      <div className="wcover-foot">
        {fig && (
          <div className="wcover-fig">
            <strong>{fig.value}</strong>
            <span>{fig.label}</span>
          </div>
        )}
      </div>
      <CaseArt id={file.id} />
    </div>
  );
}

export function Works({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section id="works" className="works" aria-labelledby="works-title">
      <SectionBar label="SELECTED WORK" />
      <h2 id="works-title" className="giant">
        WORKS<sup>{caseFiles.length}</sup>
      </h2>
      <p className="works-intro">
        Four projects, chosen for business analyst and consulting roles. Each shows a different part of the job:
        advising a client on a real decision, prioritising a public budget, taking requirements through to acceptance,
        and turning a root cause into a roadmap.
      </p>
      <div className="works-grid">
        {caseFiles.map((file, i) => (
          <article key={file.id} className="work">
            <button type="button" className="work-frame" onClick={() => onOpen(file.id)} aria-label={`Open case ${file.number}: ${file.title}`}>
              <Cover file={file} index={i} />
            </button>
            <div className="work-head">
              <h3>{file.shortTitle}</h3>
              <Button label="View case" variant="secondary" onClick={() => onOpen(file.id)} />
            </div>
            <p className="work-kind">{categories[file.category].label}</p>
            <p className="work-method">{file.method}</p>
            <p className="work-desc">{file.hook}</p>
            <div className="work-fit">
              <p className="work-fit-tag">WHAT IT SHOWS A HIRING MANAGER</p>
              <ul>
                {file.fit.shows.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
