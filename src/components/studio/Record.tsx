import { additionalWork, certificates, education, ledger, otherDocuments, plannedCertificates } from "../../data/profile";
import { ReleaseMachine } from "./ReleaseMachine";
import { Button, SectionBar } from "./RollText";

const thumbs: Record<string, string | undefined> = {
  pl300: "/certificates/PL-300_Power_BI_Data_Analyst_thumb.png",
  dp300: "/certificates/DP-300_Azure_Database_Administrator_thumb.png",
  gh300: "/certificates/GH-300_GitHub_Copilot_thumb.png",
  ace: "/certificates/ACE_thumb.jpg",
};

export function Record({ onOpenDocument }: { onOpenDocument: (id: string) => void }) {
  const jobs = [...ledger, ...additionalWork];
  const cfolders = [...certificates, otherDocuments[0]];

  return (
    <section id="record" className="record" aria-labelledby="record-title">
      <SectionBar label="THE RECORD · EXPERIENCE AND EDUCATION" />
      <h2 id="record-title" className="giant">
        RECORD<sup>{jobs.length}</sup>
      </h2>

      <ol className="jobs">
        {jobs.map((job, i) => (
          <li key={job.organisation}>
            <details open={i === 0}>
              <summary>
                <span className="job-dates">{job.dates}</span>
                <span className="job-role">{job.role}</span>
                <span className="job-org">
                  {job.organisation} · {job.place}
                </span>
                <span className="job-plus" aria-hidden="true" />
              </summary>
              <div className="job-body">
                {job.summary && <p className="job-summary">{job.summary}</p>}
                <ul>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {job.lesson && <blockquote>“{job.lesson}”</blockquote>}
                {job.tools && <p className="job-tools">{job.tools}</p>}
                {job.award && (
                  <Button label={`Award: ${job.award.label}`} variant="secondary" onClick={() => onOpenDocument(job.award!.documentId)} />
                )}
              </div>
            </details>
            {/* The first job is Accenture, which is what the machine shows. */}
            {i === 0 && <ReleaseMachine />}
          </li>
        ))}
      </ol>

      <div id="education" className="edu">
        <p className="mono-tag">EDUCATION</p>
        <div className="edu-row">
          <span className="edu-result">
            {education.msc.result}
            <small>Expected · MSc final result</small>
          </span>
          <div>
            <h3>{education.msc.award}</h3>
            <p>{education.msc.institution}</p>
            <p className="mono-small">
              {education.msc.dates} · {education.msc.scholarship}
            </p>
          </div>
        </div>
        <div className="edu-row">
          <span className="edu-result">
            {education.undergraduate.result.replace("CGPA ", "")}
            <small>CGPA · UK First-Class equivalent</small>
          </span>
          <div>
            <h3>{education.undergraduate.award}</h3>
            <p>{education.undergraduate.institution}</p>
            <p className="mono-small">
              {education.undergraduate.dates} · {education.undergraduate.result} · {education.undergraduate.ukEquivalent}
            </p>
          </div>
        </div>
      </div>

      <div id="certificates" className="certs">
        <p className="mono-tag">CERTIFICATES · CLICK A FOLDER TO OPEN</p>
        <div className="cfolders">
          {cfolders.map((doc, i) => (
            <button
              key={doc.id}
              type="button"
              className={`cfolder cf-${doc.id}`}
              style={{ ["--r" as string]: `${[-2, 1.5, -1, 2][i % 4]}deg` }}
              onClick={() => onOpenDocument(doc.id)}
              aria-label={`Open certificate: ${doc.title}${doc.credential ? `, valid until ${doc.credential.expires}` : ""}`}
            >
              <span className="cfolder-tab">
                {doc.credential ? `✓ Valid to ${doc.credential.expires.replace(/^\d+ (\w{3})\w*/, "$1")}` : "★ Award"}
              </span>
              <span className="cfolder-paper">
                {thumbs[doc.id] ? <img src={thumbs[doc.id]} alt="" /> : <span className="cfolder-blank">{doc.code}</span>}
              </span>
              <span className="cfolder-front">
                <strong>{doc.code}</strong>
                <span>{doc.title}</span>
                {doc.date && <em>{doc.date}</em>}
              </span>
            </button>
          ))}
        </div>
        <p className="mono-small">
          Also: {otherDocuments[1].title}. Next: {plannedCertificates.join("; ")}.
        </p>
      </div>
    </section>
  );
}
