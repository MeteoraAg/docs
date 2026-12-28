// The price chart and the liquidity charts, drawn as the app draws them.
import { Icon } from "/snippets/replica/icons.jsx";
import { Token, num, tw } from "/snippets/replica/ui.jsx";

// The sample pool: SOL-USDC with a bin step of 10.
export const PRICE = 59.93;
export const priceAt = (bin) => PRICE * 1.001 ** bin;

const X = "#5C3AD4";
const Y = "#06AED4";
const PLOT = 665;
const DAYS = [23, 24, 25, 26, 27];
const AXIS_FONT = '-apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif';
const yOf = (price) => 16.5 + (63 - price) * 42.4;

// A fixed walk through these points, so every reader sees the same chart.
const PATH = [[0, 57.2], [8, 56.9], [10, 59.1], [12, 61.9], [15, 59.3], [17, 58.2], [24, 58.8], [28, 58.2], [32, 59.4], [42, 59.1], [49, 61.1], [52, 62.1], [55, 59.7], [60, 60.9], [66, 61.3], [70, 62.5], [73, 61.2], [80, 60.9], [84, 61.4], [86, 59.9], [92, 59.6], [94, 60.1], [95, PRICE]];
const CANDLES = (() => {
  let seed = 7;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const at = (i) => {
    const k = PATH.findIndex(([x]) => x >= i);
    if (k <= 0) return PATH[0][1];
    const [[x0, y0], [x1, y1]] = [PATH[k - 1], PATH[k]];
    return y0 + ((y1 - y0) * (i - x0)) / (x1 - x0);
  };
  let open = 57.4;
  return Array.from({ length: 96 }, (_, i) => {
    const close = i === 95 ? PRICE : at(i) + (next() - 0.5) * 0.36;
    const candle = { open, close, high: Math.max(open, close) + next() * 0.3, low: Math.min(open, close) - next() * 0.3, volume: i > 9 && i < 13 ? 0.7 + next() * 0.3 : 0.1 + next() * 0.3 };
    open = close;
    return candle;
  });
})();

const Mark = ({ price, label, color }) => (
  <g fontFamily={AXIS_FONT} fontSize="12">
    <line x1="0" x2={PLOT} y1={yOf(price)} y2={yOf(price)} stroke={color} strokeDasharray="1 2" />
    {label && <><rect x={PLOT - 35} y={yOf(price) - 8.5} width="35" height="17" rx="2" fill={color} /><text x={PLOT - 17.5} y={yOf(price) + 4} textAnchor="middle" fill="#f9f9fb">{label}</text></>}
    <rect x={PLOT + 1} y={yOf(price) - 8.5} width="46" height="17" rx="2" fill={color} />
    <text x={PLOT + 24} y={yOf(price) + 4} textAnchor="middle" fill="#f9f9fb">{num(price)}</text>
  </g>
);

// A price line with its label. The app uses these for the range of a position and for limit orders.
export const PriceLine = ({ price, label, color = "rgb(245, 75, 0)", id }) => (
  <>
    <div className={`${tw("absolute left-0 h-px")} replica-move`} style={{ top: yOf(price), right: 68, backgroundColor: color }} />
    <div data-r={id} className={`${tw("absolute flex -translate-y-1/2 items-center rounded-[2px] px-[2px] text-v2-text-primary")} replica-move`} style={{ top: yOf(price), left: 612.8, backgroundColor: color, fontSize: 12, lineHeight: "17px", fontFamily: AXIS_FONT }}>
      <span className={tw("shrink-0 text-center")} style={{ width: 48 }}>{label}</span>
      <span className={tw("ml-[2px] border-l border-[#202031] pl-[8px] pr-[3px] tabular-nums")}>{num(price)}</span>
    </div>
  </>
);

export const PriceBand = ({ from, to }) => (
  <div className={tw("absolute inset-0")}>
    <div className={`${tw("absolute left-0")} replica-move`} style={{ top: yOf(to), height: yOf(from) - yOf(to), right: 68, backgroundColor: "rgba(245, 75, 0, 0.08)" }} />
    {PriceLine({ price: from, label: "Min Bin", id: "line-min" })}
    {PriceLine({ price: to, label: "Max Bin", id: "line-max" })}
  </div>
);

