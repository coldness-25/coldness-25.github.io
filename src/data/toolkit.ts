// The 36 skills, where each was used, and the projects they link to.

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
    { cap: "SQL", name: "SQL data mapping and reconciliation", cat: "data", usedIn: "Accenture" },
    { cap: "Excel", name: "Excel (Solver, VBA)", cat: "data", usedIn: "Case 01 NHS, Accenture, MSc MAD Ltd forecasting" },
    { cap: "Power BI", name: "Power BI", cat: "data", usedIn: "PL-300 certification, Accenture" },
    { cap: "Python", name: "Python", cat: "data", usedIn: "Case 01 NHS bowel screening" },
    { cap: "Postman", name: "Postman API testing", cat: "data", usedIn: "Accenture" },
    { cap: "JIRA", name: "JIRA, Azure DevOps, ServiceNow", cat: "data", usedIn: "Accenture" },
  ],
  [
    { cap: "UAT", name: "User acceptance testing", cat: "ba", usedIn: "Accenture" },
    { cap: "RTM", name: "Requirements traceability matrix", cat: "ba", usedIn: "Accenture" },
    { cap: "Stories", name: "User stories and acceptance criteria", cat: "ba", usedIn: "Accenture" },
    { cap: "BRD / FRD", name: "Business and functional requirements documents", cat: "ba", usedIn: "Accenture" },
    { cap: "As-is / To-be", name: "As-is and to-be process mapping, gap analysis", cat: "ba", usedIn: "Accenture" },
    { cap: "Workshops", name: "Stakeholder workshops", cat: "ba", usedIn: "Accenture" },
  ],
  [
    { cap: "Backlog", name: "Backlog refinement and prioritisation", cat: "ba", usedIn: "Accenture" },
    { cap: "CR impact", name: "Change request impact assessment", cat: "ba", usedIn: "Accenture" },
    { cap: "Stake\u00ADholders", name: "Stakeholder analysis (power-interest, CATWOE)", cat: "ba", usedIn: "Case 01 NHS, MSc Amazon" },
    { cap: "Personas", name: "Personas and journey maps", cat: "ba", usedIn: "Case 02 Census 2031" },
    { cap: "Agile", name: "Agile/Scrum: stand-ups, sprint planning, reviews, retros", cat: "delivery", usedIn: "Accenture" },
    { cap: "PI planning", name: "PI planning (contributed)", cat: "delivery", usedIn: "Accenture" },
  ],
  [
    { cap: "CATWOE", name: "CATWOE", cat: "decision", usedIn: "Case 01 NHS bowel screening" },
    { cap: "MCDA", name: "Multi-criteria decision analysis", cat: "decision", usedIn: "Case 01 NHS, Case 03 GlobalTech, MSc Amazon" },
    { cap: "SMAA", name: "SMAA", cat: "decision", usedIn: "Case 01 NHS bowel screening" },
    { cap: "Root cause", name: "Root cause analysis (Ishikawa, fault tree, 7S)", cat: "decision", usedIn: "Case 04 WB Alloys, Case 03 GlobalTech" },
    { cap: "Options", name: "Options appraisal", cat: "decision", usedIn: "Case 04 WB Alloys, MSc TSMC strategy" },
    { cap: "Biz case", name: "Business case and cost of doing nothing", cat: "decision", usedIn: "Case 04 WB Alloys, Case 03 GlobalTech" },
  ],
  [
    { cap: "Impact × Effort", name: "Impact/feasibility prioritisation", cat: "decision", usedIn: "Case 02 Census 2031" },
    { cap: "Scenarios", name: "Scenario planning (Intuitive Logics)", cat: "decision", usedIn: "MSc TSMC strategy" },
    { cap: "Monte Carlo", name: "Monte Carlo simulation", cat: "quant", usedIn: "Case 01 NHS bowel screening" },
    { cap: "Sensi\u00ADtivity", name: "Sensitivity analysis", cat: "quant", usedIn: "Case 01 NHS, Case 02 Census 2031" },
    { cap: "Forecasting", name: "Forecasting (Holt-Winters)", cat: "quant", usedIn: "MSc MAD Ltd forecasting" },
    { cap: "MILP", name: "Linear and mixed-integer programming", cat: "quant", usedIn: "MSc solar and scheduling models" },
  ],
  [
    { cap: "Release", name: "Release readiness and sign-off", cat: "delivery", usedIn: "Accenture" },
    { cap: "Risk log", name: "Risk, issue and change registers", cat: "delivery", usedIn: "Accenture" },
    { cap: "Status", name: "Status and exception reporting", cat: "delivery", usedIn: "Accenture" },
    { cap: "Roadmaps", name: "Phased roadmaps with gates", cat: "delivery", usedIn: "Case 04 WB Alloys" },
    { cap: "WCAG 2.2", name: "WCAG 2.2 AA accessibility testing", cat: "delivery", usedIn: "Case 03 GlobalTech" },
    { cap: "AI tools", name: "AI tools: Claude Code, GitHub Copilot, Lovable", cat: "delivery", usedIn: "Case 01 NHS, Case 03 GlobalTech, GH-300 certification" },
  ],
];

export type Project = { id: string; code: string; name: string };

export const projects: Project[] = [
  { id: "ACC", code: "JOB", name: "Accenture" },
  { id: "01", code: "01", name: "NHS" },
  { id: "02", code: "02", name: "Census 2031" },
  { id: "03", code: "03", name: "GlobalTech" },
  { id: "04", code: "04", name: "WB Alloys" },
  { id: "MSc", code: "MSC", name: "Other MSc work" },
  { id: "PL-300", code: "CERT", name: "PL-300" },
  { id: "GH-300", code: "CERT", name: "GH-300" },
];

// Links are read out of the "used in" text, so they cannot drift.
export const skills = rows.flat().map((k, i) => ({
  i,
  cap: k.cap.replace(/\u00AD/g, ""),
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
