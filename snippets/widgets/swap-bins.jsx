import { TOKEN_X, TOKEN_Y, grid, head, legend, note, num, panel, play, plot, slider, stats, title, useSweep } from "/snippets/widgets/kit.jsx";

// A buy that walks up the bins of a DLMM pool with a bin step of 25 and a 0.25% base fee.
export const SwapBins = () => {
  const [bought, setBought] = useState(25);
  const sweep = useSweep({ value: bought, set: setBought, max: 40, rest: 25, ms: 70 });

  const bins = Array.from({ length: 7 }, (_, i) => ({ price: 150 * Math.pow(1.0025, i - 2), sol: i < 2 ? 0 : 10 }));
  let left = bought;
  let paid = 0;
  let fees = 0;
  let active = 2;
  const filled = bins.map(({ price, sol }, i) => {
    const take = Math.min(left, sol);
    left -= take;
    if (take > 0) {
      // Base fee plus the variable fee for the bins crossed so far
      const rate = 0.0025 + Math.ceil((15000 * Math.pow((i - 2) * 10000 * 25, 2)) / 1e11) / 1e9;
      paid += take * price;
      fees += (take * price * rate) / (1 - rate);
      active = i;
    }
    return take;
  });
  const center = (i) => ((i + 0.5) / bins.length) * 100;

  return panel(sweep.box, <>
    {head(title("A Buy Moves Through the Bins"), <>{legend([[TOKEN_Y, "USDC"], [TOKEN_X, "SOL for sale"]])}{play(sweep)}</>)}
    {stats([
      ["Pool price", `${num(bins[active].price)} USDC`],
      ["Average price paid", bought ? `${num(paid / bought)} USDC` : "None"],
      ["Trading fee", `${num(fees)} USDC`],
    ])}
    {plot({
      label: `${bought} SOL bought. The active bin is at ${num(bins[active].price)} USDC and the average price is ${bought ? num(paid / bought) : 0} USDC.`,
      height: 190,
      left: 4,
      x: bins.map(({ price }, i) => [center(i), num(price)]),
      at: center(active),
      badge: `${num(bins[active].price)} USDC/SOL`,
      onMove: (f) => sweep.hold(Math.round(Math.min(40, Math.max(0, (f * bins.length - 2) * 10)))),
      blocks: bins.flatMap(({ sol }, i) => {
        const bought = 90 * (sol ? filled[i] / sol : 1);
        const block = { x: center(i) - 5, w: 10 };
        return [
          { ...block, key: `${i}-usdc`, y: 100 - bought, h: bought, color: TOKEN_Y, radius: bought < 90 ? 0 : undefined },
          { ...block, key: `${i}-sol`, y: 10, h: 90 - bought, color: TOKEN_X },
        ];
      }),
    })}
    {grid(220, slider("SOL Bought", bought, `${bought} SOL`, { max: 40 }, sweep.hold))}
    {note("The dotted line marks the active bin. Every unit bought in the same bin has the same price.")}
  </>);
};