export const PriceChart = ({ height = 336, children }) => (
  <div data-r="chart" className={tw("relative w-full overflow-hidden rounded-b-lg bg-v2-base--1")} style={{ height }}>
    <svg width="733" height={height} viewBox={`0 0 733 ${height}`}>
      <g stroke="#202031" strokeDasharray="4 4" opacity="0.7">
        {[57, 58, 59, 60, 61, 62].map((p) => <line key={p} x1="0" x2={PLOT} y1={yOf(p)} y2={yOf(p)} />)}
        {DAYS.map((d, i) => <line key={d} x1={50 + i * 144} x2={50 + i * 144} y1="0" y2="308.5" />)}
      </g>
      {CANDLES.map((c, i) => {
        const x = 9 + i * 6.25;
        const up = c.close >= c.open;
        return (
          <g key={i} fill={up ? "#24c98d" : "#ef4a66"}>
            <rect x={x} y={308.5 - c.volume * 74} width="5" height={c.volume * 74} fill={up ? "#1a5f58" : "#85323e"} />
            <rect x={x + 2} y={yOf(c.high)} width="1" height={yOf(c.low) - yOf(c.high)} />
            <rect x={x} y={yOf(Math.max(c.open, c.close))} width="5" height={Math.max(1, Math.abs(yOf(c.open) - yOf(c.close)))} />
          </g>
        );
      })}
      <path d={`M${PLOT + 0.5} 0V${height}M0 308.5H733`} stroke="#202031" fill="none" />
      <g fontFamily={AXIS_FONT} fontSize="12" fill="#6c6c89">
        {[57, 58, 59, 60, 61, 62, 63].map((p) => <text key={p} x={PLOT + 24} y={yOf(p) + 4} textAnchor="middle">{num(p)}</text>)}
        {DAYS.map((d, i) => <text key={d} x={50 + i * 144} y="327" textAnchor="middle" fontWeight="600">{d}</text>)}
      </g>
      {Mark({ price: 62.65, label: "High", color: "#434360" })}
      {Mark({ price: 56.74, label: "Low", color: "#434360" })}
      {Mark({ price: PRICE, color: "#ef4a66" })}
      <g fontFamily={AXIS_FONT} fontSize="13" fill="#ef4a66">
        <text x="17" y="21"><tspan fill="#9595b2">O</tspan>59.96 <tspan fill="#9595b2">H</tspan>60.07 <tspan fill="#9595b2">L</tspan>59.88 <tspan fill="#9595b2">C</tspan>59.93 -0.03 (−0.05%)</text>
        <text x="17" y="45"><tspan fill="#6c6c89">Volume</tspan> &nbsp;338.41 K</text>
      </g>
    </svg>
    {children}
    <svg className={tw("absolute left-[20px] top-[262px]")} width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill="#131722" stroke="#2a2a3c" /><path d="M14 23h-4v-8H6v-4h8v12zM24 23h-4.4l5-12H29zM19.5 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="#fff" /></svg>
  </div>
);

const ChartTool = ({ children }) => <div className={tw("flex items-center justify-center gap-1 px-1.5 py-1.5 text-v2-xsm font-medium leading-5 text-v2-text-secondary")}>{children}</div>;

