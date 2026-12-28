import { TOKEN_X, TOKEN_Y, grid, head, note, panel, slider, split, stats, title } from "/snippets/widgets/kit.jsx";

// A crossed limit order that sells SOL down to 149 USDC, in a DLMM Pro pool that buys 6 SOL between 150 and 149.
export const CrossedOrder = () => {
  const [amount, setAmount] = useState(10);
  const swapped = Math.min(amount, 6);
  const rest = amount - swapped;

  return panel(null, <>
    {head(title(`Sell ${amount} SOL at 149 USDC or Better`))}
    {stats([
      ["Pool price before", "150.00 USDC"],
      ["Pool price after", amount < 6 ? "Above 149.00 USDC" : "149.00 USDC"],
      ["Limit order placed", rest ? "Yes" : "No"],
    ])}
    {split("Your SOL", [
      ["Swapped now", swapped, `${swapped} SOL`, TOKEN_Y],
      ["Waits as a limit order", rest, `${rest} SOL`, TOKEN_X],
    ], amount)}
    {grid(220, slider("SOL to Sell", amount, `${amount} SOL`, { min: 1, max: 20 }, setAmount))}
    {note(rest ? "The pool buys 6 SOL on the way down to 149 USDC. The rest waits there for a buyer." : "The pool buys everything before the price falls below 149 USDC, so no order is placed.")}
  </>);
};
