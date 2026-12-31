import { CYAN, GRAY, ORANGE, VIOLET, curve, grid, head, panel, play, plot, slider, split, stats, steps, title, useSweep } from "/snippets/widgets/kit.jsx";

// How much MET the published schedule has unlocked by a given month.
export const MetSupply = () => {
  const [month, setMonth] = useState(36);
  const sweep = useSweep({ value: month, set: setMonth, max: 72, rest: 36, step: 1, ms: 40 });

  const supply = 1000000000;
  const start = 480000000;
  const team = (180000000 / 72) * month;
  const reserve = (340000000 / 72) * month;
  const unlocked = start + team + reserve;

  const met = (v) => `${Math.round(v).toLocaleString("en-US")} MET`;
  const date = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][(9 + month) % 12] + ` ${2025 + Math.floor((9 + month) / 12)}`;
  const x = (m) => (m / 74) * 100;
  const points = Array.from({ length: 73 }, (_, m) => [x(m), 100 - ((start + (520000000 / 72) * m) / supply) * 100]);

  return panel(sweep.box, <>
    {head(title("MET Unlock Schedule"), play(sweep))}
    {stats([
      [`Unlocked by ${date.replace(/^(...)\w*/, "$1")}`, `${Number(((unlocked / supply) * 100).toFixed(1))}%`],
      ["Unlocks each month", met(520000000 / 72)],
      ["Last unlock", "October 2031"],
    ])}
    {plot({
      label: `48% of the supply unlocked in October 2025, and the rest unlocks in 72 monthly steps. By ${date}, ${met(unlocked)} is unlocked.`,
      x: [0, 24, 48, 72].map((m) => [x(m), String(2025 + m / 12)]),
      y: [100, 50, 0].map((v) => [100 - v, `${v}%`]),
      dot: [x(month), 100 - (unlocked / supply) * 100],
      onMove: (f) => sweep.hold(Math.min(72, Math.round(f * 74))),
      children: curve(steps(points, 0, x(month)), steps(points, x(month), 100)),
    })}
    {split(`Supply by ${date}`, [
      ["Unlocked at TGE", start, met(start), ORANGE],
      ["Unlocked for the team", team, met(team), VIOLET],
      ["Unlocked for the Meteora Reserve", reserve, met(reserve), CYAN],
      ["Still locked", supply - unlocked, met(supply - unlocked), GRAY],
    ], supply)}
    {grid(220, [slider("Date", month, date, { max: 72 }, sweep.hold)])}
  </>);
};
