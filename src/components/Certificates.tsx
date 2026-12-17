import { useState } from "react";
import { certificates, otherDocuments, plannedCertificates, type ArchiveDocument } from "../data/profile";
import { useFileExists } from "../hooks/useFileExists";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { Section } from "./Marks";

type OpenDocument = (id: string) => void;

function DocFolder({ doc, onOpen, small = false }: { doc: ArchiveDocument; onOpen: OpenDocument; small?: boolean }) {
  const status = useFileExists(doc.file);
  const reduced = usePrefersReducedMotion();
  const [opening, setOpening] = useState(false);
  const missing = status === "no";

  const open = (button: HTMLButtonElement) => {
    if (missing || opening) return;
    // Safari does not focus buttons on click; focus it so the dialog can hand focus back.
    button.focus({ preventScroll: true });
    if (reduced) {
      onOpen(doc.id);
      return;
    }
    setOpening(true);
    window.setTimeout(() => {
      onOpen(doc.id);
      window.setTimeout(() => setOpening(false), 450);
    }, 360);
  };

  return (
    <button
      type="button"
      className={`doc-folder ${small ? "doc-folder--small" : ""} ${opening ? "is-opening" : ""} ${missing ? "is-missing" : ""}`}
      aria-disabled={missing || undefined}
      onClick={(e) => open(e.currentTarget)}
    >
      <span className="doc-folder-back" aria-hidden="true" />
      <span className="doc-folder-tab">
        {doc.code}
        {doc.date ? ` · ${doc.date}` : ""}
      </span>
      <span className="doc-folder-sheet" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="doc-folder-front">
        <span className="doc-folder-title">{doc.title}</span>
        <span className={`mono-label ${missing ? "text-oxblood!" : ""}`}>
          {missing ? "Document to follow" : status === "checking" ? "Checking the file" : "Open the folder"}
        </span>
      </span>
    </button>
  );
}

export function Certificates({ onOpen }: { onOpen: OpenDocument }) {
  return (
    <Section
      id="certificates"
      number="05"
      label="Certificates"
      title="Certificates"
      intro="Each folder holds the original document. Open one to read it, or to verify it with the issuer."
    >
      <ul className="grid list-none gap-x-6 gap-y-14 p-0 pt-6 sm:grid-cols-3">
        {certificates.map((doc) => (
          <li key={doc.id}>
            <DocFolder doc={doc} onOpen={onOpen} />
          </li>
        ))}
      </ul>

      <h3 className="mono-label mb-10 mt-16">Other documents</h3>
      <ul className="grid list-none gap-x-6 gap-y-12 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {otherDocuments.map((doc) => (
          <li key={doc.id}>
            <DocFolder doc={doc} onOpen={onOpen} small />
          </li>
        ))}
      </ul>

      <p className="mt-12 font-mono text-[0.8rem] text-meta">
        <span className="font-medium uppercase tracking-[0.12em]">Planned:</span> {plannedCertificates.join(" · ")}
      </p>
    </Section>
  );
}
