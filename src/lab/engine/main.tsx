// Local prototypes for the Engine Room section: engine-lab.html is not a build entry, so none of this ships.
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "../../styles.css";
import "../../studio.css";
import "./engine.css";
import { Machine } from "./Machine";
import { Thread } from "./Thread";
import { AuditDive } from "../../components/studio/AuditDive";

const ideas = [
  { id: "zoom", key: "A", name: "The full stop", View: () => <AuditDive onOpen={() => (location.href = "/#works")} /> },
  { id: "machine", key: "B", name: "The machine", View: Machine },
  { id: "thread", key: "C", name: "The thread", View: Thread },
];
const find = () => Math.max(0, ideas.findIndex((s) => s.id === location.hash.slice(1)));

function Lab() {
  const [i, setI] = useState(find);
  useEffect(() => {
    const f = () => {
      setI(find());
      scrollTo(0, 0);
    };
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  const { View, id } = ideas[i];
  return (
    <main>
      <View key={id} />
      <nav className="el-switch" aria-label="Engine room ideas">
        {ideas.map((s, n) => (
          <a key={s.id} href={`#${s.id}`} aria-current={n === i ? "true" : undefined}>{s.key}<span> {s.name}</span></a>
        ))}
      </nav>
    </main>
  );
}
history.scrollRestoration = "manual";
createRoot(document.getElementById("root")!).render(<Lab />);
