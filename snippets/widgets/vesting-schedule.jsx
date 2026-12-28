import { ORANGE, grid, head, line, panel, play, plot, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// A cliff and equal releases after it. The Met Lock pages also show the settings to pass.
export const VestingSchedule = ({ total = 48000000, unit = "tokens", interval = "Month", cliffMonths = 12, cliffShare = 25, vestingMonths = 36, settings = true }) => {
  const [every, setEvery] = useState(interval);
  const [cliff, setCliff] = useState(cliffMonths);
  const [upfront, setUpfront] = useState(cliffShare);
  const [length, setLength] = useState(vestingMonths);
  const [wanted, setWanted] = useState(Math.round(cliffMonths + vestingMonths / 6));

  const end = Math.max(cliff + length, 1);
  const at = Math.min(wanted, end);
  const sweep = useSweep({ value: at, set: setWanted, max: end, rest: Math.round(cliffMonths + vestingMonths / 6), step: end / 48, ms: 55 });

  const MONTH = 2629800;
  const frequency = { Day: 86400, Week: 604800, Month: MONTH }[every];

  // Amounts are whole base units of a token with 6 decimals, like the program's settings
  const supply = total * 1e6;
  const periods = upfront === 100 ? 0 : Math.floor((length * MONTH) / frequency);
  const perPeriod = periods ? Math.floor((supply * (100 - upfront)) / 100 / periods) : 0;
  const first = supply - perPeriod * periods;

  const passed = (month) => Math.min(Math.floor(((month - cliff) * MONTH) / frequency + 1e-9), periods);
  const unlockedAt = (month) => (month < cliff ? 0 : first + passed(month) * perPeriod);
  const unlocked = unlockedAt(at);
  const next = at < cliff ? first : passed(at) < periods ? perPeriod : 0;

  const whole = (units) => Math.round(units / 1e6).toLocaleString("en-US");
  const exact = (units) => (units / 1e6).toLocaleString("en-US", { maximumFractionDigits: 6 });
  const months = (n) => `${Number(n.toFixed(1))} ${n === 1 ? "month" : "months"}`;

  const x = (month) => (month / (end * 1.04)) * 100;
  const y = (units) => 100 - (units / supply) * 100;
  const path = () => {
    let d = `M0 100H${x(cliff)}V${y(first)}`;
    for (let n = 1; n <= periods; n++) d += `H${x(cliff + (n * frequency) / MONTH)}V${y(first + n * perPeriod)}`;
    return d + "H100";
  };
  const setting = ([name, value]) => (
    <div key={name} style={{ minWidth: 0 }}>
      <div className="chart-muted" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 12, overflowWrap: "anywhere" }}>{name}</div>
      <div style={{ fontWeight: 500, overflowWrap: "anywhere" }}>{value}</div>
    </div>
  );

  return panel(sweep.box, <>
    {head(tabs("Unlock every", ["Day", "Week", "Month"], every, setEvery), <>{`${total.toLocaleString("en-US")}${unit.startsWith("%") ? "" : " "}${unit} locked`}{play(sweep)}</>)}
    {stats([
      [`Unlocked after ${months(at)}`, whole(unlocked)],
      ["Still locked", whole(supply - unlocked)],
      ["Next unlock", next ? whole(next) : "None"],
    ], 150)}
    {plot({
      label: `Unlock schedule. ${whole(first)}${unit.startsWith("%") ? "" : " "}${unit} unlock after ${months(cliff)}, then ${periods} unlocks of ${whole(perPeriod)}. After ${months(at)}, ${whole(unlocked)} are unlocked.`,
      x: [0, 0.25, 0.5, 0.75, 1].map((f) => [x(end * f), `${Number((end * f).toFixed(1))}${f === 1 ? " mo" : ""}`]),
      y: [100, 50, 0].map((v) => [100 - v, `${v}%`]),
      at: x(at),
      dot: [x(at), y(unlocked)],
      onMove: (f) => sweep.hold(Math.min(end, Math.round(f * end * 1.04))),
      children: line(path(), ORANGE, true),
    })}
    {grid(220, [
      slider("Time Since Start", at, months(at), { max: end, step: end > 6 ? 1 : 0.25 }, sweep.hold),
      slider("Cliff", cliff, months(cliff), { max: 24 }, setCliff),
      slider("Unlocked at the Cliff", upfront, `${upfront}%`, { max: 100, step: 5 }, setUpfront),
      slider("Vesting After the Cliff", length, months(length), { max: 48 }, setLength),
    ])}
    {settings && (
      <div style={{ borderTop: "1px solid #2A2A3C", marginTop: 16, paddingTop: 14 }}>
        {grid(130, [
          ["cliff_unlock_amount", exact(first)],
          ["frequency", periods ? frequency.toLocaleString("en-US") : "0"],
          ["amount_per_period", exact(perPeriod)],
          ["number_of_period", periods.toLocaleString("en-US")],
        ].map(setting))}
      </div>
    )}
  </>);
};
