export const BondingCurve = () => {
  const [name, setName] = useState("Two Segments");
  // SOL raised at the end of segment 1 in the two segment launch
  const boundary = 18.490412372;
  const [raised, setRaised] = useState(boundary);

  const line = "rgba(133,133,161,.25)";
  // Square-root prices (Q64.64) and liquidity of the two launches on the page
  const curves = {
    "Two Segments": {
      start: 101036978416954620,
      segments: [[134734976160032184, 186716176287694117210000000000000], [319506979698850302, 78700521374038396837000000000000]],
      total: 61.224489795,
    },
    "One Segment": {
      start: 101036978837838441,
      segments: [[319506979698850284, 112804218137173882250404035638660]],
      total: 72.42319917,
    },
  };
  const Q128 = Math.pow(2, 128);
  const at = (curve, sol) => {
    let left = sol * 1e9;
    let price = curve.start;
    let sold = 0;
    for (const [upper, liquidity] of curve.segments) {
      const quote = (liquidity * (upper - price)) / Q128;
      const next = left < quote ? price + (left * Q128) / liquidity : upper;
      sold += liquidity / price - liquidity / next;
      price = next;
      left -= quote;
      if (left <= 0) break;
    }
    const sol_per_token = Math.pow(price / Math.pow(2, 64), 2) / 1000;
    // sold is in base units of a 6 decimal token, reported here in millions
    return { price: sol_per_token, cap: sol_per_token * 1e9, sold: sold / 1e12 };
  };

  const curve = curves[name];
  const stops = Array.from({ length: 201 }, (_, i) => (curve.total * i) / 200).concat(boundary).sort((a, b) => a - b);
  const index = stops.reduce((best, v, i) => (Math.abs(v - raised) < Math.abs(stops[best] - raised) ? i : best), 0);
  const sol = stops[index];
  const now = at(curve, sol);

  const price = (v) => v.toFixed(9).replace(/0+$/, "").replace(/\.$/, "");
  const solText = sol === 0 ? "0 SOL" : `${sol.toFixed(2)} SOL`;
  const cap = Math.abs(now.cap - Math.round(now.cap)) < 1e-5 ? String(Math.round(now.cap)) : now.cap.toFixed(1);
  const sold = now.sold < 0.05 ? "0" : `${now.sold.toFixed(1).replace(/\.0$/, "")} million`;
  const progress = `${Math.round((sol / curve.total) * 100)}%`;

  const x = (v) => (v / 72.42319917) * 100;
  const y = (v) => 100 - (v / 3e-7) * 100;
  const path = (c) =>
    Array.from({ length: 121 }, (_, i) => (c.total * i) / 120).concat(boundary).sort((a, b) => a - b)
      .map((v, i) => `${i ? "L" : "M"}${x(v)} ${y(at(c, v).price)}`).join("");
  const axis = { position: "absolute", fontSize: 11, opacity: 0.65, lineHeight: "14px", whiteSpace: "nowrap" };
  const stroke = { fill: "none", vectorEffect: "non-scaling-stroke" };
  const stat = (label, value) => (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, opacity: 0.65 }}>{label}</div>
      <div style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.35, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    </div>
  );

  return (
    <div className="not-prose" style={{ border: `1px solid ${line}`, borderRadius: 14, padding: 18, fontSize: 14, background: "rgba(133,133,161,.06)", margin: "20px 0" }}>
      <div role="group" aria-label="Launch" style={{ display: "inline-flex", border: `1px solid ${line}`, borderRadius: 9, padding: 2 }}>
        {Object.keys(curves).map((key) => (
          <button key={key} type="button" aria-pressed={name === key} onClick={() => setName(key)}
            style={{ padding: "4px 12px", borderRadius: 7, fontWeight: 500, background: name === key ? "rgba(133,133,161,.25)" : "transparent", opacity: name === key ? 1 : 0.65 }}>
            {key}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(140px, 100%), 1fr))", gap: "14px 20px", margin: "16px 0" }}>
        {stat("Price per token (SOL)", price(now.price))}
        {stat("Market cap", `${cap} SOL`)}
        {stat("Tokens sold", sold)}
        {stat("Progress to graduation", progress)}
      </div>

      <div role="img" aria-label={`${name} launch. At ${solText} raised the price is ${price(now.price)} SOL per token and the market cap is ${cap} SOL.`}
        style={{ position: "relative", height: 200, marginBottom: 14 }}>
        <div style={{ position: "absolute", left: 66, right: 8, top: 8, bottom: 22 }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${y(i * 1e-7)}H100`} stroke={line} strokeWidth="1" {...stroke} />)}
            {Object.keys(curves).filter((k) => k !== name).map((k) => (
              <path key={k} d={path(curves[k])} stroke="#6E45FF" strokeOpacity="0.8" strokeWidth="1.5" {...stroke} />
            ))}
            <path d={path(curve)} stroke="#F54B00" strokeWidth="2.25" {...stroke} />
            <path d={`M${x(sol)} 0V100`} stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" strokeWidth="1" {...stroke} />
          </svg>
          <span style={{ position: "absolute", width: 9, height: 9, borderRadius: 9, background: "#F54B00", left: `${x(sol)}%`, top: `${y(now.price)}%`, transform: "translate(-50%,-50%)" }} />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ ...axis, right: "calc(100% + 8px)", top: `${y(i * 1e-7)}%`, transform: "translateY(-50%)" }}>{price(i * 1e-7)}</span>
          ))}
          {[0, 20, 40, 60].map((v) => (
            <span key={v} style={{ ...axis, left: `${x(v)}%`, top: "calc(100% + 6px)", transform: v ? "translateX(-50%)" : "none" }}>{v}{v === 60 ? " SOL" : ""}</span>
          ))}
        </div>
      </div>

      <label style={{ display: "block" }}>
        <span style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <span style={{ opacity: 0.75 }}>SOL Raised</span>
          <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{solText} of {curve.total.toFixed(2)}</span>
        </span>
        <input type="range" aria-label="SOL Raised" aria-valuetext={solText} min={0} max={stops.length - 1} step={1} value={index}
          onChange={(e) => setRaised(stops[Number(e.target.value)])} style={{ width: "100%", margin: "6px 0 0", accentColor: "#F54B00" }} />
      </label>
    </div>
  );
};
