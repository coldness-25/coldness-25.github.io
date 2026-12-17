// The real figures behind the "full stop" section: the NHS Lanarkshire project.
// Inputs are Public Health Scotland, bowel screening KPIs 2023/25 (bowel_kpi.xlsx):
// uptake from sheet KPI_2 (K35:K39 for Lanarkshire), people invited from Table A3.
// Order: most deprived fifth first. Everything else is calculated from these.
export const areas = [
  { name: "Most deprived", short: "Most deprived", invited: 59367, uptake: 53.21811781 },
  { name: "Second", short: "Second", invited: 61222, uptake: 60.0487 },
  { name: "Middle", short: "Middle", invited: 41943, uptake: 64.5662 },
  { name: "Fourth", short: "Fourth", invited: 43057, uptake: 68.9807 },
  { name: "Least deprived", short: "Least deprived", invited: 33516, uptake: 72.53252178 },
];
const scotland = [
  [354790, 52.2518],
  [370351, 60.198],
  [404430, 66.9181],
  [410337, 70.9098],
  [383980, 74.3927],
];
export const source = { sheet: "KPI_2", cell: "K39", value: "53.21811781" };
export const gap = areas[4].uptake - areas[0].uptake;

// Slope index of inequality: the population-weighted line through all five
// groups. PHS publishes 26.868 for Scotland (KPI_2, cell S97).
function slopeIndex(rows: number[][]) {
  const n = rows.reduce((s, [p]) => s + p, 0);
  let seen = 0;
  const pts = rows.map(([p, u]) => {
    const x = (seen + p / 2) / n;
    seen += p;
    return [p / n, x, u];
  });
  const mx = pts.reduce((s, [w, x]) => s + w * x, 0), my = pts.reduce((s, [w, , y]) => s + w * y, 0);
  return pts.reduce((s, [w, x, y]) => s + w * (x - mx) * (y - my), 0) / pts.reduce((s, [w, x]) => s + w * (x - mx) ** 2, 0);
}
export const mySlope = slopeIndex(scotland);
export const publishedSlope = 26.868337;

// From the submitted report: share of 20,000 random weightings in which one of
// the two lead actions ranked first, and the automated checks on the report.
export const ranked = { share: 86, weightings: 20000, checks: 340 };
