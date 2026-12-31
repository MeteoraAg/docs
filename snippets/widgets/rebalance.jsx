import { TOKEN_X, TOKEN_Y, head, legend, note, num, panel, play, plot, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// A DLMM position of 11 bins in the Spot shape, before and after a rebalance. Tab names and colors follow the app.
export const Rebalance = () => {
  const [view, setView] = useState("Current Position");
  const [active, setActive] = useState(21);
  const sweep = useSweep({ value: active, set: setActive, min: 13, max: 21, ms: 180 });

  // 27 bins with a bin step of 25. The position opened around bin 13, at 150 USDC.
  const slot = 100 / 27;
  const price = (i) => num(150 * Math.pow(1.0025, i - 13));
  const x = (i) => (i + 0.5) * slot;
  const moved = view === "Rebalanced Position";
  const first = moved ? active - 5 : 8;
  const inRange = active >= first && active <= first + 10;
  const bar = (i) => ({ x: x(i) - slot * 0.36, w: slot * 0.72 });
  const range = Array.from({ length: 11 }, (_, n) => first + n);

  return panel(sweep.box, <>
    {head(tabs("Position", ["Current Position", "Rebalanced Position"], view, setView), <>{legend([[TOKEN_X, "SOL"], [TOKEN_Y, "USDC"]])}{play(sweep)}</>)}
    {stats([
      ["Status", inRange ? "In Range" : "Out of Range"],
      ["Earns fees", inRange ? "Yes" : "No"],
      ["Holds", inRange ? "SOL and USDC" : active > 18 ? "USDC only" : "SOL only"],
    ])}
    {plot({
      look: "bars",
      label: `${view}: 11 bins from ${price(first)} to ${price(first + 10)} USDC. The pool price is ${price(active)} USDC, so the position is ${inRange ? "in range" : "out of range"}.`,
      height: 150,
      x: [1, 8, 13, 18, 25].map((i) => [x(i), price(i)]),
      at: x(active),
      badge: `${price(active)} USDC/SOL`,
      outlines: Array.from({ length: 11 }, (_, n) => 8 + n).filter((i) => i < first || i > first + 10).map((i) => ({ key: i, ...bar(i), y: 40, h: 60 })),
      // The active bin holds both tokens
      blocks: range.flatMap((i) => (i === active
        ? [{ ...bar(i), key: "x", y: 70, h: 30, color: TOKEN_X, radius: 0 }, { ...bar(i), key: "y", y: 40, h: 30, color: TOKEN_Y }]
        : [{ ...bar(i), key: i, y: 40, h: 60, color: i < active ? TOKEN_Y : TOKEN_X }])),
      handle: { label: "Pool price", shown: `${price(active)} USDC`, from: x(5), to: x(21), min: 5, max: 21, value: active, onChange: sweep.hold },
    })}
    {note(moved ? "The outlines are the bins the position leaves. The number of bins stays the same." : "Drag the price out of the range, then open Rebalanced Position.")}
  </>);
};
