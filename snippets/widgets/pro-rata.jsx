export const ProRata = () => {
  const [total, setTotal] = useState(400000);
  const [cap, setCap] = useState(100000);
  const [wanted, setWanted] = useState(2000);

  const line = "rgba(133,133,161,.25)";
  const most = Math.min(50000, total);
  const deposit = Math.min(wanted, most);
  const spent = (deposit * Math.min(total, cap)) / total;
  const returned = deposit - spent;
  const part = (spent / deposit) * 100;

  const usdc = (v) => `${v.toLocaleString("en-US", { maximumFractionDigits: 2 })} USDC`;
  const share = `${Number(((deposit / total) * 100).toFixed(3))}%`;

  const stat = (label, value, color) => (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
        {color && <span style={{ width: 9, height: 9, borderRadius: 2, background: color }} />}
        <span style={{ opacity: 0.65 }}>{label}</span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.35, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );
  const slider = (label, value, min, max, step, set) => (
    <label style={{ display: "block" }}>
      <span style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0 8px" }}>
        <span style={{ opacity: 0.75 }}>{label}</span>
        <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{usdc(value)}</span>
      </span>
      <input type="range" aria-label={label} aria-valuetext={usdc(value)} min={min} max={max} step={step} value={value}
        onChange={(e) => set(Number(e.target.value))} style={{ width: "100%", margin: "6px 0 0", accentColor: "#F54B00" }} />
    </label>
  );

  return (
    <div className="not-prose" style={{ border: `1px solid ${line}`, borderRadius: 14, padding: 18, fontSize: 14, background: "rgba(133,133,161,.06)", margin: "20px 0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(140px, 100%), 1fr))", gap: "14px 20px", marginBottom: 14 }}>
        {stat("Your share of the vault", share)}
        {stat("Spent", usdc(spent), "#F54B00")}
        {stat("Returned", usdc(returned), "#6E45FF")}
      </div>

      <svg role="img" aria-label={`Of your ${usdc(deposit)} deposit, ${usdc(spent)} is spent and ${usdc(returned)} is returned.`}
        viewBox="0 0 100 14" preserveAspectRatio="none" style={{ width: "100%", height: 14, display: "block", borderRadius: 4 }}>
        <rect x="0" y="0" width={part} height="14" fill="#F54B00" />
        <rect x={part} y="0" width={100 - part} height="14" fill="#6E45FF" />
      </svg>
      <div style={{ fontSize: 12, opacity: 0.65, margin: "8px 0 16px" }}>
        {total > cap
          ? `The vault spends ${usdc(cap)} of the ${usdc(total)} deposited.`
          : "Deposits are within the maximum, so the vault spends all of them and returns nothing."}
        {" "}This assumes the pool can fill the whole buy.
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {slider("Total Deposits", total, 10000, 1000000, 10000, setTotal)}
        {slider("Maximum Buying Amount", cap, 10000, 500000, 10000, setCap)}
        {slider("Your Deposit", deposit, 100, most, 100, setWanted)}
      </div>
    </div>
  );
};
