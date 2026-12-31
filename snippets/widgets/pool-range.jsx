import { TOKEN_X, TOKEN_Y, grid, head, legend, note, num, panel, play, plot, slider, stats, title, useSweep } from "/snippets/widgets/kit.jsx";

// Two pools with 5,000 TOKEN and 5,000 USDC at a price of 1: one covers a range, the other every price. Drawn as the app's price range chart.
export const PoolRange = () => {
  const WIDTHS = [1.1, 1.25, 1.5, 2, 3, 4, 5, 7.5, 10];
  const [width, setWidth] = useState(3);
  const [spend, setSpend] = useState(1000);
  const sweep = useSweep({ value: spend, set: setSpend, max: 2000, rest: 1000, step: 50, ms: 45 });

  const upper = WIDTHS[width];
  const depth = 5000 / (1 - 1 / Math.sqrt(upper));

  // 50 bars, each split by how much of its two tokens the pool holds at that price
  const bars = (from, to) => Array.from({ length: 50 }, (_, i) => {
    const price = from + (i / 49) * (to - from);
    const base = to < 1e9 && from > 0 ? (1 / Math.sqrt(price) - 1 / Math.sqrt(to)) / (1 / Math.sqrt(from) - 1 / Math.sqrt(to)) : 0;
    const quote = (Math.sqrt(price) - Math.sqrt(from)) / (Math.sqrt(to) - Math.sqrt(from));
    return base / (base + quote);
  });
  // Over every price the app compares each token with its amount at the ends of the chart
  const fullBars = (from, to) => Array.from({ length: 50 }, (_, i) => {
    const price = from + (i / 49) * (to - from);
    const base = Math.sqrt(from / price);
    return base / (base + Math.sqrt(price / to));
  });

  const pool = (name, liquidity, from, to, full) => {
    const root = 1 + spend / liquidity;
    const price = root * root;
    const tokens = liquidity * (1 - 1 / root);
    return (
      <div key={full ? "full" : "range"}>
        <div style={{ fontWeight: 500 }}>{name}</div>
        {plot({
          look: "range",
          label: `${name}. A buy with ${num(spend, 0)} USDC receives ${num(tokens)} TOKEN and moves the price from 1.00 to ${num(price)}.`,
          height: 160,
          x: full ? [[0, "∞"], [100, "∞"]] : [[0, num(from)], [100, num(to)]],
          at: ((price - from) / (to - from)) * 100,
          badge: `${num(price)} USDC/TOKEN`,
          ends: full ? [] : [[0, "Minimum Price", num(from)], [100, "Max Price", num(to)]],
          blocks: (full ? fullBars : bars)(from, to).flatMap((share, i) => [
            { key: `${i}-base`, x: i * 2, w: 1.9, y: 100 - share * 55, h: share * 55, color: TOKEN_X },
            { key: `${i}-quote`, x: i * 2, w: 1.9, y: 45, h: (1 - share) * 55, color: TOKEN_Y },
          ].filter(({ h }) => h > 0.5)),
        })}
        {stats([["TOKEN received", num(tokens)], ["Price after the buy", num(price)]], 110)}
      </div>
    );
  };

  return panel(sweep.box, <>
    {head(title(`A Buy With ${num(spend, 0)} USDC in Two Pools`), <>{legend([[TOKEN_X, "TOKEN"], [TOKEN_Y, "USDC"]])}{play(sweep)}</>)}
    <div style={{ marginTop: 16 }}>
      {grid(250, [
        pool(`Range From ${num(1 / upper)} to ${num(upper)}`, depth, 1 / upper, upper),
        pool("Full Range", 5000, 0.5, 2, true),
      ])}
    </div>
    {grid(220, [
      slider("Buy Size", spend, `${num(spend, 0)} USDC`, { max: 2000, step: 50 }, sweep.hold),
      slider("Range", width, `${num(1 / upper)} to ${num(upper)}`, { max: WIDTHS.length - 1 }, setWidth),
    ])}
    {note(`This range is ${(depth / 5000).toFixed(1)} times as deep as the full range. Each bar shows which tokens the pool holds at that price. Fees are left out.`)}
  </>);
};
