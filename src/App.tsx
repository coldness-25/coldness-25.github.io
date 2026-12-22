import { useCallback, useEffect, useState } from "react";
import { certificates, otherDocuments } from "./data/profile";
import { CaseFileDialog } from "./components/CaseFileDialog";
import { DocumentViewer } from "./components/DocumentViewer";
import { About } from "./components/studio/About";
import { AuditDive } from "./components/studio/AuditDive";
import { Connect } from "./components/studio/Connect";
import { Record } from "./components/studio/Record";
import { Services } from "./components/studio/Services";
import { SwarmHero } from "./components/studio/SwarmHero";
import { Switchboard } from "./components/studio/Switchboard";
import { TopNav } from "./components/studio/TopNav";
import { Works } from "./components/studio/Works";

const documents = [...certificates, ...otherDocuments];

export default function App() {
  const [caseId, setCaseId] = useState<string | null>(null);
  const [docId, setDocId] = useState<string | null>(null);
  const closeCase = useCallback(() => setCaseId(null), []);
  const closeDoc = useCallback(() => setDocId(null), []);
  const doc = documents.find((d) => d.id === docId) ?? null;

  // The browser tries to jump to #about before React has rendered the page,
  // so it finds nothing and stays at the top. Jump once the sections exist,
  // and again when the address changes (back/forward, pasted links).
  useEffect(() => {
    const jumpToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start" });
    };
    const frame = requestAnimationFrame(jumpToHash);
    window.addEventListener("hashchange", jumpToHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", jumpToHash);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to the main content
      </a>
      <TopNav />
      <main id="main">
        <SwarmHero />
        <About />
        {/* Experience comes straight after the introduction: it is what a
            recruiter looks for first. */}
        <Record onOpenDocument={setDocId} />
        <AuditDive onOpen={setCaseId} />
        <Works onOpen={setCaseId} />
        <Services onOpen={setCaseId} />
        <Switchboard />
        <Connect />
      </main>
      <CaseFileDialog caseId={caseId} onClose={closeCase} onSelect={setCaseId} />
      <DocumentViewer doc={doc} onClose={closeDoc} />
    </>
  );
}
