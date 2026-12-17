import type { ReactNode } from "react";

export function PaperClip({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 64" fill="none" aria-hidden="true">
      <path
        d="M8 20 V48 A4 4 0 0 0 16 48 V8 A6 6 0 0 0 4 8 V52 A8 8 0 0 0 20 52 V16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandRule() {
  return (
    <svg viewBox="0 0 100 7" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M1 4.5 C 18 2.5, 34 6, 52 3.8 S 84 2.6, 99 4.6"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

type SectionProps = {
  id: string;
  number: string;
  label: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
};

export function Section({ id, number, label, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="archive-section">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="section-head">
          <p className="mono-label">
            File section {number} · {label}
          </p>
          <h2 id={`${id}-title`} className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-ink/80">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
