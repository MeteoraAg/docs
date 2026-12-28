import { ORANGE, TOKEN_X, TOKEN_Y, grid, head, legend, note, num, panel, play, plot, slider, stats, title, useSweep } from "/snippets/widgets/kit.jsx";

// What one concentrated range holds as the price moves: 10 SOL and the USDC that goes with it at 150.
export const RangeHoldings = () => {
  const lower = Math.pow(1.0001, -19664) * 1000;
  const upper = Math.pow(1.0001, -18020) * 1000;
  const low = 132;
  const high = 172;
  const [price, setPrice] = useState(150);
  const sweep = useSweep({ value: price, set: setPrice, min: low, max: high, rest: 150, step: 0.5, ms: 40 });

  const liquidity = 10 / (1 / Math.sqrt(150) - 1 / Math.sqrt(upper));
  const holds = (p) => {
    const root = Math.sqrt(Math.min(upper, Math.max(lower, p)));
    return { sol: liquidity * (1 / root - 1 / Math.sqrt(upper)), usdc: liquidity * (root - Math.sqrt(lower)) };
  };
  const now = holds(price);
  const inside = price >= lower && price < upper;

  const x = (p) => ((p - low) / (high - low)) * 100;
  const y = (v) => 100 - (v / 2800) * 100;
  const points = Array.from({ length: 81 }, (_, i) => low + (i * (high - low)) / 80);
  const area = (top, bottom) => `M${points.map((p) => `${x(p)} ${y(top(p))}`).join("L")}L${[...points].reverse().map((p) => `${x(p)} ${y(bottom(p))}`).join("L")}Z`;
  const usdc = (p) => holds(p).usdc;
  const all = (p) => usdc(p) + holds(p).sol * p;

  return panel(sweep.box, <>
    {head(title("Range From 139.97 to 164.98 USDC"), <>{legend([[TOKEN_Y, "USDC"], [TOKEN_X, "SOL"]])}{play(sweep)}</>)}
    {stats([
      ["SOL held", num(now.sol)],
      ["USDC held", num(now.usdc)],
      ["Earning trading fees", inside ? "Yes" : "No"],
    ])}
    {plot({
      label: `At ${num(price)} USDC the range holds ${num(now.sol)} SOL and ${num(now.usdc)} USDC and ${inside ? "earns" : "does not earn"} trading fees.`,
      x: [135, 140, 145, 150, 155, 160, 165, 170].map((p) => [x(p), String(p)]),
      y: [0, 1000, 2000].map((v) => [y(v), v.toLocaleString("en-US")]),
      at: x(price),
      badge: `${num(price)} USDC/SOL`,
      onMove: (f) => sweep.hold(Math.round((low + f * (high - low)) * 2) / 2),
      children: <>
        <path d={area(usdc, () => 0)} fill={TOKEN_Y} />
        <path d={area(all, usdc)} fill={TOKEN_X} />
        <path d={`M${x(lower)} 0V100M${x(upper)} 0V100`} stroke={ORANGE} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </>,
    })}
    {grid(220, slider("SOL Price", price, `${num(price)} USDC`, { min: low, max: high, step: 0.5 }, sweep.hold))}
    {note("The chart shows the value of each token in USDC, before fees. The two orange lines are the ends of the range.")}
  </>);
};
