import { CYAN, GRAY, MUTED, ORANGE, VIOLET, grid, head, num, panel, slider, split, title } from "/snippets/widgets/kit.jsx";

// Where the 61.22 SOL of the example launch goes when it graduates.
export const Graduation = () => {
  const [fee, setFee] = useState(2);
  const [locked, setLocked] = useState(20);
  const [vesting, setVesting] = useState(20);

  const raised = 61.224489795;
  const migration = (raised * fee) / 100;
  const protocol = (raised - migration) * 0.002;
  const pool = raised - migration - protocol;
  const free = 100 - locked - vesting;
  const sol = (v) => `${num(v)} SOL`;

  return panel(null, <>
    {head(title("61.22 SOL Raised on the Curve"), `${sol(pool)} reaches the DAMM v2 pool`)}
    {split("Where the raise goes", [
      ["Migration fee, shared by partner and creator", migration, sol(migration), MUTED],
      ["Protocol liquidity migration fee, 0.2%", protocol, sol(protocol), GRAY],
      ["In the pool, withdrawable at once", (pool * free) / 100, sol((pool * free) / 100), CYAN],
      ["In the pool, vesting", (pool * vesting) / 100, sol((pool * vesting) / 100), VIOLET],
      ["In the pool, locked for good", (pool * locked) / 100, sol((pool * locked) / 100), ORANGE],
    ], raised)}
    {grid(220, [
      slider("Migration Fee", fee, `${fee}%`, { max: 99 }, setFee),
      slider("Permanently Locked", locked, `${locked}%`, { min: 10, max: 100, step: 5 }, (v) => {
        setLocked(v);
        setVesting(Math.min(vesting, 100 - v));
      }),
      slider("Vesting", vesting, `${vesting}%`, { max: 100 - locked, step: 5 }, setVesting),
    ])}
  </>);
};
