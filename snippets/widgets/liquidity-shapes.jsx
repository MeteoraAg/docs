export const LiquidityShapes = () => {
  const [shape, setShape] = useState("Spot");
  const [filled, setFilled] = useState(10);

  const line = "rgba(133,133,161,.25)";
  // Weight of each bin, from the active bin down
  const weights = {
    Spot: () => 1,
    Curve: (i) => 10 - i,
    "Bid-Ask": (i) => i + 1,
  };
  const all = Array.from({ length: 10 }, (_, i) => weights[shape](i));
  const sum = all.reduce((a, b) => a + b, 0);
  const bins = all.map((w, i) => ({ price: 100 / Math.pow(1.01, i), usdc: (1000 * w) / sum }));
  const done = bins.slice(0, filled);
  const spent = done.reduce((a, b) => a + b.usdc, 0);
  const sol = done.reduce((a, b) => a + b.usdc / b.price, 0);
  const average = filled ? (spent / sol).toFixed(2) : "None";
  const left = filled === 10 ? "0.00" : (1000 - spent).toFixed(2);
  const reached = filled ? `${bins[filled - 1].price.toFixed(2)} USDC` : "Above 100.00 USDC";

  const stat = (label, value) => (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, opacity: 0.65 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.3, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );
  const column = (values, title, align) => (
    <div style={{ textAlign: align, fontSize: 12, fontVariantNumeric: "tabular-nums" }}>
      <div style={{ fontSize: 11, opacity: 0.65, height: 22 }}>{title}</div>
      {values.map((v, i) => <div key={i} style={{ height: 22, lineHeight: "22px", opacity: i < filled ? 1 : 0.65 }}>{v}</div>)}
    </div>
  );
  const key = (color, text) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{ width: 9, height: 9, borderRadius: 2, background: color }} />{text}
    </span>
  );

  return (
    <div className="not-prose" style={{ border: `1px solid ${line}`, borderRadius: 14, padding: 18, fontSize: 14, background: "rgba(133,133,161,.06)", margin: "20px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <div role="group" aria-label="Shape" style={{ display: "inline-flex", border: `1px solid ${line}`, borderRadius: 9, padding: 2 }}>
          {Object.keys(weights).map((name) => (
            <button key={name} type="button" aria-pressed={shape === name} onClick={() => setShape(name)}
              style={{ padding: "4px 12px", borderRadius: 7, fontWeight: 500, background: shape === name ? "rgba(133,133,161,.25)" : "transparent", opacity: shape === name ? 1 : 0.65 }}>
              {name}
            </button>
          ))}
        </div>
        <span style={{ display: "inline-flex", gap: 14, fontSize: 12 }}>{key("#6E45FF", "USDC")}{key("#F54B00", "Bought SOL")}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(130px, 100%), 1fr))", gap: "14px 20px", margin: "16px 0" }}>
        {stat("SOL bought", sol.toFixed(2))}
        {stat("Average price (USDC)", average)}
        {stat("USDC left", left)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, marginBottom: 14 }}>
        {column(bins.map((b) => b.price.toFixed(2)), "Bin price", "right")}
        <svg role="img" aria-label={`${shape} shape with ${filled} of 10 bins filled: ${sol.toFixed(2)} SOL bought and ${left} USDC left.`}
          viewBox="0 0 100 220" preserveAspectRatio="none" style={{ width: "100%", height: 220, marginTop: 22, minWidth: 0 }}>
          {bins.map((b, i) => (
            <rect key={i} x="0" y={i * 22 + 4} width={(b.usdc / (10000 / 55)) * 100} height="14" fill={i < filled ? "#F54B00" : "#6E45FF"} />
          ))}
          <path d="M0 0V220" stroke={line} strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {column(bins.map((b) => b.usdc.toFixed(2)), "USDC", "right")}
      </div>

      <label style={{ display: "block" }}>
        <span style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0 8px" }}>
          <span style={{ opacity: 0.75 }}>Price Falls To</span>
          <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{reached}</span>
        </span>
        <input type="range" aria-label="Price Falls To" aria-valuetext={`${reached}, ${filled} of 10 bins filled`} min={0} max={10} step={1} value={filled}
          onChange={(e) => setFilled(Number(e.target.value))} style={{ width: "100%", margin: "6px 0 0", accentColor: "#F54B00" }} />
      </label>
      <div style={{ fontSize: 12, opacity: 0.65, marginTop: 10 }}>Move the slider right to lower the price one bin at a time. Fees are left out.</div>
    </div>
  );
};
