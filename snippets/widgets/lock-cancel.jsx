import { CYAN, ORANGE, VIOLET, grid, head, note, num, panel, play, slider, split, title, useSweep } from "/snippets/widgets/kit.jsx";

// What each side receives when a team lock of 48,000,000 tokens is canceled.
export const LockCancel = () => {
  const [month, setMonth] = useState(18);
  const [claimedAt, setClaimedAt] = useState(12);
  const sweep = useSweep({ value: month, set: setMonth, max: 48, rest: 18, ms: 70 });

  const unlocked = (m) => (m < 12 ? 0 : 12000000 + Math.min(36, m - 12) * 1000000);
  const claimed = unlocked(Math.min(claimedAt, month));
  const tokens = (v) => `${num(v, 0)} tokens`;

  return panel(sweep.box, <>
    {head(title(`Canceled in Month ${month}`), play(sweep))}
    {split("Where the locked tokens go", [
      ["Already claimed by the recipient", claimed, tokens(claimed), CYAN],
      ["Paid to the recipient on cancellation", unlocked(month) - claimed, tokens(unlocked(month) - claimed), ORANGE],
      ["Returned to the creator", 48000000 - unlocked(month), tokens(48000000 - unlocked(month)), VIOLET],
    ], 48000000)}
    {grid(220, [
      slider("Month of Cancellation", month, `Month ${month}`, { max: 48 }, sweep.hold),
      slider("Last Claim", Math.min(claimedAt, month), `Month ${Math.min(claimedAt, month)}`, { max: 48 }, setClaimedAt),
    ])}
    {note("The lock releases 12,000,000 tokens after 12 months, then 1,000,000 a month.")}
  </>);
};