// The price chart with its header, token prices and toolbar.
export const ChartSection = ({ ape = "0.1", children }) => (
  <>
    <div className={tw("mb-[6px] flex h-10 w-full shrink-0 items-center justify-between gap-2 rounded-lg bg-v2-base-0 pl-4 pr-2")}>
      <span className={tw("whitespace-nowrap text-sm font-semibold text-v2-text-primary underline decoration-dashed decoration-v2-text-tertiary underline-offset-4")}>Price Chart</span>
      <div className={tw("flex items-center gap-2")}>
        <div className={tw("flex items-stretch gap-px")}>
          <div data-r="ape" className={tw("flex items-center gap-0.5 rounded-l-md bg-v2-primary-tint-300 py-1.5 pl-2 pr-1.5 text-xsm text-v2-text-primary")}>
            {Icon({ n: "ape" })}<span className={tw("mx-0.5 whitespace-nowrap")}>Ape In</span><span className={tw("mr-0.5")}>{ape}</span>{Token({ t: "SOL", size: 16 })}
          </div>
          <div data-r="ape-settings" className={tw("flex items-center rounded-r-md bg-v2-primary-tint-300 py-1.5 pl-1.5 pr-2 text-v2-primary-600")}>{Icon({ n: "gear", w: 16 })}</div>
        </div>
        <span className={tw("p-1 text-v2-text-tertiary")}>{Icon({ n: "collapse", w: 18 })}</span>
      </div>
    </div>
    <div className={tw("shrink-0 rounded-lg bg-v2-base--1")}>
      <div className={tw("flex h-[37px] items-center gap-4 border-b border-v2-border-tertiary pl-4 text-xsm font-medium text-v2-text-secondary")}>
        <span className={tw("flex gap-1.5")}>SOL Price (USD):<span className={tw("text-v2-text-primary")}>$59.90</span><span className={tw("text-v2-danger-primary")}>-3.78%</span></span>
        <span className={tw("flex gap-1.5")}>Market Cap:<span className={tw("text-v2-text-primary")}>$35.74B</span></span>
        <span className={tw("flex gap-1.5")}>24h Vol:<span className={tw("text-v2-text-primary")}>$2.6B</span></span>
      </div>
      <div className={tw("flex h-8 items-center gap-[5px] pl-2.5")}>
        {ChartTool({ children: <>1h{Icon({ n: "caret", w: 14 })}</> })}
        {ChartTool({ children: Icon({ n: "fx", w: 20 }) })}
        {ChartTool({ children: Icon({ n: "candles", w: 20 }) })}
        {ChartTool({ children: <>{Icon({ n: "flip", w: 13 })}<span className={tw("w-[38px]")}>Price</span></> })}
        {ChartTool({ children: <>{Icon({ n: "usd", w: 14 })}<span className={tw("w-[28px]")}>USD</span></> })}
        {ChartTool({ children: <>{Icon({ n: "binLines", w: 14 })}Bin Lines</> })}
        {ChartTool({ children: Icon({ n: "gear", w: 16 }) })}
        {ChartTool({ children: Icon({ n: "fullscreen", w: 16 }) })}
      </div>
      {PriceChart({ children })}
    </div>
  </>
);

const PriceTip = ({ x, y = 3, price }) => (
  <g>
    <rect x={x - 46} y={y} width="92" height="36" rx="5" fill="#2a2a3c" />
    <text x={x} y={y + 15} textAnchor="middle" fontSize="10" fontWeight="500" fill="#f9f9fb">Pool Price</text>
    <text x={x} y={y + 29} textAnchor="middle" fontSize="10" fontWeight="500" fill="#f9f9fb">{price}</text>
  </g>
);

// The pool's liquidity on the left of the pool page.
export const DEPTH = Array.from({ length: 94 }, (_, i) => (i < 9 ? 6 : i < 16 ? 9 : i < 54 ? 26 + (i - 16) * 0.13 : i < 86 ? 55 - (i % 9 === 0 ? 1 : 0) : 34));

export const PoolDepth = ({ unit = "USDC/SOL" }) => (
  <svg width="248" height="132" viewBox="0 0 248 132" fontFamily="Inter, sans-serif">
    {DEPTH.map((h, i) => <rect key={i} x={2 + i * 2.6} y={101 - h} width="2" height={h} fill={i < 47 ? Y : X} />)}
    <rect y="101" width="248" height="1" fill="#565676" />
    <rect x="123" y="37" width="2" height="64" fill="#fff" />
    {PriceTip({ x: 124, y: 0, price: `${num(PRICE)} ${unit}` })}
    {[56.95, 58.45, PRICE, 61.51, 63.06].map((p, i) => <text key={p} x={[18, 65, 124, 185, 230][i]} y="122" textAnchor="middle" fontSize="12" fill="#6c6c89">{num(p)}</text>)}
  </svg>
);

const HEIGHT = {
  Spot: () => 55,
  Curve: (d) => 12 + 60 * (1 - d),
  "Bid Ask": (d) => 12 + 60 * d,
};

