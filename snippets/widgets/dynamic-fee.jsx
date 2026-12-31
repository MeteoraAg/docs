import { FEE, TEXT, grid, head, legend, line, note, panel, pct, play, plot, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// Replays a series of swaps through each program's volatility rules. Charts what every swap pays.
export const DynamicFee = ({ product = "damm-v2" }) => {
  const bins = product === "dlmm";
  const SETTINGS = {
    "damm-v2": { base: 1, strength: 956, cap: 14460000, filter: 10, decay: 120 },
    dbc: { base: 1, strength: 956, cap: 14460000, filter: 10, decay: 120 },
    "dlmm-pro": { base: 0.25, strength: 238, cap: 14470000, filter: 10, decay: 120 },
    dlmm: { base: 0.25, strength: 15000, cap: 350000, filter: 30, decay: 600 },
  };
  // [seconds, price after the swap against the first price in percent, or bins from the first one]
  const MARKETS = bins ? {
    "Sharp Move": [[0, 0], [10, 6], [20, 16], [30, 27], [45, 33], [60, 34], [110, 34], [160, 35], [260, 34], [400, 35], [1000, 35]],
    "Steady Climb": [[0, 0], [100, 2], [200, 4], [300, 6], [400, 8], [500, 10], [600, 12], [700, 14], [800, 16], [900, 18], [1000, 20]],
    "Back and Forth": [[0, 0], [20, 12], [40, 1], [60, 14], [80, 2], [160, 13], [240, 1], [320, 12], [400, 2], [480, 8], [1080, 8]],
  } : {
    "Sharp Move": [[0, 0], [3, 4], [6, 9], [9, 13], [12, 15], [15, 15.2], [28, 15], [45, 15.1], [70, 15], [100, 15.1], [235, 15]],
    "Steady Climb": [[0, 0], [24, 1], [48, 2], [72, 3], [96, 4], [120, 5], [144, 6], [168, 7], [192, 8], [216, 9], [240, 10]],
    "Back and Forth": [[0, 0], [4, 7], [8, 1], [12, 9], [16, 2], [40, 10], [64, 2], [88, 9], [112, 1], [136, 6], [240, 6]],
  };
  const [market, setMarket] = useState("Sharp Move");
  const [at, setAt] = useState(6);
  const swaps = MARKETS[market];
  const sweep = useSweep({ value: at, set: setAt, max: swaps.length - 1, rest: 6, ms: 380 });

  const { base, strength, cap, filter, decay } = SETTINGS[product];
  const surcharge = (v) => Math.ceil((strength * Math.pow(v * (bins ? 25 : 1), 2)) / 1e11) / 1e7;
  const ticks = (a, b) => {
    const ratio = Math.sqrt(Math.max(a, b) / Math.min(a, b));
    return product === "dlmm-pro" ? Math.floor(20000 * ratio + 1e-6) - 20000 : 2 * Math.floor((ratio - 1) * 10000 + 1e-6);
  };
  const distance = (a, b) => (bins ? Math.abs(a - b) : ticks(1 + a / 100, 1 + b / 100));

  let price = 0;
  let reference = 0;
  let carried = 0;
  let volatility = 0;
  let moved = -Infinity;
  const fees = swaps.map(([time, next]) => {
    const stored = volatility;
    const quiet = time - moved;
    if (quiet >= filter) {
      reference = price;
      carried = quiet < decay ? Math.floor(volatility / 2) : 0;
    }
    const measure = (p) => Math.min(carried + distance(p, reference) * 10000, cap);
    let paid;
    if (bins) {
      // DLMM charges each bin the swap uses by its own distance from the reference bin
      const used = Array.from({ length: Math.abs(next - price) + 1 }, (_, i) => measure(price + i * Math.sign(next - price)));
      paid = used.reduce((sum, v) => sum + surcharge(v), 0) / used.length;
    } else {
      paid = surcharge(product === "dlmm-pro" ? measure(price) : stored);
    }
    if (next !== price) moved = time;
    price = next;
    volatility = measure(next);
    return paid;
  });

  const top = bins ? 1.4 : base * 1.2;
  // One slot per swap, whatever the time between them
  const x = (i) => ((i + 0.5) / swaps.length) * 100;
  const reach = bins ? 40 : 20;
  const y = (p) => 96 - (p / reach) * 92;
  const path = (points) => points.map(([, p], i) => `${i ? "L" : "M"}${x(i)} ${y(p)}`).join("");
  const change = (p) => (bins ? `${p} bins` : `${p > 0 ? "+" : ""}${p}%`);
  const jump = (f) => sweep.hold(Math.min(swaps.length - 1, Math.floor(f * swaps.length)));

  return panel(sweep.box, <>
    {head(tabs("Market", Object.keys(MARKETS), market, setMarket), play(sweep))}
    {stats([
      [`Swap at ${swaps[at][0]} s moves the price to`, change(swaps[at][1])],
      [bins ? "Average dynamic fee it pays" : "Dynamic fee it pays", pct(fees[at], 3)],
      ["Total fee", pct(base + fees[at], 3)],
    ])}
    <div className="chart-muted" style={{ fontSize: 12 }}>{bins ? "Price, in bins from the start" : "Price, compared with the start"}</div>
    {plot({
      label: `${market}: price after each swap. After the swap at ${swaps[at][0]} seconds it is ${change(swaps[at][1])} from the start.`,
      height: 110,
      y: [[y(reach), change(reach)], [y(0), bins ? "0" : "0%"]],
      at: x(at),
      dot: [x(at), y(swaps[at][1])],
      onMove: jump,
      children: <><g opacity="0.25">{line(path(swaps), TEXT)}</g>{line(path(swaps.slice(0, at + 1)), TEXT)}</>,
    })}
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 14px" }}>
      <span className="chart-muted" style={{ fontSize: 12 }}>Fee each swap pays, by seconds since the first one</span>
      <span style={{ display: "inline-flex", gap: 14 }}>{legend([["#434360", "Base fee"], [FEE, "Dynamic fee"]])}</span>
    </div>
    {plot({
      label: `Fee paid by each swap. The swap at ${swaps[at][0]} seconds pays ${pct(base + fees[at], 3)}.`,
      height: 150,
      x: swaps.map(([t], i) => [x(i), String(t)]),
      y: [0, 0.5, 1].map((f) => [100 - f * 100, pct(top * f, 3)]),
      onMove: jump,
      blocks: swaps.flatMap(([t], i) => {
        const bar = { x: x(i) - 2.5, w: 5, opacity: i === at ? 1 : i < at ? 0.6 : 0.2 };
        return [
          { ...bar, key: `${t}-base`, y: 100 - (base / top) * 100, h: (base / top) * 100, color: "#434360", radius: fees[i] ? 0 : "4px 4px 0 0" },
          { ...bar, key: `${t}-dynamic`, y: 100 - ((base + fees[i]) / top) * 100, h: (fees[i] / top) * 100, color: FEE, radius: "4px 4px 0 0" },
        ];
      }),
    })}
    {grid(220, slider("Swap", at, `${at + 1} of ${swaps.length}`, { max: swaps.length - 1 }, sweep.hold))}
    {note(bins
      ? "Bin step 25, 0.25% base fee and the settings of a public preset. Swaps less than 30 seconds apart add up, and 10 quiet minutes reset the fee."
      : `${base}% base fee with the SDK's default settings. Swaps less than 10 seconds apart add up, and 2 quiet minutes reset the volatility.`)}
  </>);
};
