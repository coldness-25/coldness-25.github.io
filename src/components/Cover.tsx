import { caseFiles, certificates, cover, identity } from "../data/profile";
import { useFileExists } from "../hooks/useFileExists";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useTypeSequence } from "../hooks/useTypeSequence";
import { PortraitPrint } from "./PortraitPrint";

function Typed({ text, count, caret }: { text: string; count: number; caret: boolean }) {
  return (
    <>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {caret && <span className="caret" />}
        <span className="opacity-0">{text.slice(count)}</span>
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}

const sequence = [cover.fileLabel, cover.headline, ...cover.lines];

export function Cover() {
  const reduced = usePrefersReducedMotion();
  const { counts, active, done } = useTypeSequence(sequence, !reduced);
  const cv = useFileExists(identity.cv);
  const typed = (i: number) => <Typed text={sequence[i]} count={counts[i]} caret={active === i} />;

  return (
    <section id="cover" aria-labelledby="cover-title" className="cover">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-32 pt-20 sm:px-8 lg:grid-cols-[45fr_55fr] lg:gap-14 lg:pb-28">
        <PortraitPrint />

        <div>
          <p className="mono-label">{typed(0)}</p>
          <h1 id="cover-title" className="mt-6 font-display text-[2.3rem] leading-[1.12] sm:text-5xl lg:text-[3.3rem]">
            {typed(1)}
          </h1>
          <div className="mt-8 max-w-xl space-y-3 text-lg leading-relaxed">
            {cover.lines.map((_, i) => (
              <p key={i}>{typed(i + 2)}</p>
            ))}
          </div>
          <ul className="mt-10 space-y-3">
            <li>
              <a className="typed-link" href="#cases">
                → Open the case files
              </a>
            </li>
            <li>
              {cv === "no" ? (
                <a className="typed-link" href="#contact">
                  → CV available on request
                </a>
              ) : (
                <a className="typed-link" href={identity.cv} download>
                  → Download CV
                </a>
              )}
            </li>
          </ul>
        </div>
      </div>

      <a href="#about" className={`contents-note ${done ? "is-ready" : ""}`}>
        <span>
          Contents: {caseFiles.length} case files · {certificates.length} certificates · 1 award
        </span>
        <svg width="12" height="34" viewBox="0 0 12 34" fill="none" aria-hidden="true">
          <path d="M6 1 V32 M1 27 L6 32 L11 27" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </a>
    </section>
  );
}
