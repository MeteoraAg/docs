import { TOKEN_X, TOKEN_Y, grid, head, legend, note, num, panel, play, slider, stats, title, useSweep } from "/snippets/widgets/kit.jsx";

// How one price fills. DLMM takes LP liquidity first. DLMM Pro fills the waiting orders there in batches.
export const OrderFills = ({ product = "dlmm" }) => {
  const pro = product === "dlmm-pro";
  const max = pro ? 6000 : 1500;
  const rest = pro ? 2500 : 750;
  const [bought, setBought] = useState(rest);
  const sweep = useSweep({ value: bought, set: setBought, max, rest, step: max / 60, ms: 45 });

  const part = (n, d) => `${Math.round((n / d) * 1000) / 10}%`;
  const amount = (v) => num(v, Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2);
  const sold = (v, of) => `${amount(v)} of ${amount(of)} sold, ${part(v, of)}`;

  let items;
  let boxes;
  let text;
  if (pro) {
    const first = Math.min(bought, 4000);
    const second = bought - first;
    items = [
      ["Your order", first / 4, sold(first / 4, 1000), 1000],
      ["Another order, placed before the first fill", (first * 3) / 4, sold((first * 3) / 4, 3000), 3000],
      ["An order placed after the first fill", second, second ? sold(second, 2000) : "Waits for the next batch", 2000],
    ];
    boxes = [
      ["Tokens bought at this price", amount(bought)],
      ["First batch filled", part(first, 4000)],
      ["Next batch", second ? `${part(second, 2000)} filled` : "Not started"],
    ];
    text = "The first two orders fill by the same share. The third starts only when they are full.";
  } else {
    // Bin 73 of a pool with a bin step of 25, a 0.25% base fee and fees in the input token
    const price = Math.pow(1.0025, 73);
    const lp = Math.min(bought, 500);
    const orders = bought - lp;
    const mine = orders * 0.6;
    const paid = bought * price;
    const fee = (paid * 0.0025) / 0.9975;
    const share = bought ? ((fee * orders) / bought / 2) * 0.6 : 0;
    items = [
      ["Liquidity providers", lp, sold(lp, 500), 500],
      ["Your order", mine, sold(mine, 600), 600],
      ["Another order", orders * 0.4, sold(orders * 0.4, 400), 400],
    ];
    boxes = [
      ["Tokens bought in this bin", amount(bought)],
      ["Your order receives", `${num(mine * price)} USDC`],
      ["Your share of the fee", `${num(share)} USDC`],
    ];
    text = "Liquidity from LPs sells first. Orders placed at the same time then fill by the same share.";
  }

  return panel(sweep.box, <>
    {head(title(pro ? "One Price With Three Orders" : "One Bin With LPs and Two Orders"), <>{legend([[TOKEN_X, "TOKEN (unfilled)"], [TOKEN_Y, "USDC (swapped)"]])}{play(sweep)}</>)}
    {stats(boxes)}
    <div role="img" aria-label={items.map(([name, , text]) => `${name}: ${text}`).join(". ")} style={{ display: "grid", gap: 12, margin: "16px 0" }}>
      {items.map(([name, value, text, size]) => (
        <div key={name}>
          <div className="chart-row"><span>{name}</span><b>{text}</b></div>
          <div className="chart-track" style={{ width: `${(size / (pro ? 3000 : 600)) * 100}%`, marginTop: 6 }}><i style={{ width: `${(value / size) * 100}%`, background: TOKEN_Y }} /><i style={{ flex: 1, background: TOKEN_X }} /></div>
        </div>
      ))}
    </div>
    {grid(220, slider("Buyers Take", bought, `${amount(bought)} tokens`, { max, step: max / 60 }, sweep.hold))}
    {note(text)}
  </>);
};
