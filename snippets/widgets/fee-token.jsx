import { head, note, num, panel, tabs } from "/snippets/widgets/kit.jsx";

// Which token a trade pays its fee in, for each fee setting of a pool. DBC shows a launched token priced in SOL, the others SOL at 150 USDC.
export const FeeToken = ({ product = "damm-v2" }) => {
  const { base, quote, price, buy, sell } = product === "dbc"
    ? { base: "TOKEN", quote: "SOL", price: 0.0001, buy: 10, sell: 100000 }
    : { base: "SOL", quote: "USDC", price: 150, buy: 1000, sell: 10 };
  // Each mode names the side of the trade the fee comes from: [buying, selling]
  const MODES = {
    dlmm: { "Base + Quote": ["in", "in"], Quote: ["in", "out"] },
    "dlmm-pro": { "Output Token": ["out", "out"], "Token Y Only": ["in", "out"] },
    "damm-v2": { "Both Tokens": ["out", "out"], "Token B Only": ["in", "out"] },
    dbc: { "Quote Token Only": ["in", "out"], "Token Received": ["out", "out"] },
  }[product];
  const names = Object.keys(MODES);
  const [mode, setMode] = useState(names[0]);
  const [trade, setTrade] = useState(`Buy ${base}`);
  const rate = product === "dlmm" ? 0.0025 : 0.01;

  const buying = trade === `Buy ${base}`;
  const side = MODES[mode][buying ? 0 : 1];
  const [paid, got] = buying ? [quote, base] : [base, quote];
  const input = buying ? buy : sell;
  const convert = (v) => (buying ? v / price : v * price);
  const fee = side === "in" ? input * rate : convert(input) * rate;
  const token = side === "in" ? paid : got;
  const show = (v, name) => `${num(v, name === "SOL" ? 3 : name === "TOKEN" ? 0 : 2).replace(/\.0+$/, "")} ${name}`;

  const icon = (name) => (name === "TOKEN"
    ? <span className="chart-key" style={{ width: 16, height: 16, background: "linear-gradient(217deg, #F5BD00 -7.9%, #F54B00 28.48%, #6E45FF 91.8%)" }} />
    : <img src={`/assets/replica/${name.toLowerCase()}.svg`} alt="" width="16" height="16" style={{ margin: 0 }} />);
  const box = (label, value, name, fee) => <div key={label} className={fee ? "is-fee" : ""}><span>{label}</span><b>{icon(name)}{show(value, name)}</b></div>;
  const feeBox = box("Fee for the pool", fee, token, true);
  const swap = box(`Swapped at ${price}`, side === "in" ? input - fee : input, paid);

  return panel(null, <>
    {head(<>{tabs("Fee token", names, mode, setMode)}{tabs("Trade", [`Buy ${base}`, `Sell ${base}`], trade, setTrade)}</>)}
    <div role="img" aria-label={`${trade} with fees in ${mode}. The trader pays ${show(input, paid)}, the fee is ${show(fee, token)} and the trader receives ${show(convert(input) * (1 - rate), got)}.`} className="chart-steps">
      {box("Trader pays", input, paid)}
      {side === "in" ? [feeBox, swap] : [swap, feeBox]}
      {box("Trader receives", convert(input) * (1 - rate), got)}
    </div>
    {note(`The fee is ${rate * 100}% and is taken ${side === "in" ? "before" : "after"} the swap, in ${token}. ${product === "dbc" ? "The partner and the creator" : "LPs"} collect ${MODES[mode][0] === "in" && MODES[mode][1] === "out" ? `${quote} only, whichever way people trade` : "both tokens over time"}.`)}
  </>);
};
