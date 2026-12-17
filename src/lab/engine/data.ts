// One small demo model shared by every version. Nothing shown is typed in by
// hand: margins, flags and the recommendation are all worked out from these rows.
const FLOOR = 0.1;
const source = [
  { id: 1020, region: "Central", volume: 708, crm: 14.6, billing: 14.06, cost: 13.05 }, // digits swapped in the CRM
  { id: 1021, region: "Glasgow", volume: 264, crm: 11.95, billing: 11.95, cost: 9.23 },
  { id: 1022, region: "Lanark", volume: 204, crm: 26.17, billing: 26.17, cost: 17.85 },
  { id: 1023, region: "Clyde", volume: 608, crm: 34.33, billing: 34.33, cost: 30.24 },
  { id: 1024, region: "North", volume: 839, crm: 16.19, billing: 16.19, cost: 10.9 },
  { id: 1025, region: "South", volume: 324, crm: 35.21, billing: 35.21, cost: 33.31 },
  { id: 1026, region: "East", volume: 864, crm: 10.24, billing: 10.24, cost: 9.8 },
  { id: 1027, region: "West", volume: 155, crm: 21.4, billing: 21.4, cost: 16.9 },
];
const margin = (price: number, cost: number) => (price - cost) / price;

export const deals = source.map((d) => {
  const m = margin(d.billing, d.cost);
  const low = m < FLOOR;
  const target = low ? Math.ceil((d.cost / (1 - FLOOR)) * 100) / 100 : d.billing;
  return { ...d, margin: m, crmMargin: margin(d.crm, d.cost), low, target, gain: (target - d.billing) * d.volume, clash: d.crm !== d.billing };
});
export type Deal = (typeof deals)[number];
export const low = deals.filter((d) => d.low);
export const gain = low.reduce((s, d) => s + d.gain, 0);
export const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
export const gbp = (n: number) => n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
