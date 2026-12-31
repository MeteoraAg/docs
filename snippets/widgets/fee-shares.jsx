import { CYAN, ORANGE, VIOLET, grid, head, note, num, panel, slider, split, title } from "/snippets/widgets/kit.jsx";

// How a fee vault divides what it receives by shares.
export const FeeShares = () => {
  const [volume, setVolume] = useState(1000);
  const [shares, setShares] = useState({ Treasury: 50, "Marketing partner": 30, Team: 20 });

  const total = Object.values(shares).reduce((a, b) => a + b, 0);
  const received = volume * 0.01 * 0.8;
  const sol = (v) => `${num(v)} SOL`;

  return panel(null, <>
    {head(title(`${sol(received)} Reaches the Vault`), `${total} shares in total`)}
    {split("What each recipient can claim", Object.entries(shares).map(([name, share], i) => [
      `${name}, ${share} of ${total} shares`, share, sol((received * share) / total), [ORANGE, CYAN, VIOLET][i],
    ]), total)}
    {grid(220, [
      slider("Swap Volume", volume, `${num(volume, 0)} SOL`, { min: 100, max: 10000, step: 100 }, setVolume),
      ...Object.entries(shares).map(([name, share]) => slider(`Shares: ${name}`, share, String(share), { min: 1, max: 100 }, (v) => setShares({ ...shares, [name]: v }))),
    ])}
    {note("The pools charge a 1% fee, and Meteora keeps 20% of it. Shares are weights, so they do not have to add up to 100.")}
  </>);
};
