export const FeeSchedule = ({ minFee = 0.01, amount = 10 }) => {
  const [mode, setMode] = useState("Linear");
  const [opening, setOpening] = useState(50);
  const [final, setFinal] = useState(Math.max(1, minFee));
  const [duration, setDuration] = useState(60);
  const [period, setPeriod] = useState(30);

  const line = "rgba(133,133,161,.25)";
  const end = Math.min(final, opening);
  const cliff = Math.round(opening * 1e7);
  const target = Math.round(end * 1e7);
  const linearStep = Math.floor((cliff - target) / 60);
  // The SDK's reduction factor: whole basis points, never ending below the final fee
  const expStep = Math.floor(10000 * (1 - Math.pow(target / cliff, 1 / 60)) + 1e-9);
  const feeAt = (curve, n) => {
    const p = Math.min(n, 60);
    const numerator = curve === "Linear" ? cliff - p * linearStep : cliff * Math.pow(1 - expStep / 10000, p);
    return Math.floor(numerator) / 1e7;
  };
  const other = mode === "Linear" ? "Exponential" : "Linear";
  const fee = feeAt(mode, period);
  const pct = (v) => v.toFixed(2).replace(/\.00$/, "") + "%";
  const time = (n) => {
    const seconds = n * duration;
    const m = Math.floor(seconds / 60);
    return seconds % 60 ? `${m} min ${seconds % 60} s` : `${m} min`;
  };

  // 64 periods wide, so the level after the last step is visible
  const x = (n) => (n / 64) * 100;
  const y = (v) => 100 - (v / opening) * 100;
  const path = (curve) => {
    let d = `M0 ${y(feeAt(curve, 0))}`;
    for (let n = 1; n <= 60; n++) d += `H${x(n)}V${y(feeAt(curve, n))}`;
    return d + "H100";
  };
  const axis = { position: "absolute", fontSize: 11, opacity: 0.65, lineHeight: "14px", whiteSpace: "nowrap" };
  const stroke = { fill: "none", vectorEffect: "non-scaling-stroke" };

  const slider = (label, value, shown, min, max, step, set) => (
    <label style={{ display: "block", minWidth: 0 }}>
      <span style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <span style={{ opacity: 0.75 }}>{label}</span>
        <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{shown}</span>
      </span>
      <input type="range" aria-label={label} aria-valuetext={shown} min={min} max={max} step={step} value={value}
        onChange={(e) => set(Number(e.target.value))} style={{ width: "100%", margin: "6px 0 0", accentColor: "#F54B00" }} />
    </label>
  );
  const stat = (label, value) => (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, opacity: 0.65 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.3, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );
  const columns = (min) => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`, gap: "14px 20px" });

  return (
    <div className="not-prose" style={{ border: `1px solid ${line}`, borderRadius: 14, padding: 18, fontSize: 14, background: "rgba(133,133,161,.06)", margin: "20px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <div role="group" aria-label="Curve" style={{ display: "inline-flex", border: `1px solid ${line}`, borderRadius: 9, padding: 2 }}>
          {["Linear", "Exponential"].map((name) => (
            <button key={name} type="button" aria-pressed={mode === name} onClick={() => setMode(name)}
              style={{ padding: "4px 12px", borderRadius: 7, fontWeight: 500, background: mode === name ? "rgba(133,133,161,.25)" : "transparent", opacity: mode === name ? 1 : 0.65 }}>
              {name}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 12, opacity: 0.65 }}>60 periods of {duration} s</span>
      </div>

      <div style={{ ...columns(130), margin: "16px 0" }}>
        {stat(`Fee after ${time(period)}`, pct(fee))}
        {stat(`Paid on a ${amount} SOL buy`, `${((amount * fee) / 100).toFixed(2)} SOL`)}
        {stat(`${other} at that time`, <span style={{ opacity: 0.6 }}>{pct(feeAt(other, period))}</span>)}
      </div>

      <div role="img" aria-label={`${mode} fee schedule from ${pct(opening)} to ${pct(end)}. After ${time(period)} the fee is ${pct(fee)}.`}
        style={{ position: "relative", height: 190, margin: "0 0 14px" }}>
        <div style={{ position: "absolute", left: 40, right: 12, top: 8, bottom: 22 }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            {[0, 50, 100].map((v) => <path key={v} d={`M0 ${v}H100`} stroke={line} strokeWidth="1" {...stroke} />)}
            <path d={path(other)} stroke="#6E45FF" strokeOpacity="0.8" strokeWidth="1.5" {...stroke} />
            <path d={path(mode)} stroke="#F54B00" strokeWidth="2.25" {...stroke} />
            <path d={`M${x(period)} 0V100`} stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" strokeWidth="1" {...stroke} />
          </svg>
          <span style={{ position: "absolute", width: 9, height: 9, borderRadius: 9, background: "#F54B00", left: `${x(period)}%`, top: `${y(fee)}%`, transform: "translate(-50%,-50%)" }} />
          {[1, 0.5, 0].map((f) => (
            <span key={f} style={{ ...axis, right: "calc(100% + 8px)", top: `${100 - f * 100}%`, transform: "translateY(-50%)" }}>{Number((opening * f).toFixed(1))}%</span>
          ))}
          {[0, 15, 30, 45, 60].map((n) => (
            <span key={n} style={{ ...axis, left: `${x(n)}%`, top: "calc(100% + 6px)", transform: n ? "translateX(-50%)" : "none" }}>
              {Number(((n * duration) / 60).toFixed(2))}{n === 60 ? " min" : ""}
            </span>
          ))}
        </div>
      </div>

      <div style={columns(220)}>
        {slider("Time Since Opening", period, time(period), 0, 60, 1, setPeriod)}
        {slider("Duration", duration, `${duration} min`, 5, 240, 5, setDuration)}
        {slider("Opening Fee", opening, pct(opening), 1, 99, 1, setOpening)}
        {slider("Final Fee", end, pct(end), minFee, Math.min(10, opening), 0.01, setFinal)}
      </div>
      {expStep === 0 && cliff > target && (
        <div style={{ fontSize: 12, opacity: 0.65, marginTop: 12 }}>These two fees are too close for an exponential schedule with 60 periods.</div>
      )}
    </div>
  );
};
