import { CYAN, GRAY, ORANGE, VIOLET, grid, head, note, num, panel, pct, slider, split, tabs } from "/snippets/widgets/kit.jsx";

// Who receives the trading fee of one swap.
export const FeeSplit = ({ product = "damm-v2" }) => {
  const orders = product === "dlmm" || product === "dlmm-pro";
  const preset = product === "dlmm" ? "Preset Pool" : "Config Pool";
  const [fee, setFee] = useState({ "damm-v2": 1, dbc: 1, dlmm: 0.25, "dlmm-pro": 0.3 }[product]);
  const [pool, setPool] = useState(preset);
  const [referral, setReferral] = useState("With Referral");
  const [filled, setFilled] = useState(0);
  const [creator, setCreator] = useState(50);
  const [compound, setCompound] = useState(0);

  const total = 10 * fee;
  const byOrders = orders ? (total * filled) / 100 : 0;
  const byLps = total - byOrders;
  const rate = orders && pool === preset ? 0.1 : 0.2;
  const protocol = byLps * rate + byOrders / 2;
  // On the part filled by limit orders, the referral is worked out as if the protocol took the LP rate
  const host = referral === "With Referral" ? (byLps + byOrders) * rate * 0.2 : 0;
  const net = byLps * (1 - rate);
  const usdc = (v) => `${v && v < 0.1 ? num(v, 3).replace(/0$/, "") : num(v)} USDC`;

  const earners = {
    dlmm: [["Liquidity providers", net, ORANGE], ["Limit order owners", byOrders / 2, VIOLET]],
    "dlmm-pro": [["LPs in range", net, ORANGE], ["Limit order makers", byOrders / 2, VIOLET]],
    "damm-v2": [["Liquidity providers, to claim", net * (1 - compound / 100), ORANGE], ["Added to the pool's reserves", (net * compound) / 100, VIOLET]],
    dbc: [["Partner", net * (1 - creator / 100), ORANGE], ["Creator", (net * creator) / 100, VIOLET]],
  }[product].filter(([name, value]) => value || !/reserves|order/.test(name));
  const items = [...earners, ["App that sent the swap", host, CYAN], ["Meteora", protocol - host, GRAY]];

  return panel(null, <>
    {head(<>
      {orders && tabs("Pool", [preset, "Launch Pool"], pool, setPool)}
      {tabs("Referral", ["With Referral", "No Referral"], referral, setReferral)}
    </>, `${usdc(total)} in fees`)}
    {split(`Split of the fee on a 1,000 USDC swap`, items.map(([name, value, color]) => [name, value, usdc(value), color]), total)}
    {grid(220, [
      slider("Trading Fee", fee, pct(fee), { min: product === "dbc" ? 0.25 : 0.05, max: product === "dlmm" ? 10 : 20, step: 0.05 }, setFee),
      orders && slider("Filled by Limit Orders", filled, `${filled}%`, { max: 100, step: 5 }, setFilled),
      product === "dbc" && slider("Creator's Share", creator, `${creator}%`, { max: 100, step: 5 }, setCreator),
      product === "damm-v2" && slider("Compounding Share", compound, `${compound}%`, { max: 100, step: 5 }, setCompound),
    ].filter(Boolean))}
    {note(product === "dlmm-pro"
      ? "On a pool created from a dynamic config, the partner's share comes out of Meteora's part."
      : product === "damm-v2" ? "Leave the compounding share at 0% for a concentrated pool." : "The trader pays the fee once. A referral never changes what the trader pays.")}
  </>);
};
