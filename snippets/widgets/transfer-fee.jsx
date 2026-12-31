import { head, note, num, panel, pct, slider, tabs, title } from "/snippets/widgets/kit.jsx";

// What a Token 2022 transfer fee takes from each movement of a product, for a token with 6 decimals.
// Each step is a name and "add" when the sender pays the fee on top of the amount, or "take" when it comes out of the amount.
export const TransferFee = ({ product = "damm-v2" }) => {
  const MOVES = {
    "dlmm-pro": { Deposit: ["You send", "add", "The pool receives"], Withdraw: ["The pool sends", "take", "You receive"], Swap: ["You sell", "take", "The pool trades"] },
    dlmm: { Deposit: ["You send", "take", "The position receives"], Withdraw: ["The pool sends", "take", "You receive"], Swap: ["You sell", "take", "The pool trades"], "Limit Order": ["You send", "add", "The order holds"] },
    "damm-v2": { Deposit: ["You send", "add", "The pool receives"], "Withdraw or Claim": ["The pool sends", "take", "You receive"] },
    "presale-vault": { Deposit: ["The buyer sends", "add", "The vault receives"], Refund: ["The vault sends", "take", "The buyer receives"] },
    "met-lock": { "Create the Lock": ["The creator sends", "add", "The lock holds"], Claim: ["The lock sends", "take", "The recipient receives"] },
    dbc: { "Buy With 1 SOL": ["The curve sells", "take", "The buyer receives"] },
  }[product];
  const names = Object.keys(MOVES);
  const [move, setMove] = useState(names[0]);
  const [rate, setRate] = useState(1);

  const [from, way, to] = MOVES[move];
  const amount = product === "met-lock" ? 99 : 1000;
  // Token 2022 rounds the fee up to the smallest unit
  const up = (v) => Math.ceil(Number((v * 1e6).toFixed(3))) / 1e6;
  const sent = way === "add" ? up(amount / (1 - rate / 100)) : amount;
  const fee = way === "add" ? sent - amount : up((sent * rate) / 100);
  const show = (v) => (product === "dbc" ? `${num(v)}M tokens` : num(v, 6).replace(/\.?0+$/, ""));

  // A 1 SOL buy at the start of the example curve sells 32.42 million tokens after the 1% trading fee
  const sold = 32.42;
  const boxes = product === "dbc"
    ? [["The buyer pays", "1 SOL"], ["Trading fee, 1%", "0.01 SOL", true], [from, show(sold)], [`Transfer fee, ${pct(rate)}`, show((sold * rate) / 100), true], [to, show(sold * (1 - rate / 100))]]
    : [[from, show(sent)], [`Transfer fee, ${pct(rate)}`, show(fee), true], [to, show(sent - fee)]];

  return panel(null, <>
    {head(names.length > 1 ? tabs("Movement", names, move, setMove) : title(names[0]))}
    <div role="img" aria-label={`${boxes.map(([label, value]) => `${label}: ${value}`).join(". ")}.`} className="chart-steps">
      {boxes.map(([label, value, isFee]) => <div key={label} className={isFee ? "is-fee" : ""}><span>{label}</span><b>{value}</b></div>)}
    </div>
    <div style={{ marginTop: 16 }}>{slider("Transfer Fee", rate, pct(rate), { max: 10, step: 0.5 }, setRate)}</div>
    {note(way === "add" ? "The sender pays the transfer fee on top, so the full amount arrives." : "The transfer fee comes out of the amount sent, so less arrives.")}
  </>);
};
