import { GRAY, MUTED, ORANGE, grid, head, legend, line, panel, pct, play, plot, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// A base fee that falls as the price rises. The program counts steps on the square root of the price.
export const MarketCapSchedule = ({ from = 50, to = 1, steps = 100, multiple = 10, amount = 10 }) => {
  const [curve, setCurve] = useState("Linear");
  const [opening, setOpening] = useState(from);
  const [final, setFinal] = useState(to);
  const [target, setTarget] = useState(multiple);
  const [wanted, setWanted] = useState(2);
  const most = 1 + (target - 1) * 1.1;
  const price = Math.min(wanted, most);
  const sweep = useSweep({ value: price, set: setWanted, min: 1, max: most, rest: 2, step: (target - 1) / 80, ms: 28 });

  const end = Math.min(final, opening);
  const cliff = Math.round(opening * 1e7);
  const last = Math.round(end * 1e7);
  const priceStep = Math.floor(((Math.sqrt(target) - 1) * 10000) / steps + 1e-9);
  const linearStep = Math.floor((cliff - last) / steps);
  const expStep = Math.floor(10000 * (1 - Math.pow(last / cliff, 1 / steps)) + 1e-9);
  const passed = (p) => Math.min(Math.floor(((Math.sqrt(p) - 1) * 10000) / priceStep + 1e-9), steps);
  const feeAt = (name, p) => {
    const n = passed(p);
    return Math.floor(name === "Linear" ? cliff - n * linearStep : cliff * Math.pow(1 - expStep / 10000, n)) / 1e7;
  };
  const other = curve === "Linear" ? "Exponential" : "Linear";
  const fee = feeAt(curve, price);

  const x = (p) => ((p - 1) / ((target - 1) * 1.1)) * 100;
  const y = (v) => 100 - (v / opening) * 100;
  const path = (name) => {
    let d = `M0 ${y(feeAt(name, 1))}`;
    for (let n = 1; n <= steps; n++) {
      const p = Math.pow(1 + (n * priceStep) / 10000, 2);
      d += `H${x(p)}V${y(feeAt(name, p + 1e-9))}`;
    }
    return d + "H100";
  };
  const times = (p) => `${Number(p.toFixed(2))}x`;

  return panel(sweep.box, <>
    {head(tabs("Curve", ["Linear", "Exponential"], curve, setCurve), <>{legend([[ORANGE, curve], [GRAY, other]])}{play(sweep)}</>)}
    {stats([
      [`Fee at ${times(price)} the opening price`, pct(fee)],
      [`Paid on a ${amount} SOL buy`, `${((amount * fee) / 100).toFixed(2)} SOL`],
      [`${other} at that price`, pct(feeAt(other, price)), MUTED],
    ])}
    {plot({
      label: `${curve} fee from ${pct(opening)} at the opening price to ${pct(end)} at ${times(target)}. At ${times(price)} the fee is ${pct(fee)}.`,
      x: [0, 0.25, 0.5, 0.75, 1].map((f) => [x(1 + f * (target - 1)), times(1 + f * (target - 1))]),
      y: [1, 0.5, 0].map((f) => [100 - f * 100, `${Number((opening * f).toFixed(1))}%`]),
      at: x(price),
      dot: [x(price), y(fee)],
      onMove: (f) => sweep.hold(1 + f * (most - 1)),
      children: <>{line(path(other), GRAY)}{line(path(curve), ORANGE, true)}</>,
    })}
    {grid(220, [
      slider("Price Compared With the Opening", price, times(price), { min: 1, max: most, step: 0.01 }, sweep.hold),
      slider("Price Target", target, times(target), { min: 2, max: 50 }, setTarget),
      slider("Opening Fee", opening, pct(opening), { min: 1, max: 99 }, setOpening),
      slider("Final Fee", end, pct(end), { min: 0.01, max: Math.min(10, opening), step: 0.01 }, setFinal),
    ])}
  </>);
};
