import { GRAY, ORANGE, grid, head, note, num, panel, slider, split, title } from "/snippets/widgets/kit.jsx";

// What a Pro Rata vault spends and returns for one depositor.
export const ProRata = () => {
  const [total, setTotal] = useState(400000);
  const [cap, setCap] = useState(100000);
  const [wanted, setWanted] = useState(2000);

  const most = Math.min(50000, total);
  const deposit = Math.min(wanted, most);
  const spent = (deposit * Math.min(total, cap)) / total;
  const usdc = (v) => `${num(v, Number.isInteger(v) ? 0 : 2)} USDC`;

  return panel(null, <>
    {head(title(`A Deposit of ${usdc(deposit)}`), `${Number(((deposit / total) * 100).toFixed(3))}% of the vault`)}
    {split("Where the deposit goes", [
      ["Spent on tokens", spent, usdc(spent), ORANGE],
      ["Returned", deposit - spent, usdc(deposit - spent), GRAY],
    ], deposit)}
    {grid(220, [
      slider("Total Deposits", total, usdc(total), { min: 10000, max: 1000000, step: 10000 }, setTotal),
      slider("Maximum Buying Amount", cap, usdc(cap), { min: 10000, max: 500000, step: 10000 }, setCap),
      slider("Your Deposit", deposit, usdc(deposit), { min: 100, max: most, step: 100 }, setWanted),
    ])}
    {note(`${total > cap
      ? `The vault spends ${usdc(cap)} of the ${usdc(total)} deposited.`
      : "Deposits are within the maximum, so the vault spends all of them and returns nothing."} This assumes the pool can fill the whole buy.`)}
  </>);
};
