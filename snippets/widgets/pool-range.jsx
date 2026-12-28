import { GRAY, MUTED, TOKEN_X, TOKEN_Y, grid, head, legend, note, num, panel, play, plot, slider, stats, title, useSweep } from "/snippets/widgets/kit.jsx";

// Two pools with 5,000 TOKEN and 5,000 USDC at a price of 1: one covers a range, the other every price.
export const PoolRange = () => {
  const [spread, setSpread] = useState(20);
  const [spend, setSpend] = useState(1000);
  const sweep = useSweep({ value: spread, set: setSpread, min: 4, max: 100, rest: 20, ms: 45 });

  const upper = Math.pow(2, spread / 20);
  const depth = 5000 / (1 - 1 / Math.sqrt(upper));
  const most = depth * (Math.sqrt(upper) - 1);
  const buy = (liquidity, usdc) => {
    const root = 1 + usdc / liquidity;
    return { price: root * root, tokens: liquidity * (1 - 1 / root) };
  };
  const spent = Math.min(spend, most);
  const ranged = buy(depth, spent);
  const full = buy(5000, spent);

  const x = (p) => 50 + (Math.log10(p) / Math.log10(40)) * 50;
  const y = (times) => 100 - (times / 16) * 100;
  const times = depth / 5000;
  // How far across the range the price is
  const sold = ((x(ranged.price) - x(1 / upper)) / (x(upper) - x(1 / upper))) * 100;

  return panel(sweep.box, <>
    {head(title(`Range From ${num(1 / upper)} to ${num(upper)}`), <>{legend([[TOKEN_Y, "USDC"], [TOKEN_X, "TOKEN"], [GRAY, "Full range"]])}{play(sweep)}</>)}
    {stats([
      ["Depth compared with full range", `${times.toFixed(1)}x`],
      [`TOKEN for ${num(spent, 0)} USDC`, num(ranged.tokens)],
      ["In a full-range pool", num(full.tokens), MUTED],
      ["Price after the buy", num(ranged.price)],
    ])}
    {plot({
      label: `A range from ${num(1 / upper)} to ${num(upper)} is ${times.toFixed(1)} times deeper than a full range. A ${num(spent, 0)} USDC buy receives ${num(ranged.tokens)} TOKEN instead of ${num(full.tokens)}.`,
      height: 180,
      x: [0.05, 0.2, 0.5, 1, 2, 5, 20].map((p) => [x(p), String(p)]),
      y: [0, 5, 10, 15].map((v) => [y(v), `${v}x`]),
      at: x(ranged.price),
      badge: `${num(ranged.price)} USDC/TOKEN`,
      blocks: [
        { key: "range", x: x(1 / upper), y: y(times), w: x(upper) - x(1 / upper), h: 100 - y(times), color: `linear-gradient(to right, ${TOKEN_Y} ${sold}%, ${TOKEN_X} 0)` },
        { key: "full", x: 0, y: y(1), w: 100, h: 100 - y(1), color: GRAY, radius: 0 },
      ],
    })}
    {grid(220, [
      slider("Range Width", spread, `${num(1 / upper)} to ${num(upper)}`, { min: 4, max: 100 }, sweep.hold),
      slider("Buy Size", spend, `${num(spend, 0)} USDC`, { min: 100, max: 5000, step: 100 }, setSpend),
    ])}
    {note(spend > most
      ? `This range can take at most ${num(most, 0)} USDC of buys, so the chart shows a buy of that size.`
      : "The dotted line is the price after the buy. Prices are on a logarithmic scale, and fees are left out.")}
  </>);
};
