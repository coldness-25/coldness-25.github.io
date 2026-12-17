import { useEffect, useRef, useState, type CSSProperties } from "react";
import { caseFiles, categories, type CaseFile } from "../data/profile";
import { ArchiveDialog } from "./ArchiveDialog";
import { CaseVisualBlock } from "./CaseVisuals";

type Props = { caseId: string | null; onClose: () => void; onSelect: (id: string) => void };

// A long-form case study: the situation, the question, the approach, the
// evidence, what it delivered and why it matters for a BA or consultant.
export function CaseFileDialog({ caseId, onClose, onSelect }: Props) {
  const index = caseFiles.findIndex((c) => c.id === caseId);
  const file = index >= 0 ? caseFiles[index] : null;
  const prev = file ? caseFiles[(index - 1 + caseFiles.length) % caseFiles.length] : null;
  const next = file ? caseFiles[(index + 1) % caseFiles.length] : null;
  const scroller = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.scrollTop = 0;
    setProgress(0);
    const onScroll = () => setProgress(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [caseId]);

  return (
    <ArchiveDialog open={file !== null} onClose={onClose} labelledBy="case-title" className="case-sheet">
      {file && prev && next && (
        <div className="cs" key={file.id}>
          <div className="cs-bar">
            <span className="cs-count">
              CASE {file.number} <i>/ {String(caseFiles.length).padStart(2, "0")}</i>
            </span>
            <span className="cs-bar-title" aria-hidden="true">
              {file.shortTitle}
            </span>
            <button type="button" className="lb-close cs-close" onClick={onClose} autoFocus aria-label="Close case study">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5" />
              </svg>
            </button>
            <span className="cs-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
          </div>

          <div className="cs-scroll" ref={scroller}>
            <article>
              <Cover file={file} />
              <Problem file={file} />
              <Approach file={file} />
              {file.visual && (
                <section className="cs-section">
                  <SectionHead n="03" label="The model at a glance" />
                  <CaseVisualBlock kind={file.visual} />
                </section>
              )}
              {file.images && file.images.length > 0 && <Evidence file={file} />}
              <Outcome file={file} />
              <Lens file={file} />
              {(file.tools || file.exhibit) && (
                <footer className="cs-tools">
                  {file.tools && (
                    <ul aria-label="Tools and methods">
                      {file.tools.split(/,\s*/).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  {file.exhibit && (
                    <a className="btn btn-primary" href={file.exhibit.href} target="_blank" rel="noopener noreferrer">
                      {file.exhibit.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </footer>
              )}
            </article>

            <nav aria-label="Other case studies" className="cs-nav">
              <button type="button" onClick={() => onSelect(prev.id)}>
                <span>← PREVIOUS · CASE {prev.number}</span>
                <b>{prev.shortTitle}</b>
              </button>
              <button type="button" onClick={() => onSelect(next.id)}>
                <span>NEXT · CASE {next.number} →</span>
                <b>{next.shortTitle}</b>
              </button>
            </nav>
          </div>
        </div>
      )}
    </ArchiveDialog>
  );
}

function SectionHead({ n, label }: { n: string; label: string }) {
  return (
    <p className="cs-head">
      <span>{n}</span>
      {label}
    </p>
  );
}

function Cover({ file }: { file: CaseFile }) {
  return (
    <header className={`cs-cover cat-${file.category}`}>
      <div className="cs-chips">
        <span>{categories[file.category].stamp}</span>
        {file.priority && <span className="hot">FLAGSHIP</span>}
      </div>
      <h2 id="case-title">{file.title}</h2>
      <p className="cs-setting">{file.setting}</p>
      <p className="cs-hook">{file.hook}</p>
      {file.figures && (
        <dl className="cs-figs">
          {file.figures.map((f) => (
            <div key={f.label}>
              <dd>{f.value}</dd>
              <dt>{f.label}</dt>
            </div>
          ))}
        </dl>
      )}
      <p className="cs-method">
        <b>METHOD</b> {file.method}
      </p>
    </header>
  );
}

function Problem({ file }: { file: CaseFile }) {
  return (
    <section className="cs-section cs-problem">
      <SectionHead n="01" label="The problem" />
      <div className="cs-two">
        <div className="cs-prose">
          {file.problem.map((p) => (
            <p key={p.slice(0, 30)}>{p}</p>
          ))}
        </div>
        {file.question && (
          <blockquote className="cs-question">
            <span>THE QUESTION</span>
            {file.question}
          </blockquote>
        )}
      </div>
    </section>
  );
}

function Approach({ file }: { file: CaseFile }) {
  return (
    <section className="cs-section">
      <SectionHead n="02" label="How it was solved" />
      <ol className="cs-steps">
        {file.approach.map((s, i) => (
          <li key={s.title}>
            <span className="cs-step-n">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Evidence({ file }: { file: CaseFile }) {
  return (
    <section className="cs-section">
      <SectionHead n={file.visual ? "04" : "03"} label="Evidence from the work" />
      <div className="cs-gallery" style={{ "--cols": Math.min(3, file.images!.filter((i) => !i.wide).length || 1) } as CSSProperties}>
        {file.images!.map((img) => (
          <figure key={img.src} className={img.wide ? "wide" : ""}>
            <a href={img.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${img.caption}`}>
              <img src={img.src} alt={img.alt} loading="lazy" />
            </a>
            <figcaption>{img.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Outcome({ file }: { file: CaseFile }) {
  const n = 3 + (file.visual ? 1 : 0) + (file.images?.length ? 1 : 0);
  return (
    <section className="cs-section cs-outcome">
      <SectionHead n={String(n).padStart(2, "0")} label="What it delivered" />
      <ul className="cs-results">
        {file.outcomes.map((o) => (
          <li key={o.slice(0, 30)}>{o}</li>
        ))}
      </ul>
      {file.recommendations && (
        <div className="cs-recs">
          <p className="cs-sub">RECOMMENDED</p>
          <ol>
            {file.recommendations.map((r) => (
              <li key={r.slice(0, 30)}>{r}</li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

function Lens({ file }: { file: CaseFile }) {
  const n = 4 + (file.visual ? 1 : 0) + (file.images?.length ? 1 : 0);
  return (
    <section className="cs-section cs-lens">
      <SectionHead n={String(n).padStart(2, "0")} label="Why it matters for a BA and consultant" />
      <div className="cs-lens-grid">
        {file.baLens.map((l) => (
          <div key={l.skill}>
            <h3>{l.skill}</h3>
            <p>{l.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
