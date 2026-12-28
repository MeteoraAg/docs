import { TOKEN_X, TOKEN_Y, grid, head, legend, note, panel, play, plot, shapeIcon, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// The ranges a DLMM Pro position opens for each shape, with the weights and layouts of the SDK.
export const ShapeLayouts = () => {
  const [shape, setShape] = useState("Curve");
  const [layout, setLayout] = useState("Vertical");
  const [side, setSide] = useState(4);
  const sweep = useSweep({ value: side, set: setSide, min: 1, max: 22, rest: 4, ms: 160 });

  const columns = side * 2 + 1;
  const weightAt = {
    Spot: () => 1,
    Curve: (d) => side + 1 - d,
    "Bid-Ask": (d) => 1 + d,
    Wave: (d) => Math.max(4, Math.ceil((8 * d) / side)),
  }[shape];
  const weights = Array.from({ length: columns }, (_, i) => weightAt(Math.abs(i - side)));
  const most = Math.max(...weights);

  // Vertical: one range for each run of equal weight. Horizontal: ranges stacked by weight level.
  const ranges = [];
  if (layout === "Vertical") {
    weights.forEach((weight, i) => {
      const before = ranges[ranges.length - 1];
      if (before && before.weight === weight) before.to = i + 1;
      else ranges.push({ from: i, to: i + 1, base: 0, weight });
    });
  } else {
    let below = [];
    let done = 0;
    [...new Set(weights)].sort((a, b) => a - b).forEach((level) => {
      const runs = [];
      weights.forEach((weight, i) => {
        if (weight < level) return;
        const before = runs[runs.length - 1];
        if (before && before.to === i) before.to = i + 1;
        else runs.push({ from: i, to: i + 1 });
      });
      below = runs.map(({ from, to }) => {
        const same = below.find((r) => r.from === from && r.to === to);
        if (same) {
          same.weight += level - done;
          return same;
        }
        const range = { from, to, base: done, weight: level - done };
        ranges.push(range);
        return range;
      });
      done = level;
    });
  }
  const rent = 0.00315 + ranges.length * 0.00115;

  const x = (i) => (i / columns) * 100;
  const y = (w) => 100 - (w / most) * 96;
  const middle = side + 0.5;
  const block = ({ from, to, base, weight }) => {
    const left = Math.min(1, Math.max(0, (middle - from) / (to - from))) * 100;
    return { key: `${from}-${to}-${base}`, x: x(from), y: y(base + weight), w: x(to) - x(from), h: y(base) - y(base + weight), radius: 3, color: `linear-gradient(to right, ${TOKEN_Y} ${left}%, ${TOKEN_X} 0)` };
  };

  return panel(sweep.box, <>
    {head(<>{tabs("Shape", ["Spot", "Curve", "Bid-Ask", "Wave"], shape, setShape, shapeIcon)}{tabs("Layout", ["Vertical", "Horizontal"], layout, setLayout)}</>, <>{legend([[TOKEN_Y, "Token Y"], [TOKEN_X, "Token X"]])}{play(sweep)}</>)}
    {stats([
      ["Price columns", columns],
      ["Ranges used", `${ranges.length} of 45`],
      ["Rent, returned on close", `About ${rent.toFixed(4)} SOL`],
    ])}
    {plot({
      label: `${shape} shape over ${columns} columns in the ${layout.toLowerCase()} layout. It uses ${ranges.length} ranges.`,
      height: 190,
      left: 4,
      x: [[1, "Lower prices"], [99, "Higher prices"]],
      at: 50,
      badge: true,
      blocks: ranges.map(block),
    })}
    {grid(220, slider("Columns on Each Side of the Price", side, String(side), { min: 1, max: 22 }, sweep.hold))}
    {note("Each block is one range of the position. Both layouts hold the same amount of each token in every column.")}
  </>);
};
