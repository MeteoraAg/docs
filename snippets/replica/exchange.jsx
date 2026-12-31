// The Exchange page.
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { App, Button, Token, num, tw, usd } from "/snippets/replica/ui.jsx";

const SOL = 59.93;
const NOVA = 0.1617;
// NOVA's price moves in the limit order scene. Percentages are against yesterday's close.
const DAY_OPEN = NOVA / (1 - 0.0569);
const moved = (s) => s.market !== NOVA;
const dayChange = (s) => (s.token === "NOVA" && moved(s) ? (s.market / DAY_OPEN - 1) * 100 : -5.69);
const AXIS_FONT = '-apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif';

// Icons the shared set does not have.
const Line = ({ w = 14, className = "", children }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={tw(`shrink-0 ${className}`)}>{children}</svg>
);
const SortIcon = () => <Line><path d="m21 16-4 4-4-4M17 20V4M3 8l4-4 4 4M7 4v16" /></Line>;
const FilterIcon = () => <Line><path d="M3 6h18M7 12h10M10 18h4" /></Line>;
const TagsIcon = () => <Line w={16}><path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z" /><circle cx="6.5" cy="9.5" r=".5" fill="currentColor" /></Line>;
const ArrowRight = () => <Line w={12} className="text-v2-text-tertiary"><path d="M5 12h14M12 5l7 7-7 7" /></Line>;
const Spin = () => <span className="animate-spin"><Line w={16}><path d="M21 12a9 9 0 1 1-6.219-8.56" /></Line></span>;
const DropletOff = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M5.57 11.25a7.5 7.5 0 0 0 6.434 9.76c1.2 0 2.376-.31 3.418-.893l1.551 1.396a9.04 9.04 0 0 1-4.969 1.497c-6 0-10.35-5.41-8.826-10.759.167-.839.453-1.645.844-2.396zM1.257 3.33a1 1 0 0 1 1.412-.074l20 18a1 1 0 0 1-1.338 1.487L1.331 4.743a1 1 0 0 1-.074-1.413M12 1.69c.265 0 .52.105.708.293l5.66 5.66a9 9 0 0 1 2.224 9.054l-1.688-1.519a7 7 0 0 0-1.952-6.12L12 4.105 9.443 6.664 7.955 5.325l3.336-3.341a1 1 0 0 1 .707-.294" /></svg>
);
const CopyIcon = () => <Line><rect x="3" y="8" width="13" height="13" rx="3" /><path d="M8 3h9a4 4 0 0 1 4 4v9" /></Line>;
const GlobeIcon = () => <Line><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" /></Line>;
const CoinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="#24C98D"><path d="M11.5 5.59812V5.25C11.5 3.6825 9.13562 2.5 6 2.5C2.86438 2.5 0.5 3.6825 0.5 5.25V7.75C0.5 9.05562 2.14062 10.0931 4.5 10.4038V10.75C4.5 12.3175 6.86438 13.5 10 13.5C13.1356 13.5 15.5 12.3175 15.5 10.75V8.25C15.5 6.95625 13.9113 5.9175 11.5 5.59812ZM3.5 9.17937C2.27562 8.8375 1.5 8.27437 1.5 7.75V6.87063C2.01 7.23187 2.69313 7.52313 3.5 7.71875V9.17937ZM8.5 7.71875C9.30688 7.52313 9.99 7.23187 10.5 6.87063V7.75C10.5 8.27437 9.72437 8.8375 8.5 9.17937V7.71875ZM7.5 12.1794C6.27563 11.8375 5.5 11.2744 5.5 10.75V10.4894C5.66437 10.4956 5.83063 10.5 6 10.5C6.2425 10.5 6.47937 10.4919 6.71187 10.4781C6.97016 10.5706 7.23325 10.649 7.5 10.7131V12.1794ZM7.5 9.39062C7.00338 9.46399 6.50201 9.50055 6 9.5C5.49799 9.50055 4.99662 9.46399 4.5 9.39062V7.90375C4.99736 7.96856 5.49843 8.00071 6 8C6.50157 8.00071 7.00264 7.96856 7.5 7.90375V9.39062ZM11.5 12.3906C10.5053 12.5365 9.49468 12.5365 8.5 12.3906V10.9C8.9972 10.9668 9.49833 11.0002 10 11C10.5016 11.0007 11.0026 10.9686 11.5 10.9038V12.3906ZM14.5 10.75C14.5 11.2744 13.7244 11.8375 12.5 12.1794V10.7188C13.3069 10.5231 13.99 10.2319 14.5 9.87062V10.75Z" /></svg>
);
const XLogo = () => <svg width="14" height="14" viewBox="0 0 16 14" fill="currentColor"><path d="M12.817 0h2.377L9.976 5.94 16.072 14h-4.784L7.543 9.103 3.255 14H.878l5.528-6.354L.568 0h4.903l3.384 4.474zm-.832 12.605h1.318L4.779 1.343H3.363z" /></svg>;
const QuickCreateIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M12.422 11.62h2.108l-2.795 3.379h-1.015l.914-2.413H9.703l1.271-3.379h2.54zM7.292 1a5.79 5.79 0 0 1 5.668 7H9.935l-1.697 4.51A5.79 5.79 0 1 1 7.292 1m-.579 5.213H4.396v1.159h2.317v2.316h1.159V7.372h2.316V6.213H7.872V3.896H6.713z" /></svg>
);

const Verified = ({ size = 12 }) => <img src="/assets/replica/verified.svg" alt="" className={tw("shrink-0")} style={{ width: size, height: size }} />;
const HUES = { ORBT: ["#06aed4", "#1a3fa8"], LUMA: ["#f5bd00", "#c2410c"], KITE: ["#24c98d", "#0f5f55"], PIXL: ["#e879f9", "#6e45ff"], TIDE: ["#9595b2", "#2a2a3c"], ECHO: ["#ef4a66", "#7a1f3d"] };
const Logo = ({ t, size = 24, badge }) => (
  <span className={tw("relative inline-flex shrink-0")}>
    {HUES[t] ? <span className={tw("inline-flex items-center justify-center rounded-full font-semibold text-v2-text-primary")} style={{ width: size, height: size, fontSize: size * 0.5, background: `linear-gradient(135deg, ${HUES[t][0]}, ${HUES[t][1]})` }}>{t[0]}</span> : <Token t={t} size={size} />}
    {badge && <img src="/assets/replica/met.svg" alt="" className={tw("absolute h-3.5 w-3.5 rounded-full bg-v2-base-0 object-cover ring-2 ring-v2-base-0 bottom-0 right-0")} />}
  </span>
);

// symbol, age, price, market cap, change
const LISTS = {
  Trending: [["ORBT", "2y", "$0.214", "$214.20M", 4.12], ["LUMA", "1y", "$0.0142", "$14.18M", -0.47], ["NOVA", "1y", "$0.1617", "$92.80M", -5.69], ["KITE", "3h", "$0.00024", "$233.48K", -25.49], ["MET", "1y", "$0.162", "$161.37M", 2.06], ["PIXL", "24m", "$0.000063", "$62.29K", 75.1], ["TIDE", "1y", "$0.034", "$34.02M", 0.19], ["ECHO", "2h", "$0.000061", "$57.85K", -13.13]],
  "Most Held": [["SOL", "6y", "$59.93", "$35.74B", -3.78], ["USDC", "5y", "$1.00", "$9.21B", 0.01], ["MET", "1y", "$0.162", "$161.37M", 2.06], ["ORBT", "2y", "$0.214", "$214.20M", 4.12], ["NOVA", "1y", "$0.1617", "$92.80M", -5.69], ["LUMA", "1y", "$0.0142", "$14.18M", -0.47], ["TIDE", "1y", "$0.034", "$34.02M", 0.19], ["KITE", "3h", "$0.00024", "$233.48K", -25.49]],
};

const Chip = ({ children, className = "bg-v2-base-2 text-v2-text-secondary" }) => <span className={tw(`min-w-6 flex-shrink-0 rounded-full px-1 text-center text-[10px] font-medium leading-4 ${className}`)}>{children}</span>;
const signed = (n) => `${n > 0 ? "+" : ""}${num(n)}%`;
const tone = (n) => (n < 0 ? "text-v2-danger-primary" : "text-v2-success-primary");

