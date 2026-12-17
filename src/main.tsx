import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/libre-caslon-display/400.css";
import "@fontsource-variable/source-serif-4/index.css";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/homemade-apple/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/caveat/500.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./styles.css";
import "./studio.css";
import App from "./App";

// A refresh always starts at the hero. Links shared with a section in them
// (such as /#works) still open at that section on a normal visit.
history.scrollRestoration = "manual";
const visit = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
if (visit?.type === "reload") {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
