import { GRAY, ORANGE, grid, head, legend, line, panel, play, plot, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// The price along the two example launches of the DBC pages.
export const BondingCurve = () => {
  const [name, setName] = useState("Two Segments");
  // SOL raised at the end of segment 1 in the two segment launch
  const boundary = 18.490412372;
  const [raised, setRaised] = useState(boundary);

  // Square-root prices (Q64.64) and liquidity of the two launches on the page
  const curves = {
    "Two Segments": {
      start: 101036978416954620,
      segments: [[134734976160032184, 186716176287694117210000000000000], [319506979698850302, 78700521374038396837000000000000]],
      total: 61.224489795,
    },
    "One Segment": {
      start: 101036978837838441,
      segments: [[319506979698850284, 112804218137173882250404035638660]],
      total: 72.42319917,
    },
  };
  const Q128 = Math.pow(2, 128);
  const at = (curve, sol) => {
    let left = sol * 1e9;
    let price = curve.start;
    let sold = 0;
    for (const [upper, liquidity] of curve.segments) {
      const quote = (liquidity * (upper - price)) / Q128;
      const next = left < quote ? price + (left * Q128) / liquidity : upper;
      sold += liquidity / price - liquidity / next;
      price = next;
      left -= quote;
      if (left <= 0) break;
    }
    const perToken = Math.pow(price / Math.pow(2, 64), 2) / 1000;
    // sold is in base units of a 6 decimal token, reported here in millions
    return { price: perToken, cap: perToken * 1e9, sold: sold / 1e12 };
  };

  const curve = curves[name];
  const stops = Array.from({ length: 201 }, (_, i) => (curve.total * i) / 200).concat(boundary).sort((a, b) => a - b);
  const nearest = (sol) => stops.reduce((best, v, i) => (Math.abs(v - sol) < Math.abs(stops[best] - sol) ? i : best), 0);
  const index = nearest(raised);
  const sweep = useSweep({ value: index, set: (i) => setRaised(stops[i]), max: stops.length - 1, rest: nearest(boundary), step: 2, ms: 22 });
  const sol = stops[index];
  const now = at(curve, sol);

  const price = (v) => v.toFixed(9).replace(/0+$/, "").replace(/\.$/, "");
  const solText = sol === 0 ? "0 SOL" : `${sol.toFixed(2)} SOL`;
  const cap = Math.abs(now.cap - Math.round(now.cap)) < 1e-5 ? String(Math.round(now.cap)) : now.cap.toFixed(1);
  const sold = now.sold < 0.05 ? "0" : `${now.sold.toFixed(1).replace(/\.0$/, "")} million`;

  const x = (v) => (v / 72.42319917) * 100;
  const y = (v) => 100 - (v / 3e-7) * 100;
  const path = (c) =>
    Array.from({ length: 121 }, (_, i) => (c.total * i) / 120).concat(boundary).sort((a, b) => a - b)
      .map((v, i) => `${i ? "L" : "M"}${x(v)} ${y(at(c, v).price)}`).join("");
  const [other] = Object.keys(curves).filter((k) => k !== name);

  return panel(sweep.box, <>
    {head(tabs("Launch", Object.keys(curves), name, setName), <>{legend([[ORANGE, name], [GRAY, other]])}{play(sweep)}</>)}
    {stats([
      ["Price per token (SOL)", price(now.price)],
      ["Market cap", `${cap} SOL`],
      ["Tokens sold", sold],
      ["Progress to graduation", `${Math.round((sol / curve.total) * 100)}%`],
    ], 140)}
    {plot({
      label: `${name} launch. At ${solText} raised the price is ${price(now.price)} SOL per token and the market cap is ${cap} SOL.`,
      left: 66,
      x: [0, 20, 40, 60].map((v) => [x(v), `${v}${v === 60 ? " SOL" : ""}`]),
      y: [0, 1, 2, 3].map((i) => [y(i * 1e-7), price(i * 1e-7)]),
      at: x(sol),
      dot: [x(sol), y(now.price)],
      onMove: (f) => sweep.hold(nearest(Math.min(curve.total, f * 72.42319917))),
      children: <>{line(path(curves[other]), GRAY)}{line(path(curve), ORANGE, true)}</>,
    })}
    {grid(220, slider("SOL Raised", index, `${solText} of ${curve.total.toFixed(2)}`, { max: stops.length - 1 }, sweep.hold))}
  </>);
};
