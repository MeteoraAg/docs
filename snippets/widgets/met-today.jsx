import { head, num, panel, pending, stats, title, useApi } from "/snippets/widgets/kit.jsx";

// The MET price and supply, from the token data of the MET-USDC pool on DAMM v2.
export const MetToday = () => {
  const met = useApi(["https://damm-v2.datapi.meteora.ag/pools/BnztueWcXv93mgW7yJe8WYpnCxpz34nujPhfjQT6SLu1"], ([{ token_x: { symbol, price, total_supply: supply } }]) => {
    if (symbol !== "MET" || !(price > 0 && supply > 0)) throw new Error("A figure is missing");
    return { price, supply };
  });

  return panel(null, <>
    {head(title("MET Today"))}
    {met.data ? stats([
      ["Price", `$${num(met.data.price, 4)}`],
      ["Total supply", num(met.data.supply, 0)],
      ["Burned since TGE", num(1000000000 - met.data.supply, 0)],
    ]) : pending(met, 44)}
  </>);
};
