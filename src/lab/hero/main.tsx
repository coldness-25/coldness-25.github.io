// Local hero prototypes: hero-lab.html is not a build entry, so none of this ships.
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "../../styles.css";
import "../../studio.css";
import "./hero.css";
import { city } from "./city";
import { lens } from "./lens";
import { sky } from "./sky";
import { swarm } from "./swarm";

const scenes = [
  { id: "sky", key: "A", name: "Clear sky", hint: "Move the pointer to part the clouds", start: sky },
  { id: "city", key: "B", name: "Paper city", hint: "Run the pointer over the blocks", start: city },
  { id: "lens", key: "C", name: "The lens", hint: "Drag the glass over the numbers", start: lens },
  { id: "swarm", key: "D", name: "The swarm", hint: "Push the particles around", start: swarm },
] as const;
const stages = ["Raw data", "Structure", "Model", "Decision"];

function Stage({ scene }: { scene: (typeof scenes)[number] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState("");
  const [stage, setStage] = useState(0);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    void Promise.all(["900 40px Montserrat", "800 40px Montserrat", "700 20px 'Space Mono'"].map((f) => document.fonts.load(f))).then(() => {
      if (gone || !ref.current) return;
      try {
        stop = scene.start(ref.current, setStage);
      } catch (e) {
        setError(String(e));
      }
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, [scene]);
  return (
    <section className={`hl hl-${scene.id}`}>
      <canvas ref={ref} aria-hidden="true" />
      <header>
        <span className="wordmark">Phaneendra<br />Yeminedi</span>
        <nav aria-label="Sections">
          {["About", "Works", "Services", "Record", "Connect"].map((n) => (
            <a key={n} href={`/#${n.toLowerCase()}`}>{n}</a>
          ))}
        </nav>
      </header>
      <div className="hl-copy">
        <h1 className={scene.id === "swarm" ? "" : "sr-only"}>Data <br />Decisions</h1>
        <p>Good questions, fewer guesses.</p>
        {scene.id === "swarm" && (
          <ol className="hl-stages" aria-hidden="true">
            {stages.map((s, i) => <li key={s} className={i === stage ? "on" : ""}>{s}</li>)}
          </ol>
        )}
      </div>
      {error && <p className="hl-error" role="alert">{error}</p>}
    </section>
  );
}

function Lab() {
  const find = () => Math.max(0, scenes.findIndex((s) => s.id === location.hash.slice(1)));
  const [i, setI] = useState(find);
  useEffect(() => {
    const onHash = () => setI(find());
    const onKey = (e: KeyboardEvent) => {
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) location.hash = scenes[(find() + step + scenes.length) % scenes.length].id;
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <main>
      <Stage key={scenes[i].id} scene={scenes[i]} />
      <div className="hl-switch">
        <div role="group" aria-label="Hero ideas">
          {scenes.map((s, n) => (
            <a key={s.id} href={`#${s.id}`} aria-current={n === i}>{s.key}<span> {s.name}</span></a>
          ))}
        </div>
        <p>{scenes[i].hint}</p>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<Lab />);
