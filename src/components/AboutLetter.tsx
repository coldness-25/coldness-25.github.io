import { identity, letter } from "../data/profile";
import { Section } from "./Marks";

export function AboutLetter() {
  return (
    <Section id="about" number="02" label="About" title="A letter of introduction">
      <article className="letter">
        <header className="letterhead">
          <p className="font-display text-2xl tracking-[0.08em] uppercase sm:text-3xl">{identity.name}</p>
          <p className="mono-label mt-2">
            {identity.location} · {identity.email}
          </p>
        </header>

        <p className="mt-8 text-right font-mono text-sm text-meta">{letter.dateLine}</p>
        <p className="mt-8">{letter.salutation}</p>
        <div className="mt-5 space-y-5">
          {letter.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <p className="mt-10">{letter.closing}</p>
        <p className="signature mt-2" aria-hidden="true">
          {letter.signature}
        </p>
        <p className="mono-label mt-1">
          <span className="sr-only">{letter.signature}, </span>
          {letter.signatureTitle}
        </p>
      </article>
    </Section>
  );
}
