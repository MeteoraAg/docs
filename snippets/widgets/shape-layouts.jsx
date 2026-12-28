import { TOKEN_X, TOKEN_Y, grid, head, legend, note, panel, play, plot, shapeIcon, slider, squares, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// The ranges a DLMM Pro position opens for each shape, with the weights and layouts of the SDK.
export const ShapeLayouts = () => {
  const [shape, setShape] = useState("Curve");
  const [layout, setLayout] = useState("Vertical");
  const [side, setSide] = useState(4);
  const [added, setAdded] = useState(45);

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
  const rent = 0.00311 + ranges.length * 0.00115;
  const shown = Math.min(added, ranges.length);
  const sweep = useSweep({ value: shown, set: setAdded, min: 1, max: ranges.length, rest: ranges.length, ms: Math.max(60, 1600 / ranges.length) });
  const pick = (set) => (value) => {
    set(value);
    sweep.hold(45);
  };

  // The app draws about 32 columns and eight rows, so a small shape gets several squares for each price column and unit of weight.
  const across = Math.max(1, Math.round(32 / columns));
  const scale = Math.max(1, Math.round(8 / most));
  const rows = most * scale;
  const heights = weights.flatMap((_, i) => Array(across).fill(ranges.slice(0, shown).reduce((sum, r) => (i >= r.from && i < r.to ? sum + r.weight : sum), 0) * scale));

  return panel(sweep.box, <>
    {head(<>{tabs("Shape", ["Spot", "Curve", "Bid-Ask", "Wave"], shape, pick(setShape), shapeIcon)}{tabs("Layout", ["Vertical", "Horizontal"], layout, pick(setLayout))}</>, <>{legend([[TOKEN_X, "Token X"], [TOKEN_Y, "Token Y"]])}{play(sweep)}</>)}
    {stats([
      ["Price columns", columns],
      ["Ranges used", `${ranges.length} of 45`],
      ["Rent, returned on close", `About ${rent.toFixed(4)} SOL`],
    ])}
    {plot({
      look: "squares",
      label: `${shape} shape over ${columns} columns in the ${layout.toLowerCase()} layout. It uses ${ranges.length} ranges.`,
      height: 158,
      x: [[1, "Lower prices"], [99, "Higher prices"]],
      at: 50,
      badge: true,
      blocks: squares(heights, rows, 50),
      outlines: ranges.slice(0, shown).map(({ from, to, base, weight }, i) => ({
        key: i, on: i === shown - 1, x: (from / columns) * 100, w: ((to - from) / columns) * 100, y: 100 - ((base + weight) / most) * 100, h: (weight / most) * 100,
      })),
    })}
    {grid(220, [
      slider("Ranges Added", shown, `${shown} of ${ranges.length}`, { min: 1, max: ranges.length }, sweep.hold),
      slider("Columns on Each Side of the Price", side, String(side), { min: 1, max: 22 }, pick(setSide)),
    ])}
    {note("Each outline is one range of the position. Both layouts hold the same amount of each token in every column.")}
  </>);
};
