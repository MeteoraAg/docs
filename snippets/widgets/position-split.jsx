import { CYAN, ORANGE, grid, head, note, num, panel, slider, split, title } from "/snippets/widgets/kit.jsx";

// How a DAMM v2 split divides a position with 1,000,000 units of unlocked liquidity and 12.345678 USDC of pending fees.
export const PositionSplit = () => {
  const [liquidity, setLiquidity] = useState(30);
  const [fees, setFees] = useState(30);

  const units = liquidity * 10000;
  // Moved amounts round down to the smallest unit
  const moved = Math.floor((12345678 * fees) / 100) / 1e6;
  const both = (name, first, second, format, share) => split(name, [
    [`${name}, new position`, share, format(first), ORANGE],
    [`${name}, remaining`, 100 - share, format(second), CYAN],
  ], 100);

  return panel(null, <>
    {head(title("One Position Becomes Two"))}
    {both("Liquidity", units, 1000000 - units, (v) => `${num(v, 0)} units`, liquidity)}
    {both("Pending fees", moved, 12.345678 - moved, (v) => `${num(v, 6)} USDC`, fees)}
    {grid(220, [
      slider("Liquidity to Move", liquidity, `${liquidity}%`, { max: 100 }, setLiquidity),
      slider("Pending Fees to Move", fees, `${fees}%`, { max: 100 }, setFees),
    ])}
    {note("Nothing is withdrawn or swapped. The app moves the same share of everything, and the SDK can set each one.")}
  </>);
};
