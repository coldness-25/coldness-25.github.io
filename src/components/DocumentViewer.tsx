import { certificates, type ArchiveDocument } from "../data/profile";
import { useFileExists } from "../hooks/useFileExists";
import { ArchiveDialog } from "./ArchiveDialog";

type Props = { doc: ArchiveDocument | null; onClose: () => void };

// A dark lightbox: the certificate sits centred and fully inside the frame,
// with the verified details underneath.
export function DocumentViewer({ doc, onClose }: Props) {
  const status = useFileExists(doc?.file);
  const isMicrosoft = doc ? certificates.some((c) => c.id === doc.id) : false;
  const showRecord = !!doc?.printIncomplete && !!doc.credential;

  return (
    <ArchiveDialog open={doc !== null} onClose={onClose} labelledBy="doc-title" className="cert-lightbox">
      {doc && (
        <div className="lb">
          <header className="lb-head">
            <div>
              <p className="lb-kicker">
                {doc.code}
                {isMicrosoft ? " · MICROSOFT LEARN" : ""}
                {doc.date ? ` · ${doc.date.toUpperCase()}` : ""}
              </p>
              <h2 id="doc-title" className="lb-title">
                {doc.title}
              </h2>
            </div>
            <button type="button" className="lb-close" onClick={onClose} autoFocus aria-label="Close">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5" />
              </svg>
            </button>
          </header>

          <div className="lb-stage">
            {showRecord && doc.credential ? (
              <CredentialRecord doc={doc} />
            ) : status === "yes" ? (
              doc.kind === "pdf" ? (
                <iframe src={`${doc.file}#view=Fit&toolbar=0`} title={`${doc.code}: ${doc.title}`} />
              ) : (
                <img src={doc.file} alt={doc.alt ?? doc.title} />
              )
            ) : (
              <p className="lb-empty">{status === "checking" ? "Fetching the file" : "Document to follow"}</p>
            )}
          </div>

          {(doc.credential || (status === "yes" && !showRecord) || doc.verifyUrl) && (
            <footer className="lb-foot">
              {doc.credential && (
                <dl className="lb-facts">
                  <div>
                    <dt>Holder</dt>
                    <dd>{doc.credential.holder}</dd>
                  </div>
                  <div>
                    <dt>Earned</dt>
                    <dd>{doc.credential.earned}</dd>
                  </div>
                  <div>
                    <dt>Valid until</dt>
                    <dd>{doc.credential.expires}</dd>
                  </div>
                  <div>
                    <dt>Credential ID</dt>
                    <dd className="mono">{doc.credential.credentialId}</dd>
                  </div>
                </dl>
              )}
              {doc.note && <p className="lb-note">{doc.note}</p>}
              <div className="lb-actions">
                {status === "yes" && !showRecord && (
                  <a className="btn btn-secondary" href={doc.file} target="_blank" rel="noopener noreferrer">
                    Full size <span aria-hidden="true">↗</span>
                  </a>
                )}
                {doc.verifyUrl && (
                  <a className="btn btn-primary" href={doc.verifyUrl} target="_blank" rel="noopener noreferrer">
                    Verify on Microsoft Learn <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </footer>
          )}
        </div>
      )}
    </ArchiveDialog>
  );
}

function CredentialRecord({ doc }: { doc: ArchiveDocument }) {
  const c = doc.credential!;
  return (
    <div className="cred">
      <div className="cred-band" aria-hidden="true" />
      <div className="cred-body">
        <p className="cred-kicker">CREDENTIAL RECORD · {doc.code}</p>
        <p className="cred-holder">{c.holder}</p>
        <p className="cred-line">has passed all requirements for</p>
        <p className="cred-title">Microsoft Certified: {doc.title.replace(/^Microsoft\s+/, "")}</p>
        <div className="cred-seal" aria-hidden="true">
          <span>{doc.code}</span>
          <i>✓</i>
        </div>
        <p className="cred-note">Details as issued on Microsoft Learn.</p>
      </div>
    </div>
  );
}
