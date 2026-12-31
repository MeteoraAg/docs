import { ORANGE, VIOLET, grid, head, legend, panel, pending, plot, slider, stats, tabs, useApi, usd } from "/snippets/widgets/kit.jsx";

// Volume and protocol fees of DLMM and DAMM v2 on each of the last 60 full days.
export const ProtocolMetrics = () => {
  const [figure, setFigure] = useState("Volume");
  const [day, setDay] = useState(59);
  const paths = { Volume: "volume", "Protocol Fees": "protocol_fees" };
  const today = Math.floor(Date.now() / 86400000) * 86400;
  const days = Array.from({ length: 60 }, (_, i) => today - (60 - i) * 86400);

  const urls = Object.values(paths).flatMap((path) => ["dlmm", "damm-v2"].map((host) => `https://${host}.datapi.meteora.ag/stats/daily/${path}?start_time=${days[0]}&end_time=${days[59]}`));
  const history = useApi(urls, (answers) => {
    const [volume, volumeV2, fees, feesV2] = answers.map(({ data_points }) => {
      const points = new Map(data_points.map(({ timestamp, clean }) => [timestamp, clean]));
      return days.map((start) => points.get(start));
    });
    if (![volume, volumeV2, fees, feesV2].flat().every((v) => v > 0)) throw new Error("A day is missing");
    return { Volume: [volume, volumeV2], "Protocol Fees": [fees, feesV2] };
  });

  const date = (i) => new Date(days[i] * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

  const chart = ([dlmm, dammV2]) => {
    const totals = dlmm.map((v, i) => v + dammV2[i]);
    const most = Math.max(...totals);
    const unit = 10 ** Math.floor(Math.log10(most));
    const top = [1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((n) => n * unit >= most) * unit;
    const w = 100 / 60;
    const tall = (v) => (v / top) * 100;
    const sum = (from) => usd(totals.slice(from, from + 30).reduce((total, v) => total + v, 0));
    const opacity = (i) => (i === day ? 1 : 0.45);
    return <>
      {stats([[date(day), usd(totals[day])], ["Last 30 days", sum(30)], ["30 days before", sum(0)]], 90)}
      {plot({
        label: `${figure} by day from ${date(0)} to ${date(59)}. Last 30 days: ${sum(30)}. The 30 days before: ${sum(0)}.`,
        left: 48,
        x: [0, 20, 40, 59].map((i) => [(i + 0.5) * w, date(i)]),
        y: [top, top / 2, 0].map((v) => [100 - tall(v), v ? usd(v, 1) : "$0"]),
        blocks: totals.flatMap((_, i) => [
          { key: `dlmm-${i}`, x: i * w, y: 100 - tall(dlmm[i]), w, h: tall(dlmm[i]), color: ORANGE, opacity: opacity(i) },
          { key: `damm-v2-${i}`, x: i * w, y: 100 - tall(totals[i]), w, h: tall(dammV2[i]), color: VIOLET, opacity: opacity(i) },
        ]),
        onMove: (f) => setDay(Math.min(59, Math.floor(f * 60))),
      })}
      {grid(220, [slider("Day", day, date(day), { max: 59 }, setDay)])}
    </>;
  };

  return panel(null, <>
    {head(tabs("Figure", Object.keys(paths), figure, setFigure), legend([[ORANGE, "DLMM"], [VIOLET, "DAMM v2"]]))}
    {history.data ? chart(history.data[figure]) : pending(history, 316)}
  </>);
};
