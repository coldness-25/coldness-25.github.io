import { useState, type FormEvent } from "react";
import { identity } from "../data/profile";
import { Section } from "./Marks";

// No backend: the telegram is handed to the visitor's own mail app.
export function Contact() {
  const [sent, setSent] = useState(false);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Telegram from ${name}`;
    const body = `${message}\n\nFrom: ${name}${from ? `\nReply to: ${from}` : ""}`;
    window.location.href = `mailto:${identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Section id="contact" number="08" label="Contact" title="Send a telegram" intro={`I'm looking for ${identity.lookingFor}`}>
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <form className="telegram" onSubmit={send}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/60 pb-3">
            <p className="font-display text-3xl tracking-[0.12em] uppercase">Telegram</p>
            <p className="mono-label">To: {identity.shortName} · Glasgow</p>
          </div>
          <label className="telegram-field">
            <span className="mono-label">Your name</span>
            <input className="telegram-input" name="name" autoComplete="name" required />
          </label>
          <label className="telegram-field">
            <span className="mono-label">Your email, for the reply</span>
            <input className="telegram-input" name="email" type="email" autoComplete="email" />
          </label>
          <label className="telegram-field">
            <span className="mono-label">Message</span>
            <textarea className="telegram-input" name="message" rows={5} required />
          </label>
          <button type="submit" className="stamp-send">
            Send
          </button>
          <p className="mt-4 font-mono text-[0.75rem] text-meta" aria-live="polite">
            {sent ? "Your mail app should now open with the telegram ready to send." : "Sending opens your own mail app."}
          </p>
        </form>

        <address className="not-italic">
          <p className="mono-label">Address lines</p>
          <dl className="mt-5 space-y-5 font-mono text-[0.9rem]">
            <div>
              <dt className="mono-label">Email</dt>
              <dd className="m-0 mt-1">
                <a className="typed-link" href={`mailto:${identity.email}`}>
                  {identity.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono-label">LinkedIn</dt>
              <dd className="m-0 mt-1">
                <a className="typed-link" href={identity.linkedin} target="_blank" rel="noopener noreferrer">
                  {identity.linkedinLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono-label">GitHub</dt>
              <dd className="m-0 mt-1">
                <a className="typed-link" href={identity.github} target="_blank" rel="noopener noreferrer">
                  {identity.githubLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono-label">Location</dt>
              <dd className="m-0 mt-1">{identity.location}</dd>
            </div>
            <div>
              <dt className="mono-label">Languages</dt>
              <dd className="m-0 mt-1">{identity.languages}</dd>
            </div>
          </dl>
        </address>
      </div>
    </Section>
  );
}
