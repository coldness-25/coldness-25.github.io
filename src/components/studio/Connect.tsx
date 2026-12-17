import { identity } from "../../data/profile";
import { Button } from "./RollText";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5h18v14H3z M3 6l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function Connect() {
  return (
    <section id="contact" className="connect" aria-labelledby="connect-title">
      <div className="section-bar">
        <span className="wordmark" aria-hidden="true">
          Phaneendra
          <br />
          Yeminedi
        </span>
        <span className="connect-label">Connect</span>
      </div>
      <div className="connect-body">
        <div className="connect-phone">
          <div className="phone-stage">
            <svg className="ring-waves left" viewBox="0 0 60 120" aria-hidden="true">
              <path d="M50 20 Q20 60 50 100" />
              <path d="M38 8 Q2 60 38 112" />
              <path d="M26 0 Q-14 60 26 120" />
            </svg>
            <div className="phone-body">
              {/* Photo: "Alt Telefon", Wikimedia Commons, public domain. Cut out and converted to black and white. */}
              <img src="/telephone.webp" alt="Vintage black rotary telephone, ringing" width={993} height={788} loading="lazy" />
            </div>
            <svg className="ring-waves right" viewBox="0 0 60 120" aria-hidden="true">
              <path d="M10 20 Q40 60 10 100" />
              <path d="M22 8 Q58 60 22 112" />
              <path d="M34 0 Q74 60 34 120" />
            </svg>
            <span className="phone-shadow" aria-hidden="true" />
            <span className="ring-label" aria-hidden="true">RING · RING</span>
          </div>
        </div>
        <div className="connect-copy">
          <p className="mono-line">A good analysis starts with a good question.</p>
          <h2 id="connect-title">Let's turn your messy problem into a clear decision.</h2>
          <p className="connect-text">
            I'm looking for {identity.lookingFor} Based in{" "}
            {identity.location}. Tell me what you're working on.
          </p>
          <div className="connect-actions">
            <Button label="Send an email" href={`mailto:${identity.email}`} icon={<MailIcon />} />
            <Button label="Connect on LinkedIn" href={identity.linkedin} external variant="secondary" icon={<LinkedInIcon />} />
          </div>
          <p className="mono-small">{identity.email}</p>
        </div>
        <div className="socials">
          <a href={identity.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={identity.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
        </div>
      </div>
      <footer className="foot">
        <span>© 2026 {identity.name}</span>
        <span>{identity.languages}</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </section>
  );
}
