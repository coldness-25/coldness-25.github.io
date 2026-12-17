// The 27 skills, where each was used, and the projects they link to.

export type ToolkitCat = "data" | "ba" | "decision" | "quant" | "delivery";
type Key = { cap: string; name: string; cat: ToolkitCat; usedIn: string; w?: number };

export const toolkitCats: Record<ToolkitCat, string> = {
  data: "Data & tools",
  ba: "Business analysis",
  decision: "Decision analysis",
  quant: "Quantitative methods",
  delivery: "Delivery & quality",
};

export const rows: Key[][] = [
  [
    { cap: "SQL", name: "SQL", cat: "data", usedIn: "Accenture" },
    { cap: "Excel", name: "Excel (Solver, VBA)", cat: "data", usedIn: "Case 06 MAD Ltd, Case 01 NHS, Accenture" },
    { cap: "Power BI", name: "Power BI", cat: "data", usedIn: "PL-300 certification, Accenture" },
    { cap: "Python", name: "Python", cat: "data", usedIn: "Case 01 NHS bowel screening" },
    { cap: "Postman", name: "Postman", cat: "data", usedIn: "Accenture" },
    { cap: "JIRA", name: "JIRA, Azure DevOps, ServiceNow", cat: "data", usedIn: "Accenture" },
  ],
  [
    { cap: "UAT", name: "User acceptance testing", cat: "ba", usedIn: "Accenture" },
    { cap: "RTM", name: "Requirements traceability matrix", cat: "ba", usedIn: "Accenture" },
    { cap: "Stories", name: "Requirements, user stories and acceptance criteria", cat: "ba", usedIn: "Accenture" },
    { cap: "As-is / To-be", name: "As-is and to-be process mapping, gap analysis", cat: "ba", usedIn: "Accenture" },
    { cap: "Personas", name: "Personas and journey maps", cat: "ba", usedIn: "Case 02 Census 2031" },
    { cap: "Workshops", name: "Stakeholder workshops", cat: "ba", usedIn: "Accenture" },
  ],
  [
    { cap: "CATWOE", name: "CATWOE", cat: "decision", usedIn: "Case 01 NHS bowel screening" },
    { cap: "SODA", name: "SODA cognitive mapping", cat: "decision", usedIn: "Case 09 Amazon" },
    { cap: "MCDA", name: "Multi-criteria decision analysis", cat: "decision", usedIn: "Case 01 NHS, Case 03 GlobalTech, Case 09 Amazon" },
    { cap: "SMAA", name: "SMAA", cat: "decision", usedIn: "Case 01 NHS bowel screening" },
    { cap: "Ishikawa", name: "Root cause analysis (Ishikawa, fault tree)", cat: "decision", usedIn: "Case 05 WB Alloys, Case 03 GlobalTech" },
    { cap: "Scenarios", name: "Scenario planning (Intuitive Logics)", cat: "decision", usedIn: "Case 04 TSMC" },
  ],
  [
    { cap: "Monte Carlo", name: "Monte Carlo simulation", cat: "quant", usedIn: "Case 01 NHS bowel screening" },
    { cap: "Holt-Winters", name: "Forecasting (Holt-Winters)", cat: "quant", usedIn: "Case 06 MAD Ltd" },
    { cap: "MILP", name: "Linear and mixed-integer programming", cat: "quant", usedIn: "Case 07 Solar, Case 08 LLM scheduling" },
    { cap: "Sensi\u00ADtivity", name: "Sensitivity analysis", cat: "quant", usedIn: "Case 01 NHS, Case 02 Census 2031" },
    { cap: "WCAG 2.2", name: "WCAG 2.2 AA accessibility testing", cat: "delivery", usedIn: "Case 03 GlobalTech" },
    { cap: "Agile", name: "Agile/Scrum", cat: "delivery", usedIn: "Accenture" },
  ],
  [
    { cap: "Risk log", name: "Risk registers", cat: "delivery", usedIn: "Accenture", w: 1.5 },
    { cap: "AI tools · Claude Code · Copilot · Lovable", name: "AI tools: Claude Code, GitHub Copilot, Lovable", cat: "delivery", usedIn: "Case 01 NHS, Case 03 GlobalTech, GH-300 certification", w: 4.5 },
    { cap: "Release", name: "Release readiness", cat: "delivery", usedIn: "Accenture", w: 1.5 },
  ],
];

export type Project = { id: string; code: string; name: string };

export const projects: Project[] = [
  { id: "ACC", code: "JOB", name: "Accenture" },
  { id: "01", code: "01", name: "NHS" },
  { id: "02", code: "02", name: "Census 2031" },
  { id: "03", code: "03", name: "GlobalTech" },
  { id: "04", code: "04", name: "TSMC" },
  { id: "05", code: "05", name: "WB Alloys" },
  { id: "06", code: "06", name: "MAD Ltd" },
  { id: "07", code: "07", name: "Solar" },
  { id: "08", code: "08", name: "LLM rota" },
  { id: "09", code: "09", name: "Amazon" },
  { id: "PL-300", code: "CERT", name: "PL-300" },
  { id: "GH-300", code: "CERT", name: "GH-300" },
];

// Links are read out of the "used in" text, so they cannot drift.
export const skills = rows.flat().map((k, i) => ({
  i,
  cap: k.cap.startsWith("AI tools") ? "AI tools" : k.cap.replace("\u00AD", ""),
  name: k.name,
  cat: k.cat,
  usedIn: k.usedIn,
  links: k.usedIn.split(", ").map((t) => t.match(/^Case (\d\d)/)?.[1] ?? (t.startsWith("Accenture") ? "ACC" : t.split(" ")[0])),
}));

export const skillsFor = (id: string) => skills.filter((s) => s.links.includes(id));
export const projectName = (id: string) => projects.find((p) => p.id === id)!.name;

// The site's category colours. Navy is too dark for the panel, so quantitative
// methods uses the lighter blue the readout already uses.
export const colour: Record<ToolkitCat, string> = {
  data: "#f3eee4",
  ba: "#efc650",
  decision: "#d6532b",
  quant: "#7fa3d6",
  delivery: "#9db39a",
};
