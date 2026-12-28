import { GRAY, MUTED, ORANGE, grid, head, legend, line, note, panel, pct, play, plot, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// A base fee that falls over time. Each period count, step size and rounding follows the program and the SDK.
export const FeeSchedule = ({ from = 50, to = 1, periods = 60, minutes = 60, minFee = 0.01, amount = 10 }) => {
  const [curve, setCurve] = useState("Linear");
  const [opening, setOpening] = useState(from);
  const [final, setFinal] = useState(Math.max(to, minFee));
  const [duration, setDuration] = useState(minutes);
  const rest = periods / 2;
  const [period, setPeriod] = useState(rest);
  const sweep = useSweep({ value: period, set: setPeriod, max: periods, rest, ms: 1800 / periods });

  const end = Math.min(final, opening);
  const cliff = Math.round(opening * 1e7);
  const target = Math.round(end * 1e7);
  const linearStep = Math.floor((cliff - target) / periods);
  // The SDK's reduction factor: whole basis points, never ending below the final fee
  const expStep = Math.floor(10000 * (1 - Math.pow(target / cliff, 1 / periods)) + 1e-9);
  const feeAt = (name, n) => Math.floor(name === "Linear" ? cliff - n * linearStep : cliff * Math.pow(1 - expStep / 10000, n)) / 1e7;
  const other = curve === "Linear" ? "Exponential" : "Linear";
  const fee = feeAt(curve, period);
  const time = (n) => {
    const seconds = Math.round((n * duration * 60) / periods);
    const m = Math.floor(seconds / 60);
    return seconds % 60 ? `${m} min ${seconds % 60} s` : `${m} min`;
  };

  // A little wider than the schedule, so the level after the last step is visible
  const x = (n) => (n / (periods * 1.06)) * 100;
  const y = (v) => 100 - (v / opening) * 100;
  const path = (name) => {
    let d = `M0 ${y(feeAt(name, 0))}`;
    for (let n = 1; n <= periods; n++) d += `H${x(n)}V${y(feeAt(name, n))}`;
    return d + "H100";
  };

  return panel(sweep.box, <>
    {head(tabs("Curve", ["Linear", "Exponential"], curve, setCurve), <>{legend([[ORANGE, curve], [GRAY, other]])}{play(sweep)}</>)}
    {stats([
      [`Fee after ${time(period)}`, pct(fee)],
      [`Paid on a ${amount} SOL buy`, `${((amount * fee) / 100).toFixed(2)} SOL`],
      [`${other} at that time`, pct(feeAt(other, period)), MUTED],
    ])}
    {plot({
      label: `${curve} fee schedule from ${pct(opening)} to ${pct(end)}. After ${time(period)} the fee is ${pct(fee)}.`,
      x: [0, 0.25, 0.5, 0.75, 1].map((f) => [x(periods * f), `${Number((duration * f).toFixed(2))}${f === 1 ? " min" : ""}`]),
      y: [1, 0.5, 0].map((f) => [100 - f * 100, `${Number((opening * f).toFixed(1))}%`]),
      at: x(period),
      dot: [x(period), y(fee)],
      onMove: (f) => sweep.hold(Math.min(periods, Math.floor(f * periods * 1.06))),
      children: <>{line(path(other), GRAY)}{line(path(curve), ORANGE, true)}</>,
    })}
    {grid(220, [
      slider("Time Since Opening", period, time(period), { max: periods }, sweep.hold),
      slider("Duration", duration, `${duration} min`, { min: 5, max: 240, step: 5 }, setDuration),
      slider("Opening Fee", opening, pct(opening), { min: 1, max: 99 }, setOpening),
      slider("Final Fee", end, pct(end), { min: minFee, max: Math.min(10, opening), step: 0.01 }, setFinal),
    ])}
    {expStep === 0 && cliff > target && note(`These two fees are too close for an exponential schedule with ${periods} steps.`)}
  </>);
};
