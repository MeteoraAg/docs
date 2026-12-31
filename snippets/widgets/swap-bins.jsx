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
  const slot = 100 / bins.length;
  const center = (i) => (i + 0.5) * slot;

  return panel(sweep.box, <>
    {head(title("A Buy Moves Through the Bins"), <>{legend([[TOKEN_X, "SOL"], [TOKEN_Y, "USDC"]])}{play(sweep)}</>)}
    {stats([
      ["Pool price", `${num(bins[active].price)} USDC`],
      ["Average price paid", bought ? `${num(paid / bought)} USDC` : "None"],
      ["Trading fee", `${num(fees)} USDC`],
    ])}
    {plot({
      look: "bars",
      solid: true,
      label: `${bought} SOL bought. The active bin is at ${num(bins[active].price)} USDC and the average price is ${bought ? num(paid / bought) : 0} USDC.`,
      height: 170,
      x: bins.map(({ price }, i) => [center(i), num(price)]),
      at: center(active),
      badge: `${num(bins[active].price)} USDC/SOL`,
      onMove: (f) => sweep.hold(Math.round(Math.min(40, Math.max(0, (f * bins.length - 2) * 10)))),
      // SOL is the lower part of a bin that holds both tokens, as in the app
      blocks: bins.flatMap(({ sol }, i) => {
        const usdc = 70 * (sol ? filled[i] / sol : 1);
        const bar = { x: center(i) - slot * 0.36, w: slot * 0.72 };
        return [
          { ...bar, key: `${i}-sol`, y: 30 + usdc, h: 70 - usdc, color: TOKEN_X, radius: usdc ? 0 : undefined },
          { ...bar, key: `${i}-usdc`, y: 30, h: usdc, color: TOKEN_Y },
        ].filter(({ h }) => h > 0);
      }),
    })}
    {grid(220, slider("SOL Bought", bought, `${bought} SOL`, { max: 40 }, sweep.hold))}
    {note("The bin at the pool price is the active bin. Every unit bought in the same bin has the same price.")}
  </>);
};
