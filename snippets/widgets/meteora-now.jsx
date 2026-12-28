import { CYAN, GRAY, ORANGE, VIOLET, head, panel, pending, split, stats, tabs, useApi, usd } from "/snippets/widgets/kit.jsx";

// What the pools of each product hold, trade and earn right now.
export const MeteoraNow = () => {
  const [figure, setFigure] = useState("TVL");
  const names = ["TVL", "Volume", "Fees to LPs"];
  const urls = [...["dlmm", "damm-v2", "dlmm-pro"].map((host) => `https://${host}.datapi.meteora.ag/stats/protocol_metrics`), "https://damm-api.meteora.ag/pools-metrics"];

  const now = useApi(urls, ([dlmm, dammV2, dlmmPro, dammV1]) => {
    const figures = ({ total_tvl, volume_24h, fee_24h }) => [total_tvl, volume_24h, fee_24h];
    const products = [
      ["DLMM", ORANGE, figures(dlmm)],
      ["DAMM v2", VIOLET, figures(dammV2)],
      // DAMM v1 only reports the full trading fee
      ["DAMM v1", GRAY, [dammV1.dynamic_amm_tvl, dammV1.dynamic_amm_daily_volume]],
      ["DLMM Pro", CYAN, figures(dlmmPro)],
    ];
    if (!products.every(([, , values]) => values.every((v) => v > 0))) throw new Error("A figure is missing");
    return products;
  });
  const rows = (i) => now.data.filter(([, , values]) => values.length > i).map(([name, color, values]) => [name, values[i], usd(values[i]), color]);
  const total = (i) => rows(i).reduce((sum, [, v]) => sum + v, 0);

  return panel(null, <>
    {head(tabs("Figure", names, figure, setFigure))}
    {now.data ? <>
      {stats([
        ["TVL", usd(total(0))],
        ["Volume, 24 hours", usd(total(1))],
        ["Fees to LPs, 24 hours", usd(total(2))],
      ])}
      {split(figure, rows(names.indexOf(figure)), total(names.indexOf(figure)))}
    </> : pending(now, 215)}
  </>);
};
