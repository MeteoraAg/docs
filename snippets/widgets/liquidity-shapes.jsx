import { TOKEN_X, TOKEN_Y, grid, head, legend, note, num, panel, play, plot, shapeIcon, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// 1,000 USDC over ten bins of 1%, from the active bin down, in each DLMM shape. Labels and colors follow the app.
export const LiquidityShapes = () => {
  const [shape, setShape] = useState("Spot");
  const [filled, setFilled] = useState(5);
  const sweep = useSweep({ value: filled, set: setFilled, max: 10, rest: 5, ms: 260 });

  // Weight of each bin, from the active bin down
  const weight = { Spot: () => 1, Curve: (i) => 10 - i, "Bid Ask": (i) => i + 1 }[shape];
  const sum = Array.from({ length: 10 }, (_, i) => weight(i)).reduce((a, b) => a + b, 0);
  const bins = Array.from({ length: 10 }, (_, i) => ({ price: 100 / Math.pow(1.01, i), usdc: (1000 * weight(i)) / sum }));
  const done = bins.slice(0, filled);
  const spent = done.reduce((a, b) => a + b.usdc, 0);
  const sol = done.reduce((a, b) => a + b.usdc / b.price, 0);
  const left = Math.max(0, 1000 - spent);
  const reached = filled ? `${num(bins[filled - 1].price)} USDC` : "Above 100.00 USDC";
  // Lowest price on the left
  const x = (i) => 95 - i * 10;

  return panel(sweep.box, <>
    {head(tabs("Shape", ["Spot", "Curve", "Bid Ask"], shape, setShape, shapeIcon), <>{legend([[TOKEN_Y, "USDC"], [TOKEN_X, "Bought SOL"]])}{play(sweep)}</>)}
    {stats([
      ["SOL bought", num(sol)],
      ["Average price (USDC)", filled ? num(spent / sol) : "None"],
      ["USDC left", num(left)],
    ])}
    {plot({
      label: `${shape} shape with ${filled} of 10 bins filled: ${num(sol)} SOL bought and ${num(left)} USDC left.`,
      height: 190,
      x: bins.map(({ price }, i) => [x(i), i % 3 ? "" : num(price)]),
      y: [0, 100, 200].map((v) => [100 - v / 2, String(v)]),
      at: filled ? x(filled - 1) : 100,
      badge: filled ? `${num(bins[filled - 1].price)} USDC/SOL` : "Above 100.00",
      onMove: (f) => sweep.hold(10 - Math.floor(Math.min(f, 0.999) * 10)),
      blocks: bins.map(({ usdc }, i) => ({ key: i, x: x(i) - 4, y: 100 - usdc / 2, w: 8, h: usdc / 2, color: i < filled ? TOKEN_X : TOKEN_Y })),
    })}
    {grid(220, slider("Price Falls To", filled, reached, { max: 10 }, sweep.hold))}
    {note("Each bar is the USDC placed in one bin. Move the slider, or point at a bin, to choose how far the price falls. Fees are left out.")}
  </>);
};
