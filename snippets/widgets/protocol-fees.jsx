import { CYAN, GRAY, ORANGE, grid, head, legend, num, panel, slider, tabs } from "/snippets/widgets/kit.jsx";

// What Meteora keeps of the same trading fee on each product.
export const ProtocolFees = () => {
  const [pool, setPool] = useState("Standard Pool");
  const [referral, setReferral] = useState("With Referral");
  const [filled, setFilled] = useState(0);

  const total = 10;
  const usdc = (v) => `${num(v)} USDC`;
  const products = [["DLMM Pro", true], ["DLMM", true], ["DAMM v2"], ["DBC"], ["DAMM v1"]].map(([name, orders]) => {
    const rate = orders && pool === "Standard Pool" ? 0.1 : 0.2;
    const byOrders = orders ? (total * filled) / 100 : 0;
    const protocol = (total - byOrders) * rate + byOrders / 2;
    // On the part filled by limit orders, the referral is worked out as if the protocol took the LP rate
    const app = referral === "With Referral" ? total * rate * 0.2 : 0;
    return [name, total - protocol, app, protocol - app];
  });

  return panel(null, <>
    {head(<>
      {tabs("Pool", ["Standard Pool", "Launch Pool"], pool, setPool)}
      {tabs("Referral", ["With Referral", "No Referral"], referral, setReferral)}
    </>, `${usdc(total)} in fees`)}
    <div style={{ display: "grid", gap: 14, margin: "16px 0" }}>
      {products.map(([name, earners, app, meteora]) => (
        <div key={name} role="img" aria-label={`${name}. Liquidity providers, makers, partners and creators: ${usdc(earners)}. App that sent the swap: ${usdc(app)}. Meteora: ${usdc(meteora)}.`}>
          <div className="chart-row" style={{ marginBottom: 6 }}><span>{name}</span><b>Meteora keeps {usdc(meteora)}</b></div>
          <div className="chart-track">
            {[[earners, ORANGE], [app, CYAN], [meteora, GRAY]].map(([value, color]) => value > 0 && <i key={color} style={{ width: `${(value / total) * 100}%`, background: color }} />)}
          </div>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", marginBottom: 14 }}>
      {legend([[ORANGE, "LPs, makers, partners and creators"], [CYAN, "App that sent the swap"], [GRAY, "Meteora"]])}
    </div>
    {grid(220, [slider("Filled by Limit Orders on DLMM Pro and DLMM", filled, `${filled}%`, { max: 100, step: 5 }, setFilled)])}
  </>);
};
