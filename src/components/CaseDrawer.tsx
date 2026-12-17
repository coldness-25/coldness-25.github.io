import { useState, type CSSProperties } from "react";
import { caseFiles, categories, type Category } from "../data/profile";
import { Section } from "./Marks";

type Filter = "all" | Category;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...(Object.keys(categories) as Category[]).map((id) => ({ id, label: categories[id].label })),
];

// Real filing drawers stagger their tabs so every label stays readable.
const tabPositions = ["0px", "calc(50% - 46px)", "calc(100% - 92px)"];

export function CaseDrawer({ onOpen }: { onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? caseFiles : caseFiles.filter((c) => c.category === filter);

  return (
    <Section
      id="cases"
      number="04"
      label="Case files"
      title="Projects"
      intro="Fourteen case files, in the order I would hand them to you. Open a folder to read the file."
    >
      <div role="group" aria-label="Filter the case files" className="drawer-labels">
        {filters.map((f) => (
          <button key={f.id} type="button" className="drawer-label" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="drawer">
        <p className="drawer-plate mono-label" aria-live="polite">
          Case files · {visible.length} of {caseFiles.length} shown
        </p>
        <ul className="folder-grid">
          {visible.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className={`folder ${c.priority ? "folder--priority" : ""}`}
                style={{ "--tab-x": tabPositions[Number(c.number) % 3] } as CSSProperties}
                onClick={(e) => {
                  e.currentTarget.focus({ preventScroll: true });
                  onOpen(c.id);
                }}
              >
                <span className="folder-tab">CASE {c.number}</span>
                <span className="folder-title">{c.shortTitle}</span>
                <span className="folder-meta">{categories[c.category].label}</span>
                {c.priority && <span className="stamp stamp--small folder-priority">Priority</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
