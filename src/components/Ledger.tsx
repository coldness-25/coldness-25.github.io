import { useId, useState } from "react";
import { additionalWork, ledger, type LedgerEntry } from "../data/profile";
import { Section } from "./Marks";

type OpenDocument = (id: string) => void;

function LedgerRow({
  entry,
  defaultOpen = false,
  onOpenDocument,
}: {
  entry: LedgerEntry;
  defaultOpen?: boolean;
  onOpenDocument: OpenDocument;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const award = entry.award;

  return (
    <div className={`ledger-row ${open ? "is-open" : ""}`}>
      <div className="ledger-line">
        <span className="ledger-date">{entry.dates}</span>
        <button type="button" className="ledger-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <span className="ledger-role">{entry.role}</span>
          <span className="ledger-org">
            {entry.organisation} · {entry.place}
          </span>
          <span className="ledger-fold" aria-hidden="true">
            {open ? "− Fold the entry away" : "+ Turn down the fold"}
          </span>
        </button>
        <span className="ledger-ref">
          {award && (
            <button
              type="button"
              className="stamp--button"
              onClick={(e) => {
                e.currentTarget.focus({ preventScroll: true });
                onOpenDocument(award.documentId);
              }}
            >
              {award.label}
              <span className="sr-only">: view the award certificate</span>
            </button>
          )}
        </span>
      </div>

      <div id={panelId} className="fold-panel" inert={!open}>
        <div>
          <div className="ledger-detail">
            {entry.summary && <p className="text-ink/80">{entry.summary}</p>}
            <ul>
              {entry.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {entry.lesson && (
              <blockquote className="mt-6 border-l-2 border-oxblood/60 pl-4 italic text-ink/85">
                <span className="mono-label not-italic">A lesson from this post</span>
                <span className="mt-1 block">{entry.lesson}</span>
              </blockquote>
            )}
            {entry.tools && (
              <p className="mt-5 font-mono text-[0.8rem] text-meta">
                <span className="font-medium uppercase tracking-[0.12em]">Tools:</span> {entry.tools}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Ledger({ onOpenDocument }: { onOpenDocument: OpenDocument }) {
  return (
    <Section
      id="ledger"
      number="03"
      label="Ledger"
      title="Experience"
      intro="Entries in date order. Turn down a fold to read the full entry; the stamp beside Accenture opens the award certificate."
    >
      <div className="ledger">
        <div className="ledger-head" aria-hidden="true">
          <span>Date</span>
          <span>Particulars</span>
          <span className="text-right">Ref.</span>
        </div>
        {ledger.map((entry) => (
          <LedgerRow key={entry.role} entry={entry} defaultOpen onOpenDocument={onOpenDocument} />
        ))}
      </div>

      <h3 className="mono-label mb-4 mt-14">Additional work</h3>
      <div className="ledger ledger--sub">
        {additionalWork.map((entry) => (
          <LedgerRow key={entry.role} entry={entry} onOpenDocument={onOpenDocument} />
        ))}
      </div>
    </Section>
  );
}
