import { GRAY, VIOLET, head, num, panel, pending, split, stats, title, useApi } from "/snippets/widgets/kit.jsx";

// The MET price and supply from the token data of the MET-USDC pool on DAMM v2, and the staked MET from the staking account on Solana.
export const MetToday = () => {
  const met = useApi(["https://damm-v2.datapi.meteora.ag/pools/BnztueWcXv93mgW7yJe8WYpnCxpz34nujPhfjQT6SLu1"], ([{ token_x: { symbol, price, total_supply: supply } }]) => {
    if (symbol !== "MET" || !(price > 0 && supply > 0)) throw new Error("A figure is missing");
    return { price, supply };
  });

  // staked_amount is the u64 at byte 104 of the account. This RPC accepts requests from web pages, and api.mainnet-beta.solana.com does not.
  const staking = ["metLXa9nEUV7GJYptkhN7WR1CQ3uNuYS7bRh6LuZeF6", { encoding: "base64", dataSlice: { offset: 104, length: 8 } }];
  const stake = useApi([["https://solana-rpc.publicnode.com", { jsonrpc: "2.0", id: 1, method: "getAccountInfo", params: staking }]], ([{ result }]) => {
    const bytes = Uint8Array.from(atob(result.value.data[0]), (char) => char.charCodeAt(0));
    const staked = Number(new DataView(bytes.buffer).getBigUint64(0, true)) / 1e6;
    if (!(staked > 0)) throw new Error("A figure is missing");
    return staked;
  });

  const part = (name, v, color) => [name, v, `${num(v, 0)} MET, ${num((v / met.data.supply) * 100, 1)}%`, color];

  return panel(null, <>
    {head(title("MET Today"))}
    {met.data ? stats([
      ["Price", `$${num(met.data.price, 4)}`],
      ["Total supply", num(met.data.supply, 0)],
      ["Burned since TGE", num(1000000000 - met.data.supply, 0)],
    ]) : pending(met, 44)}
    {met.data && stake.data
      ? split("Total supply", [part("Staked", stake.data, VIOLET), part("Not staked", met.data.supply - stake.data, GRAY)], met.data.supply)
      : !met.failed && pending(stake, 90)}
  </>);
};