// The bins of a new position. Bins below the price hold the quote token and bins above it hold the base token.
export const PositionBins = ({ from, to, shape = "Spot", handle = true }) => {
  const count = to - from + 1;
  const pitch = 371 / count;
  const width = pitch * 0.75;
  const active = (0.5 - from) * pitch;
  return (
    <svg width="371" height="142" viewBox="0 0 371 142" fontFamily="Inter, sans-serif">
      {Array.from({ length: count }, (_, i) => {
        const bin = from + i;
        const d = Math.min(1, Math.abs(bin) / Math.max(1, bin < 0 ? -from : to));
        const h = HEIGHT[shape](d) + (shape === "Spot" && bin > 0 ? 7 : 0);
        return <rect key={i} className="replica-move" x={i * pitch + (pitch - width) / 2} y={114 - h} width={width} height={h} rx={Math.min(5, width / 2)} fill={bin <= 0 ? Y : X} />;
      })}
      <rect y="113" width="371" height="4" fill="#565676" />
      {from <= 0 && to >= 0 && (
        <>
          <line x1={active} x2={active} y1="39" y2="107" stroke="#fff" strokeWidth="2" strokeDasharray="6 2" />
          {handle && <g><rect x={active - 15} y="107" width="30" height="12" rx="3" fill="#fff" /><path d={`M${active - 3} 110v6M${active} 110v6M${active + 3} 110v6`} stroke="#181825" strokeWidth="1.2" /></g>}
          {PriceTip({ x: Math.max(47, Math.min(324, active)), price: `${num(PRICE)} USDC/SOL` })}
        </>
      )}
      {[0, 1, 2, 3, 4].map((i) => <text key={i} x={[20, 96, 185, 276, 351][i]} y="135" textAnchor="middle" fontSize="12" fill="#6c6c89">{num(priceAt(from + ((to - from) * i) / 4))}</text>)}
    </svg>
  );
};

export const EmptyBins = () => (
  <div className={tw("relative")} style={{ height: 142 }}>
    <div className={tw("absolute inset-0 z-10 flex flex-col items-center justify-center space-y-1 text-center")}>
      <span className={tw("text-base font-medium text-v2-text-primary")}>No Liquidity Selected</span>
      <span className={tw("text-xsm text-v2-text-secondary")}>Enter an amount and select a price range</span>
    </div>
    <svg width="371" height="142" className={tw("blur-sm")}>{Array.from({ length: 34 }, (_, i) => <rect key={i} x={i * 11} y="22" width="8" height="90" fill="#13132a" />)}</svg>
  </div>
);

// The range slider over the pool's own liquidity. It covers 69 bins, from -34 to 34.
export const RangeSlider = ({ from, to }) => {
  const at = (bin) => ((bin + 34) / 68) * 351 + 10;
  return (
    <div className={tw("relative")} style={{ height: 80 }}>
      <svg width="371" height="80" viewBox="0 0 371 80" fontFamily="Inter, sans-serif">
        {Array.from({ length: 69 }, (_, i) => {
          const bin = i - 34;
          const h = i < 1 ? 5 : i < 42 ? 16 + i * 0.09 : 34;
          return <rect key={i} className="replica-move" x={1.3 + i * 5.38} y={49 - h} width="4" height={h} fill={bin === 0 ? "#f54b00" : bin >= from && bin <= to ? "#6b382b" : "#2a2a3c"} />;
        })}
        {[-34, -17, 0, 17, 34].map((bin, i) => <text key={bin} x={[18, 94, 185, 277, 352][i]} y="71" textAnchor="middle" fontSize="12" fill="#6c6c89">{num(priceAt(bin))}</text>)}
      </svg>
      <div className={tw("absolute inset-x-0 h-1 rounded-full bg-[#30314F]")} style={{ top: 49 }}>
        <div className={`${tw("absolute h-full rounded-full bg-v2-accent-500")} replica-move`} style={{ left: at(from), right: 371 - at(to) }} />
      </div>
      {[["min-handle", from], ["max-handle", to]].map(([id, bin]) => (
        <span key={id} data-r={id} className={`${tw("absolute block h-5 w-5 rounded-full border-[2px] border-v2-base-1 bg-v2-accent-500")} replica-move`} style={{ top: 41, left: at(bin) - 10 }} />
      ))}
    </div>
  );
};

// The small chart in a position row.
export const RangeIndicator = ({ from, to, shape = "Spot" }) => {
  // Where the current price sits. It stops at the edge when the position is out of range.
  const split = Math.min(128, Math.max(0, (128 * -from) / (to - from)));
  return (
    <svg width="128" height="20" viewBox="0 0 128 20">
      <rect y={shape === "Spot" ? 12 : 10} width={split} height="8" fill={Y} />
      <rect x={split} y={shape === "Spot" ? 11 : 10} width={128 - split} height="9" fill={X} />
      <rect x={Math.min(126, Math.max(0, split - 1))} y="5" width="2" height="13" rx="1" fill="#24c98d" />
    </svg>
  );
};
