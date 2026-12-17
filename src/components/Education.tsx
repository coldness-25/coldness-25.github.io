import { education } from "../data/profile";
import { Section } from "./Marks";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="record-row">
      <span>{label}</span>
      <span className="leader" aria-hidden="true" />
      <span className="mark">{value}</span>
    </div>
  );
}

export function Education() {
  const { msc, undergraduate } = education;
  return (
    <Section id="education" number="07" label="Education" title="Education">
      <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
        <article className="transcript">
          <p className="mono-label">Academic record · {msc.dates}</p>
          <h3 className="mt-3 font-display text-2xl leading-snug sm:text-3xl">{msc.award}</h3>
          <p className="mt-1 text-ink/80">{msc.institution}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="stamp">{msc.result}</span>
            <span className="font-mono text-[0.8rem]">{msc.scholarship}</span>
          </div>
          <div className="mt-8 border-t border-ink/60 pt-2">
            <p className="mono-label mb-1 mt-3">Assessed work · Mark</p>
            {msc.records.map((r) => (
              <Row key={r.item} label={r.item} value={r.mark} />
            ))}
          </div>
        </article>

        <article className="transcript self-start">
          <p className="mono-label">Academic record · {undergraduate.dates}</p>
          <h3 className="mt-3 font-display text-2xl leading-snug">{undergraduate.award}</h3>
          <p className="mt-1 text-ink/80">{undergraduate.institution}</p>
          <div className="mt-8 border-t border-ink/60 pt-2">
            <Row label="Result" value={undergraduate.result} />
          </div>
        </article>
      </div>
    </Section>
  );
}
