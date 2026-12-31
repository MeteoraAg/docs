import { TOKEN_X, TOKEN_Y, head, legend, note, num, panel, play, plot, squares, stats, title, useSweep } from "/snippets/widgets/kit.jsx";

// What one concentrated range holds as the price moves: 10 SOL and the USDC that goes with it at 150.
export const RangeHoldings = () => {
  const lower = Math.pow(1.0001, -19664) * 1000;
  const upper = Math.pow(1.0001, -18020) * 1000;
  const low = 132;
  const high = 173;
  const [price, setPrice] = useState(150);
  const sweep = useSweep({ value: price, set: setPrice, min: low, max: high, rest: 150, step: 0.5, ms: 40 });

  const liquidity = 10 / (1 / Math.sqrt(150) - 1 / Math.sqrt(upper));
  const root = Math.sqrt(Math.min(upper, Math.max(lower, price)));
  const sol = liquidity * (1 / root - 1 / Math.sqrt(upper));
  const usdc = liquidity * (root - Math.sqrt(lower));
  const inside = price >= lower && price < upper;
  const x = (p) => ((p - low) / (high - low)) * 100;

  return panel(sweep.box, <>
    {head(title("Range From 139.97 to 164.98 USDC"), <>{legend([[TOKEN_X, "SOL"], [TOKEN_Y, "USDC"]])}{play(sweep)}</>)}
    {stats([
      ["SOL held", num(sol)],
      ["USDC held", num(usdc)],
      ["Trading fees", inside ? "Earning" : "Out of range", inside ? "#24C98D" : "#F79009"],
    ])}
    {plot({
      look: "squares",
      label: `At ${num(price)} USDC the range holds ${num(sol)} SOL and ${num(usdc)} USDC and ${inside ? "earns" : "does not earn"} trading fees.`,
      height: 158,
      x: [lower, (lower + upper) / 2, upper].map((p) => [x(p), num(p)]),
      at: x(price),
      badge: `${num(price)} USDC/SOL`,
      blocks: squares(Array(20).fill(8), 8, x(price), x(lower), x(upper)),
      onMove: (f) => sweep.hold(Math.round((low + f * (high - low)) * 2) / 2),
      handle: { label: "Pool price", shown: `${num(price)} USDC`, min: low, max: high, step: 0.5, value: price, onChange: sweep.hold },
    })}
    {note("Every column holds the same liquidity. Columns below the price hold USDC and columns above it hold SOL.")}
  </>);
};
