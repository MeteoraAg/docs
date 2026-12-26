export const VestingSchedule = ({ total = 48000000 }) => {
  const [every, setEvery] = useState("Month");
  const [cliff, setCliff] = useState(12);
  const [upfront, setUpfront] = useState(25);
  const [length, setLength] = useState(36);
  const [wanted, setWanted] = useState(18);

  const line = "rgba(133,133,161,.25)";
  const MONTH = 2629800;
  const frequency = { Day: 86400, Week: 604800, Month: MONTH }[every];

  // Amounts are whole base units of a token with 6 decimals, like the program's settings
  const supply = total * 1e6;
  const periods = upfront === 100 ? 0 : Math.floor((length * MONTH) / frequency);
  const perPeriod = periods ? Math.floor((supply * (100 - upfront)) / 100 / periods) : 0;
  const first = supply - perPeriod * periods;

  const end = Math.max(cliff + length, 1);
  const at = Math.min(wanted, end);
  const passed = (month) => Math.min(Math.floor(((month - cliff) * MONTH) / frequency), periods);
  const unlockedAt = (month) => (month < cliff ? 0 : first + passed(month) * perPeriod);
  const unlocked = unlockedAt(at);
  const next = at < cliff ? first : passed(at) < periods ? perPeriod : 0;

  const whole = (units) => Math.round(units / 1e6).toLocaleString("en-US");
  const exact = (units) => (units / 1e6).toLocaleString("en-US", { maximumFractionDigits: 6 });
  const months = (n) => `${n} ${n === 1 ? "month" : "months"}`;

  const x = (month) => (month / (end * 1.04)) * 100;
  const y = (units) => 100 - (units / supply) * 100;
  const path = () => {
    let d = `M0 100H${x(cliff)}V${y(first)}`;
    for (let n = 1; n <= periods; n++) d += `H${x(cliff + (n * frequency) / MONTH)}V${y(first + n * perPeriod)}`;
    return d + "H100";
  };
  const axis = { position: "absolute", fontSize: 11, opacity: 0.65, lineHeight: "14px", whiteSpace: "nowrap" };
  const stroke = { fill: "none", vectorEffect: "non-scaling-stroke" };

  const slider = (label, value, shown, max, step, set) => (
    <label style={{ display: "block", minWidth: 0 }}>
      <span style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <span style={{ opacity: 0.75 }}>{label}</span>
        <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{shown}</span>
      </span>
      <input type="range" aria-label={label} aria-valuetext={shown} min={0} max={max} step={step} value={value}
        onChange={(e) => set(Number(e.target.value))} style={{ width: "100%", margin: "6px 0 0", accentColor: "#F54B00" }} />
    </label>
  );
  const stat = (label, value) => (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, opacity: 0.65 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.3, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );
  const setting = (name, value) => (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 12, opacity: 0.65, overflowWrap: "anywhere" }}>{name}</div>
      <div style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" }}>{value}</div>
    </div>
  );
  const columns = (min) => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`, gap: "14px 20px" });

  return (
    <div className="not-prose" style={{ border: `1px solid ${line}`, borderRadius: 14, padding: 18, fontSize: 14, background: "rgba(133,133,161,.06)", margin: "20px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <div role="group" aria-label="Unlock every" style={{ display: "inline-flex", border: `1px solid ${line}`, borderRadius: 9, padding: 2 }}>
          {["Day", "Week", "Month"].map((name) => (
            <button key={name} type="button" aria-pressed={every === name} onClick={() => setEvery(name)}
              style={{ padding: "4px 12px", borderRadius: 7, fontWeight: 500, background: every === name ? "rgba(133,133,161,.25)" : "transparent", opacity: every === name ? 1 : 0.65 }}>
              Every {name}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 12, opacity: 0.65 }}>{total.toLocaleString("en-US")} tokens locked</span>
      </div>

      <div style={{ ...columns(150), margin: "16px 0" }}>
        {stat(`Unlocked after ${months(at)}`, whole(unlocked))}
        {stat("Still locked", whole(supply - unlocked))}
        {stat("Next unlock", next ? whole(next) : "None")}
      </div>

      <div role="img" aria-label={`Unlock schedule. ${whole(first)} tokens unlock after ${months(cliff)}, then ${periods} unlocks of ${whole(perPeriod)}. After ${months(at)}, ${whole(unlocked)} tokens are unlocked.`}
        style={{ position: "relative", height: 190, margin: "0 0 14px" }}>
        <div style={{ position: "absolute", left: 40, right: 12, top: 8, bottom: 22 }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            {[0, 50, 100].map((v) => <path key={v} d={`M0 ${v}H100`} stroke={line} strokeWidth="1" {...stroke} />)}
            <path d={path()} stroke="#F54B00" strokeWidth="2.25" {...stroke} />
            <path d={`M${x(at)} 0V100`} stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" strokeWidth="1" {...stroke} />
          </svg>
          <span style={{ position: "absolute", width: 9, height: 9, borderRadius: 9, background: "#F54B00", left: `${x(at)}%`, top: `${y(unlocked)}%`, transform: "translate(-50%,-50%)" }} />
          {[100, 50, 0].map((share) => (
            <span key={share} style={{ ...axis, right: "calc(100% + 8px)", top: `${100 - share}%`, transform: "translateY(-50%)" }}>{share}%</span>
          ))}
          {[0, 0.25, 0.5, 0.75, 1].map((f) => (
            <span key={f} style={{ ...axis, left: `${x(end * f)}%`, top: "calc(100% + 6px)", transform: f ? "translateX(-50%)" : "none" }}>
              {Number((end * f).toFixed(1))}{f === 1 ? " mo" : ""}
            </span>
          ))}
        </div>
      </div>

      <div style={columns(220)}>
        {slider("Time Since Start", at, months(at), end, 1, setWanted)}
        {slider("Cliff", cliff, months(cliff), 24, 1, setCliff)}
        {slider("Unlocked at the Cliff", upfront, `${upfront}%`, 100, 5, setUpfront)}
        {slider("Vesting After the Cliff", length, months(length), 48, 1, setLength)}
      </div>

      <div style={{ ...columns(130), borderTop: `1px solid ${line}`, marginTop: 16, paddingTop: 14 }}>
        {setting("cliff_unlock_amount", exact(first))}
        {setting("frequency", periods ? frequency.toLocaleString("en-US") : "0")}
        {setting("amount_per_period", exact(perPeriod))}
        {setting("number_of_period", periods.toLocaleString("en-US"))}
      </div>
    </div>
  );
};
