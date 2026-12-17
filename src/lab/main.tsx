// Local prototypes only: toolkit-lab.html is not a build entry, so none of this ships.
import { createRoot } from "react-dom/client";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "../styles.css";
import "../studio.css";
import "./lab.css";
import { Toolkit } from "../components/studio/Toolkit";
import { Groovebox } from "./Groovebox";
import { Vending } from "./Vending";
import { Departures } from "./Departures";

createRoot(document.getElementById("root")!).render(
  <main className="lab">
    <nav className="lab-nav" aria-label="Ideas">
      <a href="#a">A Keyboard (previous)</a>
      <a href="#b">B Groovebox</a>
      <a href="#c">C Vending machine</a>
      <a href="#d">D Departures</a>
      <a href="/">Current site</a>
    </nav>
    <div id="a">
      <Toolkit />
    </div>
    <Groovebox />
    <Vending />
    <Departures />
  </main>,
);
