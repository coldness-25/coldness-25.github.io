import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

// A 3D, always-running illustration: API calls stream into a spreadsheet,
// formulas recalculate, and a chart updates. Demo data only.

type Row = { id: number; region: string; volume: number; price: number; margin: number; ok: boolean };

const regions = ["North", "South", "East", "West", "Central", "Glasgow", "Lanark", "Clyde"];
const endpoints = ["/v2/deals", "/v2/prices", "/v2/regions", "/v2/approvals", "/v2/volumes", "/v2/fx-rates"];
const formulas = [
  "=SUMPRODUCT(C2:C40, D2:D40)",
  "=XLOOKUP(B7, Regions!A:A, Regions!C:C)",
  "=IF(E7<Floor, \"REVIEW\", \"OK\")",
  "=AVERAGEIFS(E:E, B:B, \"Glasgow\")",
  "=FORECAST.ETS(A41, E2:E40, A2:A40)",
  "=ROUND((D7-Cost)/D7, 3)",
];

function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function makeRow(n: number): Row {
  const volume = Math.round(120 + seeded(n) * 880);
  const price = +(9 + seeded(n + 1) * 31).toFixed(2);
  const margin = +(4 + seeded(n + 2) * 34).toFixed(1);
  return { id: 1000 + n, region: regions[n % regions.length], volume, price, margin, ok: margin >= 10 };
}

function makeLog(n: number) {
  const key = Math.floor(seeded(n + 7) * 0xffff)
    .toString(16)
    .padStart(4, "0");
  const ms = Math.round(18 + seeded(n + 3) * 90);
  return { id: n, text: `GET ${endpoints[n % endpoints.length]}?page=${(n % 9) + 1}`, meta: `200 · ${ms}ms · key ••••${key}` };
}

export function LiveModel() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(12);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((seen) => setVisible(seen[seen.length - 1].isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 850);
    return () => window.clearInterval(id);
  }, [reduced, visible]);

  const rows = Array.from({ length: 9 }, (_, i) => makeRow(tick - 8 + i));
  const logs = Array.from({ length: 7 }, (_, i) => makeLog(tick - 6 + i));
  const total = rows.reduce((s, r) => s + r.volume * r.price, 0);
  const avg = rows.reduce((s, r) => s + r.margin, 0) / rows.length;
  const flagged = rows.filter((r) => !r.ok).length;
  const bars = rows.slice(-7);
  const formula = formulas[tick % formulas.length];

  return (
    <section ref={ref} className="live" aria-labelledby="live-title">
      <div className="live-copy">
        <p className="mono-tag">THE ENGINE ROOM</p>
        <h2 id="live-title">Behind every recommendation, a model you can audit.</h2>
        <p>
          Data comes in from systems and APIs. It gets reconciled, modelled and checked. What comes out is a decision someone can
          trace back to its source.
        </p>
        <ol className="live-steps">
          <li>
            <span>01</span> Pull
          </li>
          <li>
            <span>02</span> Reconcile
          </li>
          <li>
            <span>03</span> Model
          </li>
          <li>
            <span>04</span> Decide
          </li>
        </ol>
        <p className="mono-small">Illustration with demo data.</p>
      </div>

      <div className="scene" aria-hidden="true">
        <div className={`rig ${reduced ? "still" : ""}`}>
          <div className="layer api">
            <div className="api-head">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <span>api-stream</span>
            </div>
            <ul>
              {logs.map((l) => (
                <li key={l.id}>
                  <b>{l.text}</b>
                  <i>{l.meta}</i>
                </li>
              ))}
            </ul>
          </div>

          <div className="layer sheet">
            <div className="sheet-title">
              <span className="xl">X</span> pricing_model.xlsx <em>● Recalculating</em>
            </div>
            <div className="sheet-fx">
              <span>fx</span>
              <code key={formula}>{formula}</code>
            </div>
            <table>
              <thead>
                <tr>
                  <th />
                  <th>A · ID</th>
                  <th>B · Region</th>
                  <th>C · Volume</th>
                  <th>D · Price</th>
                  <th>E · Margin</th>
                  <th>F · Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.id} className={i === rows.length - 1 ? "fresh" : ""}>
                    <td className="rn">{i + 2}</td>
                    <td>{r.id}</td>
                    <td>{r.region}</td>
                    <td className="num">{r.volume.toLocaleString("en-GB")}</td>
                    <td className="num">£{r.price.toFixed(2)}</td>
                    <td className={`num ${i === rows.length - 3 ? "active" : ""}`}>{r.margin.toFixed(1)}%</td>
                    <td>
                      <span className={r.ok ? "ok" : "flag"}>{r.ok ? "OK" : "REVIEW"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="rn">Σ</td>
                  <td colSpan={2}>Revenue</td>
                  <td className="num" colSpan={2}>
                    £{Math.round(total).toLocaleString("en-GB")}
                  </td>
                  <td className="num">{avg.toFixed(1)}%</td>
                  <td>{flagged} flagged</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="layer chart">
            <p>MARGIN BY DEAL</p>
            <div className="bars">
              {bars.map((r) => (
                <span key={r.id} style={{ height: `${(r.margin / 40) * 100}%` }} className={r.ok ? "" : "low"} />
              ))}
            </div>
          </div>

          <div className="layer badge b1">✓ 340 checks passed</div>
          <div className="layer badge b2">Σ recalculated in 0.12s</div>

          {!reduced &&
            [0, 1, 2, 3].map((i) => (
              <span key={i} className="packet" style={{ animationDelay: `${i * 0.6}s` }}>
                {"{ }"}
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
