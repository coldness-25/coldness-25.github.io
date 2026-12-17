import { useEffect, useState } from "react";
import { identity, sections } from "../data/profile";
import { ArchiveDialog } from "./ArchiveDialog";

function useActiveSection() {
  const [active, setActive] = useState<string>(sections[0].id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Navigation() {
  const active = useActiveSection();
  const [tocOpen, setTocOpen] = useState(false);

  return (
    <>
      <nav className="index-tabs" aria-label="Index">
        <ul>
          {sections.map((s) => (
            <li key={s.id}>
              <a className="index-tab" href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button type="button" className="typed-button index-button" aria-haspopup="dialog" onClick={() => setTocOpen(true)}>
        Index
      </button>

      <ArchiveDialog open={tocOpen} onClose={() => setTocOpen(false)} labelledBy="toc-title" className="max-w-md!">
        <div className="dialog-scroll bg-paper">
          <div className="dialog-bar">
            <span id="toc-title" className="mono-label">
              Table of contents
            </span>
            <button type="button" className="typed-button" onClick={() => setTocOpen(false)}>
              Close
            </button>
          </div>
          <nav aria-label="Table of contents" className="toc px-6 py-4">
            <ol className="m-0 list-none p-0">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={() => setTocOpen(false)} aria-current={active === s.id ? "true" : undefined}>
                    <span className="font-mono text-[0.75rem] text-meta">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-xl">{s.label}</span>
                    <span className="leader" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 border-t border-ink/30 pt-4">
              <a className="typed-link" href={identity.cv} download>
                → Download CV
              </a>
            </p>
          </nav>
        </div>
      </ArchiveDialog>
    </>
  );
}