const Discovery = ({ s }) => (
  <div data-r="discovery" className={tw("flex min-h-0 flex-col overflow-hidden rounded-lg bg-v2-base-0")} style={{ height: 492 }}>
    <div className={tw("flex shrink-0 flex-col border-b border-v2-border-tertiary px-3 gap-2.5 py-2.5")}>
      <div className={tw("flex items-center justify-between")}>
        <span className={tw("truncate text-sm font-semibold leading-5 text-v2-text-primary")}>Token Discovery</span>
        <div className={tw("flex items-center gap-1.5")}>
          <span className={tw("flex h-6 shrink-0 items-center gap-1 rounded-md border border-transparent bg-v2-gray-200 pl-2 pr-1.5 text-xs font-medium leading-4 text-v2-text-secondary")}><span className={tw("text-xxs font-medium leading-4 text-v2-text-tertiary")}>Vol</span>1h<Icon n="caret" w={12} /></span>
          {[<SortIcon />, <FilterIcon />].map((icon, i) => <span key={i} className={tw("flex size-6 items-center justify-center rounded-md bg-v2-gray-200 text-v2-text-secondary")}>{icon}</span>)}
        </div>
      </div>
      <div className={tw("flex items-center gap-1 rounded-md border border-transparent bg-v2-base--1 py-1.5 pl-2.5 pr-1.5")}>
        <span className={tw("text-v2-text-disabled")}><Icon n="search" w={14} /></span>
        <span className={tw("text-[13px] leading-4 text-v2-text-disabled")}>Search Token</span>
      </div>
      <div className={tw("relative -mx-3 overflow-hidden")}>
        <div className={tw("flex w-max min-w-full items-center gap-1 px-3")}>
          {["star", "Trending", "Stocks", "Most Held", "Graduated", "Bonding"].map((c) => (
            <span key={c} data-r={`cat-${c}`} className={tw(`whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-medium leading-4 ${c === s.cat ? "border-v2-accent-500 bg-v2-accent-tint-100 text-v2-text-primary" : "border-transparent bg-v2-base-1 text-v2-text-secondary"}`)}>{c === "star" ? <Icon n="star" w={16} /> : c}</span>
          ))}
        </div>
        <span className={tw("absolute inset-y-0 right-0 flex w-10 items-center justify-end bg-gradient-to-l from-v2-base-0 from-45% to-transparent pr-1 text-v2-text-tertiary")}><Icon n="chevronRight" w={8} h={12} /></span>
      </div>
    </div>
    <div className={tw("min-h-0 flex-1 overflow-hidden")}>
      {LISTS[s.cat].map(([t, age, price, cap, change]) => (
        <div key={s.cat + t} data-r={`row-${t}`} className={`${tw(`flex h-12 w-full items-center gap-2 px-2.5 py-1 ${t === s.token ? "bg-v2-base-1" : ""}`)} replica-in`}>
          <div className={tw("flex min-w-0 flex-1 items-center gap-2")}>
            <Logo t={t} size={24} />
            <div className={tw("grid h-8 min-w-0 flex-1 grid-rows-2 content-center")}>
              <div className={tw("flex h-4 items-center gap-1 leading-4")}>
                <span className={tw("truncate text-xs font-semibold leading-4 text-v2-text-primary")}>{t}</span>
                {["SOL", "USDC", "MET", "ORBT", "NOVA", "LUMA"].includes(t) && <Verified />}
                <Chip className={/[hm]$/.test(age) ? "bg-v2-warning-opacity2 text-v2-warning-primary" : undefined}>{age}</Chip>
              </div>
              <span className={tw("flex h-4 items-center text-xxs font-medium leading-4 text-v2-text-secondary")}>{t === "NOVA" && moved(s) ? `$${s.market.toFixed(4)}` : price}</span>
            </div>
          </div>
          <div className={tw("ml-2 grid h-8 min-w-[72px] flex-shrink-0 grid-rows-2 content-center justify-items-end")}>
            <span className={tw("flex h-4 items-center text-xs font-medium leading-4 text-v2-text-primary")}>{cap}</span>
            <span className={tw(`text-xxs leading-4 ${tone(change)}`)}>{signed(t === "NOVA" && moved(s) ? (s.market / DAY_OPEN - 1) * 100 : change)}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// What each action moves.
const BOUGHT = 185.31;
const SOLD = 92.655;
const SOL_BACK = 0.249675;
const ORDER_NOVA = SOL / 0.154;
const balances = (s) => ({
  sol: 24.16 - (s.bought ? 0.5 : 0) - (s.placed ? 1 : 0) + (s.sold ? SOL_BACK : 0),
  usdc: 1240,
  nova: (s.bought ? BOUGHT : 0) - (s.sold ? SOLD : 0) + (s.withdrawn ? ORDER_NOVA * 1.001 : 0),
});
const exact = (n) => n.toLocaleString("en-US", { maximumFractionDigits: n > 200 ? 2 : 5 });

const Holdings = ({ s }) => {
  const b = balances(s);
  const rows = [["SOL", num(b.sol), b.sol * SOL], ["USDC", "1,240", b.usdc], ...(b.nova ? [["NOVA", exact(b.nova), b.nova * s.market, s.withdrawn ? "-0.42%" : "-0.13%"]] : [])];
  return (
    <div data-r="holdings" className={tw("flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
      <div className={tw("flex shrink-0 items-center gap-4 border-b border-v2-border-tertiary px-3.5")}>
        {["Holdings", "Liquidity"].map((t, i) => <span key={t} className={tw(`-mb-px whitespace-nowrap border-b-2 py-2 text-sm font-medium ${i ? "border-transparent text-v2-text-tertiary" : "border-v2-accent-500 text-v2-text-primary"}`)}>{t}</span>)}
        <span className={tw("ml-auto rotate-180 text-v2-text-tertiary")}><Icon n="collapse" w={16} /></span>
      </div>
      {rows.map(([t, amount, worth, pnl]) => (
        <div key={t} data-r={`holding-${t}`} className={`${tw("flex w-full items-center justify-between gap-2 px-2.5 py-1.5")} replica-in`}>
          <div className={tw("flex min-w-0 flex-1 items-center gap-2")}>
            <Logo t={t} />
            <div className={tw("flex min-w-0 flex-col")}>
              <span className={tw("flex items-center gap-1 text-xs font-medium text-v2-text-primary")}>{t}<Verified /></span>
              <span className={tw("flex items-center gap-1 text-xxs leading-4 text-v2-text-tertiary")}><span className={tw("text-v2-text-disabled")}><Icon n="wallet" w={10} /></span>{amount}</span>
            </div>
          </div>
          <div className={tw("flex flex-col items-end whitespace-nowrap text-right text-xs")}>
            <span className={tw("font-medium text-v2-text-primary")}>{usd(worth)}</span>
            <span className={tw(`text-xxs leading-4 ${pnl ? "text-v2-danger-primary" : "text-v2-text-tertiary"}`)}>{pnl || "-"}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const INFO = {
  NOVA: { name: "Nova", mint: "NoVa...7kQp", cap: "$92.8M", price: "$0.1617" },
  MET: { name: "Meteora", mint: "METv...mWQL", cap: "$161.37M", price: "$0.162" },
};

const Header = ({ s }) => {
  const live = s.token === "NOVA" && moved(s);
  const i = live ? { ...INFO.NOVA, cap: `$${num((92.8 * s.market) / NOVA, 1)}M`, price: `$${s.market.toFixed(4)}` } : INFO[s.token];
  return (
    <div data-r="header" className={tw("relative mb-1 flex h-14 shrink-0 items-center gap-3 overflow-hidden rounded-lg bg-v2-base-0 py-2 pl-3 pr-[55px]")}>
      <Logo t={s.token} size={36} badge />
      <div className={tw("flex min-w-0 flex-col")}>
        <div className={tw("-ml-0.5 flex -translate-y-0.5 items-center gap-1")}>
          <span className={tw("flex size-5 items-center justify-center text-v2-text-tertiary")}><Icon n="star" w={16} /></span>
          <span className={tw("text-sm font-semibold leading-5 text-v2-text-primary")}>{s.token}</span>
          <span className={tw("text-xs leading-5 text-v2-text-tertiary")}>{i.name}</span>
          <Verified size={14} />
          <span className={tw("flex items-center gap-0.5 text-xs font-medium leading-5 text-v2-warning-primary")}><Icon n="organic" w={14} />79</span>
        </div>
        <div className={tw("flex items-center gap-1 text-xs leading-5 text-v2-text-tertiary")}>
          <Chip>1y</Chip>
          <span className={tw("leading-4")}>{i.mint}</span>
          <span className={tw("text-v2-text-secondary")}><CopyIcon /></span>
          <img src="/assets/replica/icon-solscan.svg" alt="" className={tw("size-4 opacity-40")} />
          <span className={tw("ml-0.5 flex items-center gap-1.5")}><GlobeIcon /><XLogo /><Icon n="search" w={12} /></span>
        </div>
      </div>
      <div className={tw("flex min-w-0 flex-1 items-center justify-end gap-5")}>
        {[["Market Cap", i.cap, `(${signed(dayChange(s))})`], ["Price", i.price], ["24h Vol", "$761.47K"], ["Liquidity", "$1.66M"], ["Total Fees Paid", "2.80K SOL"]].map(([label, value, change]) => (
          <div key={label} className={tw("flex shrink-0 flex-col")}>
            <span className={tw(`text-xs leading-5 text-v2-text-tertiary ${label === "Total Fees Paid" ? "underline decoration-dashed underline-offset-2" : ""}`)}>{label}</span>
            <div className={tw("flex -translate-y-px items-center gap-0.5 text-[13px] font-medium leading-5 text-v2-text-primary")}>{value}{change && <span className={tw("ml-0.5 text-xs font-medium leading-5 text-v2-danger-primary")}>{change}</span>}</div>
          </div>
        ))}
      </div>
      <span className={tw("absolute right-3 top-0 flex h-14 items-center gap-2 text-v2-text-tertiary")}><span className={tw("h-7 w-px bg-v2-border-tertiary")} /><Icon n="collapse" w={24} /></span>
    </div>
  );
};

// The token chart: a fixed walk through these points.
// SCALE is pixels per dollar. The limit order scene zooms the axis out to fit lines below the market.
const SCALE = 17750;
const yOf = (p, k = SCALE) => 32 + (0.174 - p) * k;
const PATH = [[0, 0.1555], [4, 0.152], [8, 0.1548], [14, 0.153], [18, 0.1546], [21, 0.163], [25, 0.167], [29, 0.17], [33, 0.165], [38, 0.1646], [43, 0.168], [47, 0.1726], [49, 0.166], [53, 0.162], [57, 0.1615], [61, 0.165], [64, 0.162], [69, 0.1598], [72, 0.1617]];
const CANDLES = (() => {
  let seed = 11;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const at = (i) => {
    const k = PATH.findIndex(([x]) => x >= i);
    if (k <= 0) return PATH[0][1];
    const [[x0, y0], [x1, y1]] = [PATH[k - 1], PATH[k]];
    return y0 + ((y1 - y0) * (i - x0)) / (x1 - x0);
  };
  let open = 0.1558;
  return Array.from({ length: 73 }, (_, i) => {
    const close = i === 72 ? 0.1617 : at(i) + (next() - 0.5) * 0.0012;
    const c = { open, close, high: Math.max(open, close) + next() * 0.0009, low: Math.min(open, close) - next() * 0.0009, volume: i > 17 && i < 27 ? 60 + next() * 60 : 10 + next() * 30 };
    open = close;
    return c;
  });
})();

const LINE_COLOR = "rgb(245, 75, 0)";

const LimitLine = ({ id, price, k }) => (
  <div className="replica-in">
    <div className={`${tw("absolute left-0 h-px")} replica-move`} style={{ top: 35 + yOf(price, k), right: 74, backgroundColor: LINE_COLOR }} />
    <div data-r={id} className={`${tw("absolute flex -translate-y-1/2 items-center rounded-[2px] px-[2px] text-v2-text-primary")} replica-move`} style={{ top: 35 + yOf(price, k), right: 76, backgroundColor: LINE_COLOR, fontSize: 12, lineHeight: "17px", fontFamily: AXIS_FONT }}>
      <span className={tw("shrink-0 text-center")} style={{ width: 74 }}>Limit Price</span>
      <span className={tw("ml-[2px] border-l border-[#202031] pl-[8px] pr-[3px] tabular-nums")}>{Number(price.toFixed(5))}</span>
    </div>
  </div>
);

const Chart = ({ lines, market, k }) => {
  const y = (p) => yOf(p, k);
  // The last few candles walk to the current price.
  const shift = market - NOVA;
  const candles = shift
    ? CANDLES.map((c, i) => {
        const at = (n) => (n > 66 ? (shift * (n - 66)) / 6 : 0);
        const [open, close] = [c.open + at(i - 1), c.close + at(i)];
        return i > 66 ? { ...c, open, close, high: Math.max(open, close) + 0.0003, low: Math.min(open, close) - 0.0003 } : c;
      })
    : CANDLES;
  const last = candles[72];
  const shown = (p) => y(p) > 8 && y(p) < 450;
  return (
    <div data-r="chart" className={tw("relative min-w-0 flex-1 overflow-hidden rounded-lg bg-v2-base--1")}>
      <div className={tw("flex h-[35px] items-center gap-[11px] border-b border-v2-border-tertiary bg-v2-base-0 pl-4 pr-2 text-xsm font-medium leading-5 text-v2-text-secondary")}>
        <span className={tw("flex items-center gap-0.5")}>1h<Icon n="caret" w={14} /></span>
        <span className={tw("px-1")}><Icon n="fx" w={20} /></span>
        <span className={tw("px-1")}><Icon n="candles" w={20} /></span>
        <span className={tw("flex items-center gap-0.5 px-1")}><Icon n="flip" w={13} /><span className={tw("w-[38px]")}>Price</span></span>
        <span className={tw("flex items-center gap-1 px-1.5")}><Icon n="usd" w={13} /><span className={tw("w-[28px]")}>USD</span></span>
        <span className={tw("px-1")}><TagsIcon /></span>
        <span className={tw("px-1.5")}><Icon n="gear" w={16} /></span>
        <span className={tw("px-1.5")}><Icon n="fullscreen" w={16} /></span>
      </div>
      <svg width="577" height="505" viewBox="0 0 577 505">
        <g stroke="#202031" strokeDasharray="4 4" opacity="0.7">
          {[0.144, 0.148, 0.152, 0.156, 0.16, 0.164, 0.168, 0.172].filter(shown).map((p) => <line key={p} x1="0" x2="503" y1={y(p)} y2={y(p)} />)}
          {[0, 1, 2, 3].map((i) => <line key={i} x1={32 + i * 144} x2={32 + i * 144} y1="0" y2="477" />)}
        </g>
        {candles.map((c, i) => {
          const x = 9 + i * 6;
          const up = c.close >= c.open;
          return (
            <g key={i} fill={up ? "#24c98d" : "#ef4a66"}>
              <rect x={x} y={476 - c.volume} width="4.6" height={c.volume} fill={up ? "#1a5f58" : "#85323e"} />
              <rect x={x + 1.8} y={y(c.high)} width="1" height={y(c.low) - y(c.high)} />
              <rect x={x} y={y(Math.max(c.open, c.close))} width="4.6" height={Math.max(1, Math.abs(y(c.open) - y(c.close)))} />
            </g>
          );
        })}
        <path d="M503.5 0V505M0 477.5H577" stroke="#202031" fill="none" />
        <g fontFamily={AXIS_FONT} fontSize="12" fill="#6c6c89">
          {Array.from({ length: 16 }, (_, i) => (144 + i * 2) / 1000).filter(shown).map((p) => <text key={p} x="509" y={y(p) + 4}>{Number(p.toFixed(3))}</text>)}
          {[24, 25, 26, 27].map((d, i) => <text key={d} x={32 + i * 144} y="494" textAnchor="middle" fontWeight="600">{d}</text>)}
        </g>
        {[[0.17322, "High", "#434360"], [0.151203, "Low", "#434360"], [market, "", shift ? "#ef4a66" : "#24c98d"]].map(([p, label, color]) => (
          <g key={color + label} fontFamily={AXIS_FONT} fontSize="12" fill="#f9f9fb">
            <line x1="0" x2="503" y1={y(p)} y2={y(p)} stroke={color} strokeDasharray="1 2" />
            {label && <><rect x="468" y={y(p) - 8.5} width="34" height="17" rx="2" fill={color} /><text x="485" y={y(p) + 4} textAnchor="middle">{label}</text></>}
            <rect x="504" y={y(p) - 8.5} width="64" height="17" rx="2" fill={color} />
            <text x="510" y={y(p) + 4}>{label ? p : p.toFixed(6)}</text>
          </g>
        ))}
        <g fontFamily={AXIS_FONT} fontSize="13" fill={shift ? "#ef4a66" : "#24c98d"}>
          {shift ? (
            <text x="17" y="18"><tspan fill="#9595b2">O</tspan>{last.open.toFixed(6)} <tspan fill="#9595b2">H</tspan>{last.high.toFixed(6)} <tspan fill="#9595b2">L</tspan>{last.low.toFixed(6)} <tspan fill="#9595b2">C</tspan>{last.close.toFixed(6)} {(last.close - last.open).toFixed(6)} ({num((last.close / last.open - 1) * 100)}%)</text>
          ) : (
            <text x="17" y="18"><tspan fill="#9595b2">O</tspan>0.161362 <tspan fill="#9595b2">H</tspan>0.162155 <tspan fill="#9595b2">L</tspan>0.161362 <tspan fill="#9595b2">C</tspan>0.161700 +0.000338 (+0.21%)</text>
          )}
          <text x="17" y="45"><tspan fill="#9595b2">Volume</tspan> &nbsp;8.94 K</text>
        </g>
      </svg>
      {lines.map((p, i) => p > 0 && yOf(p, k) < 470 && yOf(p, k) > 0 && <LimitLine key={i} id={i ? "limit-line-max" : "limit-line"} price={p} k={k} />)}
    </div>
  );
};

// price, size, total, depth
const ASKS = [["0.1636", "20.13K", "3.29K", 65], ["0.1634", "18.4K", "3.01K", 59], ["0.1632", "20.44K", "3.34K", 66], ["0.1630", "8.6K", "1.4K", 28], ["0.1628", "13.51K", "2.2K", 44], ["0.1626", "6.32K", "1.03K", 20], ["0.1624", "31.12K", "5.05K", 100], ["0.1622", "14.22K", "2.31K", 46], ["0.1620", "8.47K", "1.37K", 27]];
const BIDS = [["0.1616", "5.36K", "866.87", 17], ["0.1614", "12.18K", "1.97K", 39], ["0.1612", "6.01K", "968.45", 19], ["0.1610", "14.85K", "2.39K", 47], ["0.1608", "7.16K", "1.15K", 23], ["0.1606", "20.92K", "3.36K", 66], ["0.1604", "13.62K", "2.18K", 43], ["0.1602", "10.14K", "1.63K", 32], ["0.1600", "26.18K", "4.19K", 83]];

const BOOK = {
  ask: { row: "bg-v2-danger-opacity1", bar: "bg-v2-danger-opacity2", price: "text-v2-danger-primary" },
  bid: { row: "bg-v2-success-opacity1", bar: "bg-v2-success-opacity2", price: "text-v2-success-primary" },
};

const Levels = ({ rows, side, shift }) => (
  <div className={tw("flex min-h-0 flex-1 flex-col gap-px")}>
    {rows.map(([price, size, total, depth]) => (
      <div key={price} className={tw(`relative grid min-h-6 grow basis-6 grid-cols-3 items-center gap-0.5 text-xs leading-4 ${BOOK[side].row}`)}>
        <span className={tw(`absolute inset-y-0 left-0 ${BOOK[side].bar}`)} style={{ width: `${depth}%` }} />
        <span className={tw(`relative pl-3 pr-1.5 font-medium tabular-nums ${BOOK[side].price}`)}>{shift ? (Number(price) + shift).toFixed(4) : price}</span>
        <span className={tw("relative px-1.5 text-center tabular-nums text-v2-text-primary")}>{size}</span>
        <span className={tw("relative pl-1.5 pr-3 text-right tabular-nums text-v2-text-primary")}>{total}</span>
      </div>
    ))}
  </div>
);

const ViewIcon = ({ top, bottom, on }) => (
  <span className={tw(`relative block size-4 ${on ? "" : "opacity-30"}`)}>
    <span className={tw(`absolute left-[3px] top-[3px] h-[5px] w-[11px] rounded-[1px] ${top}`)} />
    <span className={tw(`absolute left-[3px] top-[9px] h-[5px] w-[11px] rounded-[1px] ${bottom}`)} />
  </span>
);

const OrderBook = ({ market }) => (
  <div data-r="book" className={tw("flex shrink-0 flex-col overflow-hidden rounded-lg bg-v2-base-0 ml-1")} style={{ width: 259 }}>
    <div className={tw("flex h-[35px] shrink-0 items-center justify-between border-b border-v2-border-tertiary px-3")}>
      <div className={tw("flex items-center gap-0.5")}><ViewIcon top="bg-v2-danger-primary" bottom="bg-v2-success-primary" on /><ViewIcon top="bg-v2-danger-primary" bottom="bg-v2-danger-primary" /><ViewIcon top="bg-v2-success-primary" bottom="bg-v2-success-primary" /></div>
      <span className={tw("flex items-center gap-1 text-xs leading-4 text-v2-text-tertiary")}>USDC<Icon n="swap" w={14} /></span>
    </div>
    <div className={tw("grid h-6 shrink-0 grid-cols-3 items-center gap-0.5 px-1.5 text-xs leading-4 text-v2-text-secondary")}><span className={tw("px-1.5")}>Price</span><span className={tw("px-1.5 text-center")}>Size</span><span className={tw("px-1.5 text-right")}>Total</span></div>
    <div className={tw("flex min-h-0 flex-1 flex-col gap-0.5")}>
      <Levels rows={ASKS} side="ask" shift={market - NOVA} />
      <div className={tw("flex h-8 shrink-0 items-center justify-between")}>
        <span className={tw("pl-3 text-sm font-semibold leading-5 tabular-nums text-v2-text-primary")}>{market.toFixed(4)}</span>
        <span className={tw("flex items-center gap-0.5 px-1.5 text-xs font-medium text-v2-text-primary")}>0.0002<span className={tw("text-v2-text-secondary")}><Icon n="chevronDown" w={14} /></span></span>
      </div>
      <Levels rows={BIDS} side="bid" shift={market - NOVA} />
    </div>
  </div>
);

const Caret = () => <span className={tw("text-v2-text-tertiary")}><Icon n="chevronDown" w={14} /></span>;
const Field = ({ children }) => <div className={tw("flex flex-col overflow-hidden rounded-lg border bg-v2-base-1 border-v2-border-secondary")}>{children}</div>;
const Preset = ({ id, children }) => <span data-r={id} className={tw("inline-flex h-5 items-center justify-center rounded-md px-1.5 text-xs font-medium leading-4 tabular-nums text-v2-text-secondary")}>{children}</span>;
const TokenName = ({ t, caret }) => <div className={tw("flex shrink-0 items-center gap-2")}><Logo t={t} /><span className={tw("text-[15px] font-semibold leading-5 text-v2-text-primary")}>{t}</span>{caret && <Caret />}</div>;
const Sub = ({ children }) => <span className={tw("flex items-center gap-1 text-[11px] font-medium leading-none text-v2-text-tertiary")}>{children}</span>;
const Value = ({ children, dim }) => <span className={tw(`h-5 text-[15px] font-semibold leading-5 ${dim ? "text-v2-text-tertiary" : "text-v2-text-primary"}`)}>{children}</span>;
const Label = ({ children }) => <span className={tw("text-xsm font-medium leading-4 text-v2-text-primary")}>{children}</span>;

const Amounts = ({ s, receive, detail, action }) => {
  const sell = s.side === "Sell";
  const amount = parseFloat(s.amount) || 0;
  const [pay, get] = sell ? [s.token, "SOL"] : ["SOL", s.token];
  return (
    <div className={tw("flex flex-col gap-4")}>
      <div data-r="pay" className={tw("flex flex-col gap-1.5")}>
        <Label>{sell ? "You sell" : "Buy with"}</Label>
        <Field>
          <div className={tw("flex items-center gap-2 px-3 py-1.5")}>
            <TokenName t={pay} caret={!sell} />
            <div className={tw("flex min-w-0 flex-1 flex-col items-end gap-0.5")}><Value dim={!amount}>{s.amount || "0.00"}</Value><Sub>{usd(amount * (sell ? s.market : SOL))}</Sub></div>
          </div>
          <div className={tw("h-px bg-v2-border-secondary")} />
          <div className={tw("flex w-full items-center justify-between gap-3 px-3 py-1")}>
            <span className={tw("flex items-center gap-1.5 text-xs font-medium text-v2-text-secondary")}><Icon n="wallet" w={12} />{sell ? exact(balances(s).nova) : num(balances(s).sol)}</span>
            <div className={tw("flex shrink-0 items-center gap-1")}>
              {(sell ? ["25%", "50%"] : ["0.1", "0.5", "1"]).map((p) => <Preset key={p} id={`preset-${p}`}>{p}</Preset>)}
              <span className={tw(`flex size-5 items-center justify-center ${sell ? "ml-1 text-v2-text-secondary" : "text-v2-text-tertiary"}`)}><Icon n="pencil" w={12} /></span>
            </div>
          </div>
        </Field>
      </div>
      <div data-r="receive" className={tw("flex flex-col gap-1.5")}>
        <div className={tw("flex items-center justify-between gap-2")}><Label>Est. Receive</Label>{action}</div>
        <Field>
          <div className={tw("flex items-center gap-2 px-3 py-1.5")}>
            <TokenName t={get} caret={sell} />
            <div className={tw("flex min-w-0 flex-1 flex-col items-end gap-0.5")}>
              {receive ? <><Value>{receive}</Value>{detail}</> : <span className={tw("flex h-[33px] items-center text-[15px] font-semibold text-v2-text-primary")}>-</span>}
            </div>
          </div>
        </Field>
      </div>
    </div>
  );
};

// The app's sliding two-way toggle.
const Switch = ({ id, options, value, className, indicator = "bg-v2-gray-300", text = "text-v2-text-primary" }) => (
  <div className={tw(`rounded-lg font-medium leading-4 whitespace-nowrap ${className}`)}>
    <div className={tw("relative flex w-full items-center")}>
      <div className={`${tw(`absolute inset-y-0 ${indicator}`)} replica-move`} style={{ width: "calc(50% - 2px)", left: options.indexOf(value) ? "calc(50% + 1px)" : 1, borderRadius: 6 }} />
      {options.map((o) => <span key={o} data-r={`${id}-${o}`} className={tw(`relative z-10 flex h-8 flex-[1_0_0] items-center justify-center ${o === value ? text : "text-v2-text-tertiary"}`)}>{o}</span>)}
    </div>
  </div>
);

const ActionButton = ({ id, off, sell, children }) => (
  <div data-r={id} className={tw(`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-[0.625rem] text-sm font-semibold shadow-xs ${sell ? `bg-v2-danger-primary text-v2-base--1 ${off ? "opacity-50" : ""}` : off ? "bg-v2-success-opacity1 text-v2-success-opacity3" : "bg-v2-success-primary text-v2-base--1"}`)}>{children}</div>
);

const Market = ({ s }) => {
  const sell = s.side === "Sell";
  const ready = parseFloat(s.amount) > 0;
  const side = sell ? "Sell" : "Buy";
  return (
    <div className={tw("flex flex-col gap-3")}>
      <Amounts
        s={s}
        receive={ready && (sell ? String(SOL_BACK) : String(BOUGHT))}
        detail={<Sub>{sell ? "$14.96" : "$29.93"}<span className={tw("text-[10px] font-normal underline decoration-dashed underline-offset-2")}>(-0.13%)</span></Sub>}
        action={<span data-r="via" className={tw(`-my-1 -mr-1 flex items-center gap-1 rounded-md px-1 py-1 text-xs leading-4 ${s.route ? "bg-white/[0.06] text-v2-text-primary" : "text-v2-text-secondary"}`)}><span className={tw(s.route ? "text-v2-text-secondary" : "text-v2-text-tertiary")}>via</span><img src="/assets/replica/jupiter.svg" alt="" className={tw("size-3")} />Jupiter<span className={tw(s.route ? "rotate-180" : "text-v2-text-tertiary")}><Icon n="chevronDown" w={12} /></span></span>}
      />
      <ActionButton id={side.toLowerCase()} sell={sell} off={!ready || s.busy}>{s.busy ? <Spin /> : ready ? side : "Enter an amount"}</ActionButton>
    </div>
  );
};

// Jupiter's route for 0.5 SOL into NOVA.
const RouteToken = ({ t }) => (
  <span className={tw("inline-flex min-w-0 max-w-full items-center gap-1 rounded-full border border-v2-border-secondary bg-v2-base-0 py-0.5 pl-0.5 pr-1.5")}><Logo t={t} size={14} /><span className={tw("text-xs font-medium leading-4 text-v2-text-primary")}>{t}</span></span>
);
const Hop = ({ t, pool }) => (
  <div className={tw("flex max-w-[4.75rem] flex-col items-center gap-0.5")}><RouteToken t={t} /><span className={tw("whitespace-nowrap text-center text-[10px] leading-3 text-v2-text-tertiary")}>{pool}</span></div>
);
const Branch = ({ percent, hops }) => (
  <div className={tw("relative flex min-w-0 items-start gap-1.5")}>
    <span className={tw("absolute -left-3 top-3 h-px w-3 bg-v2-border-primary")} />
    <span className={tw("mt-0.5 shrink-0 rounded-full bg-v2-success-opacity2 px-1.5 py-0.5 text-xxs font-medium leading-4 text-v2-success-primary")}>{percent}</span>
    <div className={tw("flex min-w-0 flex-wrap items-start gap-x-1.5 gap-y-1")}>
      {hops.map(([t, pool], i) => <div key={pool + t} className={tw("flex items-start gap-1.5")}>{i > 0 && <span className={tw("mt-2.5 h-px w-2 shrink-0 bg-v2-border-primary")} />}<Hop t={t} pool={pool} /></div>)}
    </div>
  </div>
);
const Route = () => (
  <div data-r="route" className={`${tw("absolute right-[8px] z-[70] w-[18rem] overflow-hidden rounded-xl border border-v2-border-secondary bg-v2-base-1 p-3 shadow-lg")} replica-in`} style={{ top: 235 }}>
    <div className={tw("flex min-w-0 flex-col gap-3")}>
      <span className={tw("text-sm font-semibold leading-5 text-v2-text-primary")}>Route</span>
      <div className={tw("flex min-w-0 items-center gap-2")}><RouteToken t="SOL" /><span className={tw("h-px min-w-0 flex-1 bg-v2-border-primary")} /><RouteToken t="NOVA" /></div>
      <div className={tw("ml-3 flex flex-col gap-2.5 border-l border-v2-border-primary pl-3")}>
        <Branch percent="82%" hops={[["NOVA", "Meteora DLMM"]]} />
        <Branch percent="18%" hops={[["USDC", "Whirlpool"], ["NOVA", "Meteora DLMM"]]} />
      </div>
      <div className={tw("flex flex-col gap-2")}>
        <div className={tw("flex items-center justify-between gap-3 text-xs leading-4")}><span className={tw("text-v2-text-secondary")}>Rate</span><span className={tw("font-medium text-v2-text-primary")}>1 SOL ≈ 370.62 NOVA</span></div>
        <div className={tw("flex items-center justify-between gap-3 text-xs leading-4")}><span className={tw("text-v2-text-secondary")}>Price impact</span><span className={tw("font-medium text-v2-warning-primary")}>-0.13%</span></div>
      </div>
    </div>
  </div>
);

const Row = ({ label, children }) => (
  <div className={tw("flex min-h-4 items-center justify-between gap-3 text-xs")}><span className={tw("text-v2-text-tertiary")}>{label}</span><span className={tw("flex items-center gap-1 text-right text-v2-text-primary")}>{children}</span></div>
);

// A limit order spreads over one bin, or one for every 0.2% of its range.
const orderOf = (s) => {
  const range = s.priceMode === "Price Range";
  const amount = parseFloat(s.amount) || 0;
  const low = parseFloat(s.price) || 0;
  const high = range ? parseFloat(s.max) || 0 : low;
  const ready = amount > 0 && low > 0 && high >= low && !s.typing;
  const bins = ready ? (range ? Math.min(50, Math.floor(Math.log(high / low) / Math.log(1.002)) + 1) : 1) : 0;
  const received = Array.from({ length: bins }, (_, i) => (amount * SOL) / bins / (low * 1.002 ** i)).reduce((a, b) => a + b, 0);
  return { range, amount, low, high, ready, bins, received };
};

const PriceBox = ({ s, id, label, value }) => {
  const price = parseFloat(value) || 0;
  return (
    <div className={tw("flex flex-col gap-1.5")}>
      <span className={tw("text-xsm text-v2-text-primary")}>{label}</span>
      <div data-r={id} className={tw(`flex items-stretch overflow-hidden rounded-lg border bg-v2-base-1 ${s.typing ? "border-v2-primary-500" : "border-v2-border-secondary"}`)}>
        <div className={tw(`flex min-w-0 flex-1 items-center gap-1 p-2 text-xsm font-medium ${price ? "border-r border-v2-border-secondary" : ""}`)}><span className={tw("text-v2-text-tertiary")}>$</span><span className={tw(`h-4 ${value ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{value || "0.00"}</span></div>
        {price > 0 && <div className={tw("flex items-center px-2 text-xsm text-v2-text-secondary")}>{signed((price / s.market - 1) * 100)}</div>}
      </div>
    </div>
  );
};

const Limit = ({ s }) => {
  const { range, low, high, ready, bins, received } = orderOf(s);
  const bonus = received * 0.001;
  const binPrice = (p) => Number((p / SOL).toPrecision(4));
  const limitPrice = (p) => `$${Number(p.toPrecision(3))}`;
  return (
    <div className={tw("flex flex-col gap-4")}>
      <Amounts
        s={s}
        receive={ready && num(received + bonus)}
        detail={<Sub>{usd(received * s.market)}<span className={tw("text-v2-success-primary underline decoration-dashed underline-offset-2")}>(+~{usd(bonus * s.market)})</span></Sub>}
      />
      <div data-r="price-area" className={tw("flex flex-col gap-4 border-t border-v2-border-secondary pt-4")}>
        <Switch id="pricemode" options={["Single Price", "Price Range"]} value={s.priceMode} className="bg-v2-base--1 p-1 text-sm" />
        <div className={tw("flex flex-col gap-2")}>
          {range ? <><PriceBox s={s} id="price" label="Min Price" value={s.price} /><PriceBox s={s} id="price-max" label="Max Price" value={s.max} /></> : <PriceBox s={s} id="price" label="Limit Order Price" value={s.price} />}
          <div className={tw("flex h-4 items-center gap-1.5 text-xsm")}><span className={tw("text-v2-text-tertiary")}>Market Price</span><span className={tw("text-v2-text-secondary")}>{Number((s.market / SOL).toPrecision(4))} SOL/{s.token}</span></div>
        </div>
      </div>
      <div className={tw("flex flex-col rounded-lg bg-v2-base--1")}><span className={tw("flex items-center justify-center gap-0.5 px-1.5 py-2 text-xsm text-v2-text-secondary")}>Show Bin Preview<Icon n="chevronDown" w={16} /></span></div>
      <div data-r="summary" className={tw("flex flex-col gap-1.5 px-1")}>
        <span className={tw("text-sm leading-5 text-white")}>Summary</span>
        <Row label="Bin Price">{ready ? <>{range ? `${binPrice(low)} – ${binPrice(high)}` : binPrice(low)}<span className={tw("text-v2-text-tertiary")}>SOL/{s.token}</span></> : "-"}</Row>
        <Row label="Bins">{ready ? bins : "-"}</Row>
        <Row label="Order">Buy {s.amount || "0"} SOL</Row>
        <Row label="Limit Price">{low > 0 && !s.typing && high >= low ? (range ? `${limitPrice(low)} – ${limitPrice(high)}` : limitPrice(low)) : "-"}</Row>
        <Row label="Pool">{ready ? <>7Qm4...x2Rd<Icon n="external" w={14} /></> : "-"}</Row>
      </div>
      <ActionButton id="submit" off={!ready || s.busy}>{s.busy ? <><Spin />Placing limit order...</> : "Place Buy Limit"}</ActionButton>
    </div>
  );
};

const Stats = ({ items }) => (
  <div className={tw("grid grid-cols-3 items-start gap-x-4 gap-y-3")}>
    {items.map(([label, value, color = "text-v2-text-primary"]) => (
      <div key={label} className={tw("flex min-w-0 flex-col gap-0.5")}>
        <span className={tw(`whitespace-nowrap text-xs leading-4 text-v2-text-tertiary ${label === "LP Fees Paid" ? "underline decoration-dashed underline-offset-2" : ""}`)}>{label}</span>
        <span className={tw(`flex items-center gap-1 text-xsm font-medium leading-4 ${color}`)}>{value}</span>
      </div>
    ))}
  </div>
);

const G = "text-v2-success-primary";
const R = "text-v2-danger-primary";

const TradeColumn = ({ s }) => (
  <div className={tw("relative flex shrink-0 flex-col gap-[4px] overflow-hidden")} style={{ width: 300 }}>
    {s.route && <Route />}
    <div data-r="trade" className={tw("flex shrink-0 flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
      <div className={tw("flex shrink-0 items-center gap-5 border-b border-v2-border-tertiary pl-4 pr-2")}>
        {["Market", "Limit"].map((m) => <span key={m} data-r={`mode-${m}`} className={tw(`-mb-px whitespace-nowrap border-b-2 pb-1.5 pt-2.5 text-sm font-semibold ${m === s.mode ? "border-v2-accent-500 text-v2-text-primary" : "border-transparent text-v2-text-tertiary"}`)}>{m}</span>)}
      </div>
      <div className={tw("flex flex-col gap-2 p-3")}>
        <Switch id="side" options={["Buy", "Sell"]} value={s.side} className="-mx-1 h-9 bg-v2-base--1 p-0.5 text-[13px]" indicator={s.side === "Sell" ? "bg-v2-danger-opacity1" : "bg-v2-success-opacity1"} text={s.side === "Sell" ? "text-v2-danger-primary" : "text-v2-success-primary"} />
        {s.mode === "Market" ? <Market s={s} /> : <Limit s={s} />}
      </div>
    </div>
    <div className={tw("flex shrink-0 flex-col gap-3 rounded-lg bg-v2-base-0 p-3")}>
      <div className={tw("flex items-center justify-between gap-2")}>
        <span className={tw("text-sm font-medium leading-5 text-v2-text-primary")}>Meteora Metrics</span>
        <span className={tw("flex items-center gap-1 rounded-md border border-transparent bg-v2-base-1 px-2 py-1 text-xxs font-medium leading-4 text-v2-text-secondary")}>24h<Icon n="chevronDown" w={12} /></span>
      </div>
      <Stats items={[["Liquidity", "$1.46M"], ["24h Vol", "$687.25K"], ["24h Fees", "$1.38K"], ["Fee/TVL", "0.03%"], ["24h Traders", "2,114"], ["24h Swaps", "13.5K"], ["Total LPs", "26.1K"], ["Total Positions", "27K"], ["LP Fees Paid", "58.86K SOL"]]} />
    </div>
    <div className={tw("flex shrink-0 flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
      <div className={tw("flex flex-col gap-3 p-3")}>
        <span className={tw("text-sm font-medium leading-5 text-v2-text-primary")}>About {s.token}</span>
        <Stats items={[["Top 10 H.", "31.61%", R], ["Dev H.", "0.00%", G], ["Insiders H.", "0.00%", G], ["Bundler H.", "0.12%", G], ["Snipers", "0.00%", G], ["Pro Traders", "0.04%"], ["Holders", "8.4K"], ["Freeze Auth", "No", G], ["Total Supply", "573.9M"], ["FDV", s.token === "NOVA" && moved(s) ? `$${num((92.8 * s.market) / NOVA, 1)}M` : INFO[s.token].cap], ["Launchpad", <><img src="/assets/replica/met.svg" alt="" className={tw("size-4")} /><span className={tw("truncate")}>Meteora DBC</span></>], ["DEX Paid", <><img src="/assets/replica/dex-paid.svg" alt="" className={tw("h-3.5 w-auto")} />Paid</>, G]]} />
      </div>
      <div className={tw("mx-3 h-px bg-v2-border-tertiary")} />
      <div className={tw("flex gap-0.5 p-3")}>
        {[["1m", -0.01], ["5m", 0.01], ["1h", 0.33], ["24h", dayChange(s)]].map(([p, change], i) => (
          <span key={p} className={tw(`flex flex-1 flex-col items-center rounded-md border px-1 py-1 ${i ? "border-v2-base-0" : "border-v2-border-secondary bg-v2-base-1"}`)}>
            <span className={tw(`text-xs leading-4 ${i ? "text-v2-text-tertiary" : "text-v2-text-primary"}`)}>{p}</span>
            <span className={tw(`text-xsm leading-4 ${tone(change)}`)}>{signed(change)}</span>
          </span>
        ))}
      </div>
    </div>
  </div>
);

const COLS = { gridTemplateColumns: "minmax(160px,224px) minmax(6.25rem,1fr) repeat(3,minmax(4.5rem,1fr)) 112px" };
const ORDER_COLS = { gridTemplateColumns: "minmax(200px,1.2fr) minmax(135px,0.75fr) minmax(155px,0.75fr) minmax(175px,1fr) 88px 112px" };

const Pools = ({ token }) => (
  <>
    <div className={tw("flex h-12 items-center gap-2 py-2 pl-3 pr-3")}>
      <div className={tw("flex shrink-0 items-center gap-1")}>
        {["DLMM", "DAMM V2"].map((t, i) => <span key={t} className={tw(`rounded-md border px-2.5 py-1 text-xsm font-medium leading-5 ${i ? "border-transparent bg-v2-base-1 text-v2-text-secondary" : "border-v2-accent-500 bg-v2-accent-tint-100 text-v2-text-primary"}`)}>{t}</span>)}
      </div>
      <div className={tw("ml-auto flex shrink-0 items-center gap-1")}>
        <span className={tw("flex items-center gap-1 rounded-md border border-transparent bg-v2-base-1 px-2.5 py-1 text-xsm font-medium leading-5 text-v2-text-secondary")}>24H<Icon n="chevronDown" w={14} /></span>
        <div className={tw("flex items-stretch gap-px text-v2-accent-500")}>
          <span className={tw("flex items-center gap-1 rounded-l-md bg-v2-accent-tint-100 py-1.5 pl-2 pr-1.5 text-xsm")}><QuickCreateIcon />Quick Create</span>
          <span className={tw("flex items-center rounded-r-md bg-v2-accent-tint-100 py-1.5 pl-1.5 pr-2")}><Icon n="gear" w={16} /></span>
        </div>
        <div className={tw("flex h-8 items-center overflow-hidden rounded-md border border-v2-border-secondary bg-v2-base-0 text-xsm leading-4")}>
          <span className={tw("flex items-center gap-1 px-1.5 py-1.5 text-v2-primary-500")}><Icon n="ape" w={16} /><span className={tw("pr-0.5 font-medium text-v2-text-primary")}>Ape In</span></span>
          <span className={tw("flex items-center gap-1 bg-v2-base--2 px-2 py-1.5 font-semibold text-v2-text-primary")}>0.1<Token t="SOL" size={16} /></span>
        </div>
      </div>
    </div>
    <div className={tw("grid h-9 items-center border-b border-v2-border-tertiary bg-v2-base--1 text-xs leading-4 text-v2-text-secondary")} style={COLS}>
      <span className={tw("pl-4 pr-3")}>Pool</span>
      <span className={tw("flex items-center justify-end gap-1 px-3 text-v2-text-primary")}>TVL<span className={tw("text-v2-accent-500")}><Icon n="chevronDown" w={12} /></span></span>
      {["Vol", "Fees", "Fee/TVL"].map((h) => <span key={h} className={tw("px-3 text-right")}>{h}</span>)}
      <span className={tw("pr-6 text-right")}>Ape In</span>
    </div>
    {[["SOL", "$446.58K", "$188.27K", "$340.02", "0.07%"], ["USDC", "$218.46K", "$51.04K", "$92.56", "0.04%"]].map(([quote, ...cells]) => (
      <div key={quote} className={tw("grid h-14 items-center border-b border-v2-border-tertiary")} style={COLS}>
        <div className={tw("flex items-center gap-2 pl-4 pr-3")}>
          <div className={tw("flex shrink-0 items-center gap-1")}><Logo t={token} /><Logo t={quote} /></div>
          <div className={tw("flex flex-col")}><span className={tw("text-xsm font-medium leading-4 text-v2-text-primary")}>{token}-{quote}</span><span className={tw("whitespace-nowrap text-xxs leading-4 text-v2-text-secondary")}>Fee 0.20% · Bin 20</span></div>
        </div>
        {cells.map((c, i) => <span key={i} className={tw("px-3 text-right text-xs font-medium leading-4 tabular-nums text-v2-text-primary")}>{c}</span>)}
        <span className={tw("flex justify-end pr-6")}><span className={tw("flex h-8 w-8 items-center justify-center rounded-md bg-v2-primary-200/24 text-v2-primary-500")}><Icon n="ape" w={20} /></span></span>
      </div>
    ))}
  </>
);

const NoPositions = () => (
  <>
    <div className={tw("flex h-12 items-center gap-1 py-2 pl-3")}>
      {["DLMM", "DAMM V2"].map((t, i) => <span key={t} className={tw(`rounded-md border px-2.5 py-1 text-xsm font-medium leading-5 ${i ? "border-transparent bg-v2-base-1 text-v2-text-secondary" : "border-v2-accent-500 bg-v2-accent-tint-100 text-v2-text-primary"}`)}>{t}</span>)}
    </div>
    <div className={tw("flex flex-col items-center justify-center gap-3 px-4 py-4 text-center")}>
      <span className={tw("text-v2-text-tertiary")}><DropletOff /></span>
      <span className={tw("text-sm font-medium leading-5 text-v2-text-tertiary")}>No Position Found</span>
      <Button size="sm">Create Position</Button>
    </div>
  </>
);

const Pill = ({ children, tone: color = "bg-v2-text-secondary/8 text-v2-text-secondary" }) => <span className={tw(`rounded-full px-1.5 py-0.5 text-[11px] font-medium leading-3 ${color}`)}>{children}</span>;
const Pnl = ({ usdValue = 0, percent = 0 }) => {
  const sign = usdValue > 0 ? "+" : usdValue < 0 ? "-" : "";
  const [border, text, pill] = usdValue > 0 ? ["border-v2-success-primary/30", "text-v2-success-primary", "bg-v2-success-opacity1 text-v2-success-primary"] : usdValue < 0 ? ["border-v2-danger-primary/30", "text-v2-danger-primary", "bg-v2-danger-opacity1 text-v2-danger-primary"] : ["border-title/20", "text-v2-text-primary"];
  return <span className={tw("flex items-center gap-1 text-xs font-medium leading-4")}><span className={tw(`border-b border-dashed ${border} ${text}`)}>{sign}{usd(Math.abs(usdValue))}</span><Pill tone={pill}>{sign}{num(Math.abs(percent))}%</Pill></span>;
};
const Cell = ({ children, className = "px-2.5" }) => <div className={tw(`flex flex-col items-start justify-center gap-1 text-xs ${className}`)}>{children}</div>;
const CancelIcon = ({ id }) => <span data-r={id} className={tw("flex size-7 items-center justify-center rounded-md bg-v2-gray-300")}><img src="/assets/replica/slash-circle.svg" alt="" className={tw("size-4")} /></span>;
const WithdrawIcon = ({ id, busy }) => <span data-r={id} className={tw("flex size-7 items-center justify-center rounded-md bg-v2-success-opacity3 text-v2-success-primary")}>{busy ? <Spin /> : <CoinIcon />}</span>;

// One bin: SOL still to fill under NOVA already bought, with a line on the bin being filled.
const Progress = ({ fill }) => (
  <span className={tw("relative block h-[14px] w-[90px]")}>
    <span className={tw("absolute inset-x-0 bottom-[1.5px] h-px bg-v2-border-primary")} />
    <span className={tw("absolute left-[41px] top-[2px] flex h-[9px] w-[8px] flex-col")}><span style={{ height: `${fill}%`, background: "#5C3AD4" }} /><span style={{ height: `${100 - fill}%`, background: "#06AED4" }} /></span>
    <span className={tw("absolute inset-y-0 w-[1.5px] bg-v2-success-primary")} style={{ left: fill < 100 ? 44 : 4 }} />
  </span>
);

const Orders = ({ s }) => {
  const open = s.placed && !s.withdrawn;
  const full = s.fill >= 100;
  // The order deposits 1 SOL at $0.1540 and earns a 0.10% bonus on what has filled.
  const filled = (ORDER_NOVA * s.fill) / 100;
  const value = filled * s.market + SOL * (1 - s.fill / 100);
  const bonus = filled * 0.001;
  const profit = s.fill ? Math.round((value + bonus * s.market - SOL) * 100) / 100 : 0;
  const pnl = <Pnl usdValue={profit} percent={(profit / SOL) * 100} />;
  return (
    <>
      <div className={tw("flex h-12 items-center justify-between gap-2 py-2 pl-3 pr-3")}>
        <div className={tw("flex gap-0.5 rounded-[4px] bg-v2-base--1 p-1")}>
          <span className={tw("flex min-h-[20px] w-[24px] items-center justify-center opacity-70")}><Token t="SOL" size={14} /></span>
          <span className={tw("flex min-h-[20px] w-[24px] items-center justify-center rounded-[3px] bg-v2-base-2 text-v2-text-primary")}><Icon n="usd" w={14} /></span>
        </div>
        {open && <span className={tw(`inline-flex items-center rounded-md border px-3 py-0.5 text-xsm leading-6 ${full ? "border-v2-success-primary text-v2-success-primary" : "border-v2-border-secondary text-v2-text-secondary"}`)}>{full ? "Withdraw all" : "Cancel all"}</span>}
      </div>
      {!open ? (
        <div className={tw("flex flex-col items-center gap-3 py-4")}><span className={tw("text-v2-text-tertiary")}><DropletOff /></span><span className={tw("text-sm font-medium text-v2-text-tertiary")}>No Limit Order Found</span><Button size="sm">Create Limit Order</Button></div>
      ) : (
        <>
          <div className={tw("grid h-9 items-center border-b border-v2-border-tertiary bg-v2-base--1 text-xs leading-4 text-v2-text-secondary")} style={ORDER_COLS}>
            {["Pool / Order", "PnL", "Limit Price", "Value and Progress", "Bonus"].map((h) => <span key={h} className={tw(`px-2.5 ${["PnL", "Value and Progress", "Bonus"].includes(h) ? "underline decoration-dashed underline-offset-2" : ""}`)}>{h}</span>)}
            <span className={tw("px-2.5 text-right whitespace-nowrap")}>Quick Actions</span>
          </div>
          <div data-r="pool-row" className={`${tw(`grid h-14 items-center border-b border-v2-border-tertiary ${s.open ? "bg-v2-base-1" : ""}`)} replica-in`} style={ORDER_COLS}>
            <div className={tw("flex items-center gap-2 px-2.5 py-3")}>
              <div className={tw("flex shrink-0 items-center gap-1")}><Logo t={s.token} /><Logo t="SOL" /></div>
              <div className={tw("flex flex-col")}><span className={tw("text-xsm font-medium leading-4 text-v2-text-primary")}>{s.token}-SOL</span><span className={tw("whitespace-nowrap text-xxs leading-4 text-v2-text-secondary")}>Fee 0.20% · Bin 20</span></div>
            </div>
            <Cell>{pnl}</Cell>
            <Cell className="px-2.5 !gap-0"><span className={tw("text-v2-text-primary")}>0.00257</span><span className={tw("flex items-center gap-1 text-v2-text-tertiary")}>SOL/{s.token}<Icon n="swap" w={14} /></span></Cell>
            <Cell className="px-2.5 !gap-0"><span className={tw("font-medium text-v2-text-primary")}>{usd(value)}</span><span className={tw(full ? "font-medium text-v2-success-primary" : "text-v2-text-tertiary")}><span className={tw("font-medium")}>{full ? 1 : 0}</span>/1 Filled</span></Cell>
            <Cell><span className={tw("font-medium text-v2-text-primary")}>{usd(bonus * s.market)}</span></Cell>
            <div className={tw("flex items-center justify-end gap-1 px-2.5")}>{full ? <WithdrawIcon /> : <CancelIcon />}<span className={tw(`text-v2-text-tertiary ${s.open ? "rotate-180" : ""}`)}><Icon n="chevronDown" w={18} /></span></div>
          </div>
          {s.open && (
            <div data-r="order" className={`${tw("grid items-center border-b border-v2-border-tertiary")} replica-in`} style={ORDER_COLS}>
              <div className={tw("flex flex-col items-start gap-1.5 py-3 pl-8 pr-2.5")}>
                <span className={tw("flex items-center gap-1 text-xsm font-medium")}><span className={tw("text-v2-success-primary")}>Buy {s.token}</span><span className={tw("text-v2-text-primary")}>with SOL</span><span className={tw("text-v2-text-tertiary")}><Icon n="external" w={14} /></span></span>
                <span className={tw("flex items-center gap-1 whitespace-nowrap text-xs text-v2-text-primary")}><Token t="SOL" size={16} />1<ArrowRight /><Logo t={s.token} size={16} />{num(ORDER_NOVA)}</span>
              </div>
              <Cell>{pnl}<span className={tw("border-b border-dashed border-v2-text-tertiary/60 text-[11px] leading-4 text-v2-text-secondary")}>{s.fill ? "3 hours ago" : "a few seconds ago"}</span></Cell>
              <Cell><span className={tw("text-v2-text-primary")}>0.00257</span>{!full && <span className={tw(`rounded-full border border-v2-border-secondary bg-v2-base--1 px-1.5 text-xxs font-medium ${moved(s) ? "text-v2-text-secondary" : "text-v2-danger-primary"}`)}>{moved(s) ? "0.00%" : "-4.76%"}</span>}</Cell>
              <Cell><span className={tw("font-medium text-v2-text-primary")}>{usd(value)}</span><span className={tw("flex items-center gap-1.5")}><span className={tw(`min-w-[3.25rem] font-medium ${full ? "text-v2-success-primary" : "text-v2-text-tertiary"}`)}>{s.fill ? `${num(s.fill)}%` : "0%"}</span>{s.fill ? <Progress fill={s.fill} /> : <span className={tw("h-1.5 w-[90px] rounded-full bg-v2-gray-300")} />}</span></Cell>
              <Cell>{s.fill ? <><span className={tw("flex items-center gap-1.5 font-medium text-v2-text-primary")}><Logo t={s.token} size={16} />{Number(bonus.toFixed(4))}</span><span className={tw("font-medium text-v2-text-tertiary")}>{usd(bonus * s.market)}</span></> : <span className={tw("font-medium text-v2-text-primary")}>$0.00</span>}</Cell>
              <div className={tw("flex items-center justify-end gap-1 px-2.5")}>{full ? <WithdrawIcon id="withdraw" busy={s.busy === "withdraw"} /> : <CancelIcon id="cancel" />}<span className={tw("w-[18px]")} /></div>
            </div>
          )}
        </>
      )}
    </>
  );
};

// The notification for actions on a single order.
const Notice = ({ done }) => (
  <div data-r="notice" className={`${tw("absolute left-[15px] bottom-[56px] z-50 flex w-[325px] flex-col rounded-lg border border-v2-border-primary bg-v2-base-1 px-3.5 py-2.5 shadow-lg")} replica-in`}>
    <div className={tw("mb-1 text-base font-medium text-v2-text-primary")}>{done ? "Transactions Completed" : "Confirming Transaction"}</div>
    <div className={tw("mb-0.5 text-xs text-v2-text-secondary")}>Submitting transaction...</div>
    <div className={tw("mt-1 flex items-start gap-3 text-xs text-v2-text-secondary")}>
      {done ? <><span className={tw("text-v2-success-primary")}><Icon n="success" w={14} /></span><span className={tw("flex flex-col gap-1")}><span>Limit order withdrawn</span><span className={tw("underline")}>View transaction</span></span></> : <><Spin /><span>Withdrawing limit order</span></>}
    </div>
    <span className={tw("absolute right-0 top-0 p-4 text-v2-text-secondary")}><Icon n="x" /></span>
  </div>
);

const Handle = ({ className }) => <span className={tw(`absolute z-20 flex items-center justify-center rounded-full border border-v2-border-secondary bg-v2-base-2 px-[2px] py-[10px] text-v2-text-secondary ${className}`)}><Icon n="chevronRight" w={6} h={10} /></span>;

const Page = ({ s }) => (
  <App page="Exchange" toast={s.toast} dialog={s.notice && <Notice done={s.notice === "done"} />} balance={num(balances(s).sol)}>
    <div className={tw("relative flex h-full pl-[6px] pr-[6px] pb-[6px]")}>
      <div className={tw("flex h-full w-[280px] shrink-0 flex-col gap-1 mr-1")}>
        <Discovery s={s} />
        <Holdings s={s} />
      </div>
      <div className={tw("flex min-w-0 flex-1 flex-col mr-1")}>
        <Header s={s} />
        <div className={tw("min-h-0 flex-1 overflow-hidden")}>
          <div className="replica-move" style={{ transform: `translateY(-${s.scroll}px)` }}>
            <div className={tw("mb-1 flex h-[540px]")}>
              <Chart lines={s.mode === "Limit" ? [s.price, s.priceMode === "Price Range" ? s.max : 0].map(Number) : []} market={s.market} k={s.scale} />
              <OrderBook market={s.market} />
            </div>
            <div data-r="bottom" className={tw("flex h-[380px] flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
              <div className={tw("flex h-[38px] shrink-0 items-center gap-5 border-b border-v2-border-tertiary pl-3 pr-2")}>
                {["Pools", "Positions", "Orders", "Transactions", "Holders"].map((t) => (
                  <span key={t} data-r={`bt-${t}`} className={tw(`-mb-px whitespace-nowrap border-b-2 pb-1.5 pt-2.5 text-sm font-medium ${t === s.tab ? "border-v2-accent-500 text-v2-text-primary" : "border-transparent text-v2-text-tertiary"}`)}>{t}{t === "Holders" && <span className={tw("font-normal")}> (8.4K)</span>}</span>
                ))}
              </div>
              {s.tab === "Pools" ? <Pools token={s.token} /> : s.tab === "Positions" ? <NoPositions /> : <Orders s={s} />}
            </div>
          </div>
        </div>
      </div>
      <TradeColumn s={s} />
      <Handle className="left-[278px] top-[116px] rotate-180" />
      <Handle className="left-[862px] top-[155px]" />
    </div>
  </App>
);

const START = { cat: "Trending", token: "MET", mode: "Market", side: "Buy", amount: "", priceMode: "Single Price", price: "", max: "", typing: false, busy: "", route: false, bought: false, sold: false, placed: false, fill: 0, withdrawn: false, market: NOVA, scale: SCALE, tab: "Pools", open: false, scroll: 0, toast: null, notice: "" };

export const exchangeScene = {
  label: "Finding, buying and placing a limit order on the Exchange page",
  initial: START,
  steps: [
    {
      title: "Find Token",
      caption: "Browse tokens in Token Discovery. Switch tabs to change the list, then pick a token.",
      actions: [{ cam: "all", wait: 900 }, { cam: "discovery", wait: 600 }, { to: "cat-Most Held", click: true, set: { cat: "Most Held" }, wait: 900 }, { to: "cat-Trending", click: true, set: { cat: "Trending" }, wait: 600 }, { to: "row-NOVA", click: true, set: { token: "NOVA" }, wait: 1000 }],
    },
    {
      title: "Analyze Token",
      caption: "The header shows the key numbers. The chart sits next to the order book built from DLMM liquidity.",
      actions: [{ cam: "header", wait: 2200 }, { cam: "chart", wait: 1600 }, { cam: "book", wait: 2000 }],
    },
    {
      title: "Buy Token",
      caption: "Select a preset amount, check Est. Receive and select Buy. The token shows up in your Holdings.",
      actions: [{ cam: "trade", wait: 500 }, { to: "preset-0.5", click: true, set: { amount: "0.5" }, wait: 1300 }, { to: "buy", click: true, set: { busy: "swap" }, wait: 900 }, { set: { busy: "", bought: true, amount: "", toast: ["Bought NOVA", "Swapped 0.5 SOL for 185.31 NOVA", "5Kd8mQzR...vT3nWx7b"] }, wait: 900 }, { cam: "holdings", wait: 1600 }],
    },
    {
      title: "Set Limit Order",
      caption: "Switch to Limit and set a price below the market. The order fills when the price gets there. Check it on the chart and in the summary, then place the order and approve it in your wallet.",
      actions: [
        { cam: "trade", set: { toast: null }, wait: 300 }, { to: "mode-Limit", click: true, set: { mode: "Limit", price: "0.14553" }, wait: 500 }, { to: "preset-1", click: true, set: { amount: "1" }, wait: 500 },
        { cam: "price-area", wait: 200 }, { to: "price", click: true, set: { price: "", typing: true }, wait: 100 }, { type: ["price", "0.1540"], wait: 300 }, { set: { typing: false }, wait: 1800 },
        { cam: "chart", wait: 1200 }, { cam: "summary", wait: 700 }, { to: "submit", click: true, set: { busy: "limit" }, wait: 700 },
        { set: { busy: "", placed: true, amount: "", toast: ["Limit order placed", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] }, wait: 800 },
      ],
    },
    {
      title: "Track",
      caption: "Pools, Positions and Orders sit under the chart. Open a pool in Orders to see your order or cancel it.",
      actions: [{ set: { toast: null, scroll: 190 }, wait: 100 }, { cam: "bottom", wait: 900 }, { to: "bt-Positions", click: true, set: { tab: "Positions" }, wait: 900 }, { to: "bt-Orders", click: true, set: { tab: "Orders" }, wait: 700 }, { to: "pool-row", click: true, set: { open: true }, wait: 2200 }],
    },
  ],
  render: (s) => <Page s={s} />,
};

export const Exchange = () => <Replica scene={exchangeScene} />;

export const exchangeSwapScene = {
  label: "Swapping tokens on the Exchange",
  initial: START,
  steps: [
    {
      title: "Pick Token",
      caption: "Choose a token in Token Discovery. The chart and the trade panel switch to it.",
      actions: [{ cam: "all", wait: 900 }, { cam: "discovery", wait: 700 }, { to: "row-NOVA", click: true, set: { token: "NOVA" }, wait: 900 }, { cam: "all", wait: 1500 }],
    },
    {
      title: "Buy",
      caption: "Stay on Market and Buy, then enter an amount or select a preset.",
      actions: [{ cam: "trade", wait: 1200 }, { to: "preset-0.5", click: true, set: { amount: "0.5" }, wait: 2600 }],
    },
    {
      title: "Check Routing",
      caption: "Read Est. Receive and the percentage beside it, then select Jupiter to see the route.",
      actions: [{ cam: "receive", wait: 1800 }, { to: "via", click: true, set: { route: true }, wait: 300 }, { cam: "route", wait: 3200 }],
    },
    {
      title: "Swap",
      caption: "Select Buy and approve it in your wallet. NOVA shows up in your Holdings.",
      actions: [{ set: { route: false }, cam: "trade", wait: 300 }, { to: "buy", click: true, set: { busy: "swap" }, wait: 900 }, { set: { busy: "", bought: true, amount: "", toast: ["Bought NOVA", "Swapped 0.5 SOL for 185.31 NOVA", "5Kd8mQzR...vT3nWx7b"] }, wait: 600 }, { cam: "toast", wait: 1200 }, { cam: "holdings", wait: 1200 }],
    },
    {
      title: "Sell",
      caption: "Going the other way? Switch to Sell, choose 50% and select Sell. The SOL lands in your wallet.",
      actions: [{ cam: "trade", set: { toast: null }, wait: 200 }, { to: "side-Sell", click: true, set: { side: "Sell" }, wait: 500 }, { to: "preset-50%", click: true, set: { amount: String(SOLD) }, wait: 900 }, { to: "sell", click: true, set: { busy: "swap" }, wait: 700 }, { set: { busy: "", sold: true, amount: "", toast: ["Sold NOVA", "Swapped 92.66 NOVA for 0.25 SOL", "5Kd8mQzR...vT3nWx7b"] }, wait: 500 }, { cam: "holdings", wait: 1200 }],
    },
  ],
  render: (s) => <Page s={s} />,
};

export const ExchangeSwap = () => <Replica scene={exchangeSwapScene} />;

export const exchangeLimitScene = {
  label: "Placing, tracking and withdrawing a limit order on the Exchange",
  initial: { ...START, token: "NOVA", scale: 14000 },
  steps: [
    {
      title: "Open Limit Order",
      caption: "Select Limit and the 1 SOL preset. The price starts 10% below the market.",
      actions: [{ cam: "all", wait: 900 }, { cam: "trade", wait: 300 }, { to: "mode-Limit", click: true, set: { mode: "Limit" }, wait: 700 }, { to: "preset-1", click: true, set: { amount: "1", price: "0.14553" }, wait: 900 }, { cam: "price-area", wait: 1500 }],
    },
    {
      title: "Single Price",
      caption: "Type the price you want to pay. The line on the chart follows.",
      actions: [{ cam: "price-area", wait: 300 }, { to: "price", click: true, set: { price: "", typing: true }, wait: 200 }, { type: ["price", "0.1540"], wait: 300 }, { set: { typing: false }, wait: 1000 }, { cam: "chart", wait: 2600 }],
    },
    {
      title: "Price Range",
      caption: "Price Range spreads the order between two prices. The summary shows how many bins it uses.",
      actions: [{ cam: "price-area", wait: 200 }, { to: "pricemode-Price Range", click: true, set: { priceMode: "Price Range", price: "0.1463", max: "0.154" }, wait: 1500 }, { cam: "chart", wait: 1600 }, { cam: "summary", wait: 1900 }],
    },
    {
      title: "Place Limit Order",
      caption: "Go back to Single Price at $0.1540, check the summary and place the order.",
      actions: [{ cam: "price-area", wait: 100 }, { to: "pricemode-Single Price", click: true, set: { priceMode: "Single Price" }, wait: 200 }, { to: "price", click: true, set: { price: "", typing: true }, wait: 100 }, { type: ["price", "0.1540"] }, { set: { typing: false }, wait: 300 }, { cam: "summary", wait: 800 }, { to: "submit", click: true, set: { busy: "limit" }, wait: 600 }, { set: { busy: "", placed: true, amount: "", toast: ["Limit order placed", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] }, wait: 700 }],
    },
    {
      title: "Track",
      caption: "When the market reaches your price the order starts filling. Open its pool in Orders to follow it.",
      actions: [{ set: { toast: null, mode: "Market", price: "", max: "", market: 0.154, fill: 45, scroll: 190 }, wait: 100 }, { cam: "bottom", wait: 700 }, { to: "bt-Orders", click: true, set: { tab: "Orders" }, wait: 700 }, { to: "pool-row", click: true, set: { open: true }, wait: 900 }, { cam: "order", wait: 2600 }],
    },
    {
      title: "Withdraw",
      caption: "At 100% filled, Cancel becomes Withdraw. Select it to move your tokens and bonus to your wallet.",
      actions: [{ cam: "bottom", set: { market: 0.1532, fill: 100 }, wait: 1300 }, { to: "withdraw", click: true, set: { busy: "withdraw", notice: "pending" }, wait: 900 }, { set: { busy: "", withdrawn: true, open: false, notice: "done" }, wait: 300 }, { cam: "notice", wait: 1500 }, { cam: "holdings", set: { notice: "" }, wait: 1100 }],
    },
  ],
  render: (s) => <Page s={s} />,
};

export const ExchangeLimit = () => <Replica scene={exchangeLimitScene} />;
