import { identity } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-ink/60 bg-stock">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="mono-label m-0">End of file · PY-2026 · Compiled in Glasgow</p>
        <p className="m-0 flex flex-wrap gap-5">
          <a className="typed-link" href={`mailto:${identity.email}`}>
            Email
          </a>
          <a className="typed-link" href={identity.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="typed-link" href={identity.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="typed-link" href="#cover">
            Back to the cover
          </a>
        </p>
      </div>
    </footer>
  );
}
