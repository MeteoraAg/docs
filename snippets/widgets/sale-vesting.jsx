import { curve, grid, head, num, panel, play, plot, slider, stats, title, useSweep } from "/snippets/widgets/kit.jsx";

// When a presale buyer can claim 480,000 tokens. After the lock, tokens unlock second by second.
export const SaleVesting = () => {
  const [day, setDay] = useState(75);
  const [release, setRelease] = useState(20);
  const [lock, setLock] = useState(30);
  const [vest, setVest] = useState(180);
  const end = Math.max(lock + vest, 1);
  const at = Math.min(day, end);
  const sweep = useSweep({ value: at, set: setDay, max: end, rest: 75, step: 3, ms: 30 });

  const total = 480000;
  const share = (d) => {
    const vested = d < lock ? 0 : vest ? Math.min(1, (d - lock) / vest) : 1;
    return release / 100 + (1 - release / 100) * vested;
  };
  const x = (d) => (d / (end * 1.05)) * 100;
  const y = (v) => 100 - v * 100;
  // The share jumps when the lock ends only if there is no vesting after it
  const path = (from, to) => [from, lock - 1e-6, lock, end, to].filter((d) => d >= from && d <= to).sort((a, b) => a - b).map((d, i) => `${i ? "L" : "M"}${x(d)} ${y(share(d))}`).join("");
  const days = (n) => `${n} ${n === 1 ? "day" : "days"}`;

  return panel(sweep.box, <>
    {head(title("480,000 Tokens Bought in the Sale"), play(sweep))}
    {stats([
      [`Claimable after ${days(at)}`, num(total * share(at), 0)],
      ["Still locked", num(total * (1 - share(at)), 0)],
      ["Everything unlocked after", days(end)],
    ])}
    {plot({
      label: `${release}% is released when the sale ends. After ${days(at)}, ${num(total * share(at), 0)} of 480,000 tokens can be claimed.`,
      x: [0, 0.25, 0.5, 0.75, 1].map((f) => [x(end * f), `${Math.round(end * f)}${f === 1 ? " days" : ""}`]),
      y: [1, 0.5, 0].map((f) => [y(f), `${f * 100}%`]),
      dot: [x(at), y(share(at))],
      onMove: (f) => sweep.hold(Math.min(end, Math.round(f * end * 1.05))),
      children: curve(path(0, at), path(at, end * 1.05)),
    })}
    {grid(220, [
      slider("Days After the Sale Ends", at, days(at), { max: end }, sweep.hold),
      slider("Immediate Release", release, `${release}%`, { max: 95, step: 5 }, setRelease),
      slider("Lock", lock, days(lock), { max: 180, step: 5 }, setLock),
      slider("Vesting", vest, days(vest), { max: 365, step: 5 }, setVest),
    ])}
  </>);
};
