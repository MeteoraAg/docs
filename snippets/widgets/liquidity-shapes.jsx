import { TOKEN_X, TOKEN_Y, head, legend, note, num, panel, play, plot, shapeIcon, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// 1,000 USDC over ten bins of 1%, from the active bin down, in each DLMM shape. Labels and colors follow the app.
export const LiquidityShapes = () => {
  const [shape, setShape] = useState("Spot");
  const [filled, setFilled] = useState(5);
  const sweep = useSweep({ value: filled, set: setFilled, max: 10, rest: 5, ms: 260 });

  // Weight of each bin, from the active bin down
  const weight = { Spot: () => 1, Curve: (i) => 10 - i, "Bid Ask": (i) => i + 1 }[shape];
  const weights = Array.from({ length: 10 }, (_, i) => weight(i));
  const sum = weights.reduce((a, b) => a + b, 0);
  const most = Math.max(...weights);
  const bins = weights.map((w, i) => ({ price: 100 / Math.pow(1.01, i), usdc: (1000 * w) / sum, tall: (w / most) * 70 }));
  const done = bins.slice(0, filled);
  const spent = done.reduce((a, b) => a + b.usdc, 0);
  const sol = done.reduce((a, b) => a + b.usdc / b.price, 0);
  const left = Math.max(0, 1000 - spent);
  const reached = filled ? num(bins[filled - 1].price) : "Above 100.00";
  // Lowest price on the left. The last slot is a price above every bin.
  const slot = 100 / 11;
  const x = (i) => (9.5 - i) * slot;

  return panel(sweep.box, <>
    {head(tabs("Shape", ["Spot", "Curve", "Bid Ask"], shape, setShape, shapeIcon), <>{legend([[TOKEN_X, "SOL"], [TOKEN_Y, "USDC"]])}{play(sweep)}</>)}
    {stats([
      ["SOL bought", num(sol)],
      ["Average price (USDC)", filled ? num(spent / sol) : "None"],
      ["USDC left", num(left)],
    ])}
    {plot({
      look: "bars",
      label: `${shape} shape with ${filled} of 10 bins filled: ${num(sol)} SOL bought and ${num(left)} USDC left.`,
      height: 170,
      x: [9, 6, 3, 0].map((i) => [x(i), num(bins[i].price)]),
      at: x(filled - 1),
      badge: `${reached} USDC/SOL`,
      onMove: (f) => sweep.hold(10 - Math.floor(Math.min(f, 0.999) * 11)),
      blocks: bins.map(({ tall }, i) => ({ key: i, x: x(i) - slot * 0.36, y: 100 - tall, w: slot * 0.72, h: tall, color: i < filled ? TOKEN_X : TOKEN_Y })),
      handle: { label: "Pool price", shown: `${reached} USDC`, from: slot / 2, to: 100 - slot / 2, min: 0, max: 10, step: 1, value: 10 - filled, onChange: (v) => sweep.hold(10 - v) },
    })}
    {note("Each bar is one bin. Drag the price down to fill the bins it passes. Fees are left out.")}
  </>);
};
