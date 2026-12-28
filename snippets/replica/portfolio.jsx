// The Portfolio page.
import { RangeIndicator } from "/snippets/replica/chart.jsx";
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { App, Token, num, tw, usd } from "/snippets/replica/ui.jsx";

const Lucide = ({ w = 16, sw = 2, children }) => <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
const Down = ({ w = 16, sw }) => <Lucide w={w} sw={sw}><path d="m6 9 6 6 6-6" /></Lucide>;
const Left = ({ w }) => <Lucide w={w}><path d="m15 18-6-6 6-6" /></Lucide>;
const Right = ({ w }) => <Lucide w={w}><path d="m9 18 6-6-6-6" /></Lucide>;
const Clock = ({ w }) => <Lucide w={w}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></Lucide>;
const Upload = () => <Lucide w={12}><path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /></Lucide>;
const SwapArrows = () => <Lucide w={12}><path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" /></Lucide>;
const Warning = () => (
  <span className={tw("flex shrink-0 text-v2-warning-primary")}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" fill="currentColor" stroke="currentColor" /><path d="M12 9v4M12 17h.01" stroke="#000" /></svg>
  </span>
);
const SectionIcon = ({ bg, box = 16, d, fill = "white" }) => (
  <div className={tw(`flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-md p-[3px] ${bg}`)}>
    <svg width={box} height={box} viewBox={`0 0 ${box} ${box}`} fill={fill}><path d={d} /></svg>
  </div>
);
const BARS = "M2.29 12.25c-.53 0-.95-.37-.95-.82V7.37c0-.46.42-.83.95-.83s.95.37.95.83v4.06c0 .45-.43.82-.95.82ZM5.14 12.25c-.52 0-.95-.54-.95-1.2V5.2c0-.66.43-1.2.95-1.2.53 0 .96.54.96 1.2v5.86c0 .66-.43 1.2-.96 1.2ZM8 4a.95.95 0 0 1 .95.95v1.9a.95.95 0 1 1-1.9 0v-1.9A.95.95 0 0 1 8 4ZM8 8.44a.95.95 0 0 1 .95.96v1.9a.95.95 0 1 1-1.9 0V9.4A.95.95 0 0 1 8 8.44ZM10.86 12.25c-.53 0-.96-.54-.96-1.2V5.2c0-.66.43-1.2.96-1.2.52 0 .95.54.95 1.2v5.86c0 .66-.43 1.2-.95 1.2ZM13.71 12.25c-.52 0-.95-.37-.95-.82V7.37c0-.46.43-.83.95-.83.53 0 .96.37.96.83v4.06c0 .45-.43.82-.96.82Z";
const TARGET = "M7 4.67a2.33 2.33 0 1 0 0 4.66 2.33 2.33 0 0 0 0-4.66Zm5.21 1.75a5.83 5.83 0 0 0-4.63-4.63v-.62a.58.58 0 0 0-1.16 0v.62a5.83 5.83 0 0 0-4.64 4.63h-.61a.58.58 0 0 0 0 1.16h.61a5.83 5.83 0 0 0 4.64 4.64v.61a.58.58 0 0 0 1.16 0v-.61a5.83 5.83 0 0 0 4.63-4.64h.62a.58.58 0 0 0 0-1.16h-.62ZM7 11.08a4.08 4.08 0 1 1 0-8.16 4.08 4.08 0 0 1 0 8.16Z";
const FIRE = "M9.97 2.66c-.41-.6-.88-1.16-1.4-1.66-.2-.2-.55-.01-.49.27.11.55.23 1.27.23 1.92 0 1.2-.79 2.17-1.99 2.17-.9 0-1.64-.54-1.96-1.32a2 2 0 0 1-.11-.32c-.07-.24-.39-.32-.53-.1l-.3.49a8.2 8.2 0 0 0-1.09 4.06 4.67 4.67 0 1 0 9.34 0c0-2.04-.63-3.93-1.7-5.51ZM6.83 11.08a1.86 1.86 0 0 1-1.88-1.83c0-.94.61-1.61 1.64-1.82.86-.17 1.74-.54 2.35-1.12.17-.15.43-.08.48.14.13.59.2 1.21.2 1.83.01 1.55-1.24 2.8-2.79 2.8Z";

const money = (n) => `${n < 0 ? "-" : n > 0 ? "+" : ""}${usd(Math.abs(n))}`;
const tone = (n) => (n > 0 ? "text-v2-success-primary" : n < 0 ? "text-v2-danger-primary" : "text-v2-text-secondary");
const Pnl = ({ n, className = "" }) => <span className={tw(`${className} ${tone(n)}`)}>{money(n)}</span>;
const Pct = ({ n, className = "", wrap = true }) => <span className={tw(`${className} ${tone(n)}`)}>{wrap ? "(" : ""}{n > 0 ? "+" : ""}{num(n)}%{wrap ? ")" : ""}</span>;

// Figures that follow the time range.
const RANGES = {
  "30D": { pnl: 186.42, pct: 3.12, avg: 842, rate: "68.42%", biggest: 74.3, biggestPct: 8.91, realized: [0, 4, 4, 11, 9, 16, 22, 22, 19, 27, 34, 31, 31, 45, 52, 49, 58, 58, 66, 61, 70, 82, 79, 88, 91, 86, 97, 104, 101, 112, 117.97], dates: ["26", "1", "6", "11", "16", "21", "26"], ticks: [0, 30, 60, 90, 120] },
  "7D": { pnl: 98.65, pct: 2.04, avg: 790, rate: "66.67%", biggest: 28.1, biggestPct: 3.4, realized: [0, 6, 4, 13, 11, 19, 24, 30.2], dates: ["19 Dec", "20 Dec", "21 Dec", "22 Dec", "23 Dec", "24 Dec", "25 Dec", "26 Dec"], ticks: [0, 8, 16, 24, 32] },
};

const smooth = (points) => points.map(([x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const [px, py] = points[i - 1];
  const mid = (px + x) / 2;
  return `C${mid} ${py} ${mid} ${y} ${x} ${y}`;
}).join(" ");

const LineChart = ({ range }) => {
  const { realized, dates, ticks } = RANGES[range];
  const top = ticks[ticks.length - 1];
  const xOf = (i) => 66 + (825 * i) / (realized.length - 1);
  const yOf = (v) => 254 - (v / top) * 250;
  const line = smooth(realized.map((v, i) => [xOf(i), yOf(v)]));
  return (
    <div className={tw("flex h-[350px] items-end")}>
      <svg width="911" height="292" viewBox="0 0 911 292">
        <defs><linearGradient id="replica-pnl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#24c98d" stopOpacity="0.24" /><stop offset="100%" stopColor="#24c98d" stopOpacity="0" /></linearGradient></defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1="66" x2="891" y1={yOf(t)} y2={yOf(t)} stroke="#2A2A3C" strokeDasharray="3 3" />
            <text x="58" y={yOf(t) + 4} textAnchor="end" fontSize="12" fill="#6C6C89">${t}</text>
          </g>
        ))}
        {dates.map((d, i) => <text key={i} x={xOf((i * (realized.length - 1)) / (dates.length - 1))} y="273" textAnchor="middle" fontSize="12" fill="#6C6C89">{d}</text>)}
        <path d={`${line} L891 254 L66 254 Z`} fill="url(#replica-pnl)" />
        <path d={line} fill="none" stroke="#24c98d" strokeWidth="2" />
      </svg>
    </div>
  );
};

// Realized PnL and closed positions by day of December 2026, which starts on a Tuesday.
const DAYS = { 1: [8.4, 1], 3: [12.15, 2], 4: [-6.3, 1], 8: [21.6, 2], 10: [9.75, 1], 11: [-11.2, 1], 15: [28.1, 3], 17: [6.45, 1], 18: [14.8, 1], 21: [-4.9, 1], 22: [19.32, 2], 24: [13.9, 1] };
const MONTH = Object.values(DAYS).reduce((sum, [pnl]) => sum + pnl, 0);
const NAV = "flex items-center justify-center rounded-md border border-v2-border-secondary p-1.5 text-v2-text-tertiary";

const Calendar = () => (
  <div className={tw("flex h-[350px] flex-col gap-2 overflow-hidden p-3")}>
    <div className={tw("flex shrink-0 items-center justify-between")}>
      <div className={tw("flex items-center gap-2")}>
        <span className={tw(NAV)}><Left /></span>
        <span className={tw("w-[130px] text-center text-sm font-semibold text-v2-text-primary")}>December 2026</span>
        <span className={tw(`${NAV} opacity-40`)}><Right /></span>
        <span className={tw("rounded-md bg-v2-gray-300 px-3 py-1.5 text-xsm leading-4 text-v2-text-primary")}>Today</span>
      </div>
      <div className={tw("flex items-center gap-1.5")}><span className={tw("text-sm font-medium text-v2-text-secondary")}>Monthly PnL:</span><Pnl n={MONTH} className="text-sm font-semibold" /></div>
    </div>
    <div className={tw("grid grid-cols-7 gap-1")}>{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d} className={tw("py-1 text-center text-xs text-[#64748b]")}>{d}</div>)}</div>
    <div className={tw("grid min-h-0 flex-1 auto-rows-fr grid-cols-7 gap-1")}>
      {Array.from({ length: 33 }, (_, i) => {
        const day = i - 1;
        if (day < 1) return <div key={i} />;
        const [pnl, count] = DAYS[day] ?? [0, 0];
        const future = day > 26;
        const colors = pnl > 0 ? "border-l-v2-success-primary bg-[rgba(36,201,141,0.08)]" : pnl < 0 ? "border-l-v2-danger-primary bg-[rgba(240,68,56,0.08)]" : `bg-v2-base-0 ${day === 26 ? "border-l-v2-primary-500" : "border-l-transparent"}`;
        return (
          <div key={i} className={tw(`relative flex min-h-0 flex-col items-center justify-center border-l-2 p-1 ${colors}`)}>
            <span className={tw(`absolute left-1.5 top-1 text-xxs font-medium leading-none ${pnl ? tone(pnl) : "text-v2-text-primary"}`)}>{day}</span>
            {!future && (pnl ? <Pnl n={pnl} className="text-xs font-semibold leading-4" /> : <span className={tw("text-xs text-v2-text-tertiary")}>$0</span>)}
            {count > 0 && <span className={tw(`text-[10px] leading-none ${pnl > 0 ? "text-[rgba(36,201,141,0.7)]" : "text-[rgba(240,68,56,0.7)]"}`)}>{count} Position{count > 1 ? "s" : ""}</span>}
          </div>
        );
      })}
    </div>
  </div>
);

const OUTLINE = "flex h-8 items-center rounded-md border border-v2-border-secondary px-2.5 text-xs leading-4 text-v2-text-secondary";

const Analytics = ({ s }) => (
  <div data-r="analytics" className={tw("relative flex min-w-0 flex-1 flex-col")}>
    <div className={tw("flex items-center justify-between p-4 pb-0")}>
      <div className={tw("flex items-center gap-2")}>
        {[
          ["Line Chart", <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m19 9-5 5-4-4-3 3" /></>],
          ["Bar Chart", <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M7 16h8" /><path d="M7 11h12" /><path d="M7 6h3" /></>],
          ["Calendar", <><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></>],
        ].map(([label, shapes]) => (
          <div key={label} data-r={`view-${label}`} className={tw(`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold leading-5 ${s.view === label ? "border-transparent bg-v2-primary-tint-200 text-v2-primary-700" : "border-v2-border-tertiary text-v2-text-tertiary"}`)}>
            <span className={tw("flex h-5 items-center")}><Lucide>{shapes}</Lucide></span>
            {s.view === label && <span>{label}</span>}
          </div>
        ))}
      </div>
      <div className={tw("flex items-center gap-2")}>
        <div data-r="range" className={tw(`${OUTLINE} w-[88px] justify-between gap-1`)}><span className={tw("flex items-center gap-2")}><Clock w={12} />{s.range}</span><Down w={12} /></div>
        <div className={tw(`${OUTLINE} gap-1.5`)}><Upload />Share</div>
      </div>
    </div>
    {s.menu && (
      <div className={`${tw("absolute right-[85px] top-[52px] z-20 w-[128px] rounded-md border border-v2-border-secondary bg-v2-base--1 p-1 shadow-md")} replica-in`}>
        {["1D", "7D", "30D", "1Y", "YTD", "ALL"].map((r) => (
          <div key={r} data-r={`range-${r}`} className={tw(`flex h-8 items-center justify-between rounded px-2 text-sm font-medium text-v2-text-primary ${s.range === r ? "bg-v2-base-1" : ""}`)}>{r}{s.range === r && <Icon n="check" />}</div>
        ))}
      </div>
    )}
    <div className={tw("flex-1")}>{s.view === "Calendar" ? <Calendar /> : <LineChart range={s.range} />}</div>
  </div>
);

const DASHED = "border-b border-dashed border-v2-text-tertiary";
const Item = ({ label, hint, children }) => (
  <div className={tw("flex flex-col items-start gap-0.5")}>
    <span className={tw(`text-xs font-medium leading-4 text-v2-text-tertiary ${hint ? DASHED : "border-b border-transparent"}`)}>{label}</span>
    <div className={tw("text-sm font-semibold leading-5 text-v2-text-primary")}>{children}</div>
  </div>
);
const Big = ({ label, children }) => (
  <div className={tw("flex flex-col items-start gap-2")}>
    <span className={tw(`${DASHED} text-sm font-medium leading-4 text-v2-text-secondary`)}>{label}</span>
    <span className={tw("flex h-8 items-center gap-2 text-[26px] font-semibold leading-8 text-v2-text-primary")}>{children}</span>
  </div>
);
const GRID = "grid grid-cols-[1fr_0.75fr_1fr] gap-4";

const Summary = ({ s }) => {
  const r = RANGES[s.range];
  const claimable = 30.96 - (s.claimed ? 18.42 : 0);
  return (
    <div className={tw("flex flex-col gap-2")}>
      <div className={tw("flex items-center justify-between")}>
        <div className={tw("flex h-8 items-center gap-1.5 rounded-lg border border-v2-border-secondary px-2.5 text-v2-text-secondary")}><Icon n="wallet" w={14} /><span className={tw("text-sm font-medium leading-4")}>7xKp...9fQa</span></div>
        <div className={tw("relative flex gap-1 rounded-[6px] bg-v2-base--1 p-1.5")}>
          <div className={tw("absolute bottom-[4px] left-[67px] top-[4px] w-[56px] rounded-[4px] bg-v2-gray-300")} />
          {[["SOL", "sol"], ["USD", "currency"]].map(([label, icon]) => (
            <div key={label} className={tw("relative flex min-h-[20px] w-[53px] items-center justify-center gap-1")}>
              <img src={`/assets/replica/${icon}.svg`} alt="" style={{ width: 14, height: 14, opacity: label === "USD" ? 1 : 0.7 }} />
              <span className={tw(`text-xsm font-medium leading-5 ${label === "USD" ? "text-v2-text-primary" : "text-v2-text-secondary"}`)}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div data-r="card" className={tw("flex overflow-hidden rounded-2xl border border-v2-border-tertiary bg-[#12121c] bg-gradient-to-b from-[#181825] to-[#12121c]")}>
        <div className={tw("flex w-[480px] shrink-0 flex-col border-r border-v2-border-tertiary")}>
          <div data-r="value" className={tw("flex flex-col gap-5 p-6")}>
            <div className={tw("flex items-start justify-between gap-3")}>
              <Big label="Total Portfolio Value">{usd(4767.01 - (s.claimed ? 18.42 : 0))}</Big>
              <div className={tw("flex items-center gap-2 rounded-full border border-v2-border-secondary bg-v2-base-1 py-1 pl-3 pr-2.5 text-xs font-medium leading-4 text-v2-text-primary")}>Token Holdings<span className={tw("text-v2-text-tertiary")}><Down w={14} /></span></div>
            </div>
            <div className={tw(GRID)}>
              <Item label="All-time Deposit">$12,480.00</Item>
              <Item label="Fees Claimed" hint>{usd(214.37 + (s.claimed ? 18.42 : 0))}</Item>
              <Item label="Claimable Fees" hint>{usd(claimable)}</Item>
            </div>
          </div>
          <div className={tw("h-px w-full bg-v2-border-tertiary")} />
          <div data-r="pnl" className={tw("flex flex-1 flex-col gap-5 p-6")}>
            <div className={tw("flex items-start justify-between")}>
              <Big label="Total PnL"><Pnl n={r.pnl} /><Pct n={r.pct} className="text-base font-medium leading-5" /></Big>
              <div className={tw("flex h-7 items-center gap-1 rounded-md bg-v2-base-1 px-2 text-v2-text-secondary")}><Clock /><span className={tw("text-xs font-medium")}>{s.range}</span></div>
            </div>
            <div className={tw(GRID)}>
              <Item label="Avg Invested" hint>{usd(r.avg)}</Item>
              <Item label="Win Rate" hint>{r.rate}</Item>
              <Item label="Biggest Win"><span className={tw("flex items-center gap-1 whitespace-nowrap")}><Pnl n={r.biggest} /><Pct n={r.biggestPct} /></span></Item>
            </div>
          </div>
        </div>
        <Analytics s={s} />
      </div>
    </div>
  );
};

const Square = ({ id, variant = "neutral", children }) => (
  <span data-r={id} className={tw(`flex size-7 shrink-0 items-center justify-center rounded-md ${{ neutral: "bg-v2-gray-400 text-v2-text-primary", claim: "bg-v2-success-opacity3 text-v2-success-primary", zap: "bg-v2-accent-tint-200 text-v2-accent-500", bell: "bg-v2-primary-tint-200 text-v2-primary-500" }[variant]}`)}>{children}</span>
);
const Claim = ({ id }) => <Square id={id} variant="claim"><Icon n="claim" w={12} /></Square>;
const Zap = () => <Square variant="zap"><Icon n="ape" /></Square>;
const Close = () => <Square><Icon n="closePosition" w={12} /></Square>;

const Cols = ({ cols, children }) => <div className={tw(`${cols} grid items-center gap-6 border-b border-v2-border-tertiary px-5 py-2.5 text-xs text-v2-text-tertiary`)}>{children}</div>;
const WIDE = "grid-cols-[1.8fr_1fr_1.2fr_1.2fr_0.8fr_0.6fr_1fr]";
const EVEN = "grid-cols-[1.8fr_0.8fr_1.2fr_1.2fr_0.8fr_0.8fr_1fr]";

const Heading = ({ children, hint }) => <span><span className={tw(hint ? DASHED : "")}>{children}</span></span>;

const PairIcons = ({ a, b }) => <div className={tw("flex shrink-0 gap-0.5")}><Token t={a} size={24} /><Token t={b} size={24} /></div>;
const Name = ({ children }) => <span className={tw("text-sm font-semibold leading-4 text-v2-text-primary")}>{children}</span>;
const Sub = ({ step, fee }) => (
  <div className={tw("flex items-center gap-2 text-xs font-medium text-v2-text-tertiary")}>
    <span>Bin Step: <span className={tw("text-v2-text-primary")}>{step}</span></span><span>·</span><span>Fee: <span className={tw("text-v2-text-primary")}>{fee}</span></span>
  </div>
);
const Money = ({ children, warn }) => <span className={tw(`text-sm font-medium ${warn ? "text-v2-warning-primary" : "text-v2-text-primary"}`)}>{children}</span>;
const PoolPrice = ({ price, pair }) => (
  <div className={tw("flex flex-col items-start gap-1")}>
    <Money>{price}</Money>
    <div className={tw("flex items-center gap-1 text-xs text-v2-text-tertiary")}>{pair}<SwapArrows /></div>
  </div>
);
const Held = ({ rows }) => rows.map(([t, amount, worth]) => (
  <div key={t} className={tw("flex items-center gap-x-1.5 text-xs text-v2-text-tertiary")}><Token t={t} size={14} />{amount}<span className={tw("text-v2-text-tertiary/60")}>({usd(worth)})</span></div>
));

const Stat = ({ label, children }) => (
  <div className={tw("flex items-center gap-2")}><span className={tw("font-medium leading-none text-v2-text-tertiary")}>{label}</span><span className={tw("flex items-center gap-2 font-semibold leading-none text-v2-text-primary")}>{children}</span></div>
);
const PnlStat = ({ n, pct }) => <Stat label="Total PnL"><Pnl n={n} /><Pct n={pct} className="text-xs font-medium leading-4" /></Stat>;

const Section = ({ id, title, icon, stats, children }) => (
  <div data-r={id} className={`${tw("shrink-0 rounded-xl bg-v2-base--1")} replica-in`}>
    <div className={tw("flex items-center gap-3.5 rounded-t-xl border-b border-v2-border-tertiary bg-v2-base-0 px-5 py-3.5")}>
      <div className={tw("flex items-center gap-3")}>{icon}<span className={tw("text-lg font-semibold leading-7 text-v2-text-primary")}>{title}</span></div>
      <div className={tw("h-4 w-px bg-v2-border-secondary")} />
      <div className={tw("flex items-center gap-3.5 text-sm")}>
        {stats.map((stat, i) => <div key={i} className={tw("flex items-center gap-3.5")}>{i > 0 && <div className={tw("h-4 w-px bg-v2-border-secondary")} />}{stat}</div>)}
      </div>
    </div>
    <div className={tw("flex flex-col px-2 pb-2")}>{children}</div>
  </div>
);

const POSITIONS = [
  { range: "56.21 - 63.89", age: "3d ago", from: -34, to: 34, pnl: 48.9, pct: 2.7, value: 1860.4, held: [["SOL", "15.52", 930.11], ["USDC", "930.29", 930.29]], fee: 14.1, fees: [["SOL", "0.1176", 7.05], ["USDC", "7.05", 7.05]] },
  { range: "58.16 - 61.75", age: "8d ago", from: -20, to: 20, pnl: 15.3, pct: 2.53, value: 620.15, held: [["SOL", "5.17", 309.84], ["USDC", "310.31", 310.31]], fee: 4.32, fees: [["SOL", "0.036", 2.16], ["USDC", "2.16", 2.16]] },
];

const Position = ({ p, claimed }) => (
  <div className={tw(`${WIDE} grid items-center gap-6 border-b border-v2-border-secondary px-5 py-3`)}>
    <div className={tw("flex flex-col items-start")}>
      <div className={tw("flex items-center gap-1.5")}><span className={tw("text-sm font-semibold text-v2-text-primary")}>{p.range}</span><span className={tw("text-v2-text-tertiary")}><Icon n="external" w={12} /></span></div>
      <span className={tw("text-xs text-v2-text-tertiary")}>USDC/SOL · Opened: {p.age}</span>
      <div className={tw("flex h-5 items-center")}><RangeIndicator from={p.from} to={p.to} /></div>
    </div>
    <div className={tw("flex flex-col items-start gap-0.5")}>
      <div className={tw("flex gap-1")}><span className={tw("border-b border-dashed border-v2-success-primary/30 text-sm font-medium leading-4 text-v2-success-primary")}>{money(p.pnl)}</span><Pct n={p.pct} className="text-xs leading-4" /></div>
      <span className={tw("text-xxs leading-4 text-v2-text-secondary")}>2m ago</span>
    </div>
    <div className={tw("flex flex-col items-start gap-0.5")}><Money>{usd(p.value)}</Money><Held rows={p.held} /></div>
    <div className={tw("flex flex-col items-start gap-0.5")}><Money>{usd(claimed ? 0 : p.fee)}</Money><Held rows={claimed ? p.fees.map(([t]) => [t, "0", 0]) : p.fees} /></div>
    <Money>0.42%</Money>
    <PoolPrice price="59.93" pair="USDC/SOL" />
    <div className={tw("flex items-center justify-end gap-1")}><Square variant="bell"><Icon n="bell" w={18} /></Square>{!claimed && <Claim />}<Zap /><Close /></div>
  </div>
);

const Pager = ({ text }) => (
  <div className={tw("flex items-center justify-between px-5 py-2")}>
    <span className={tw("text-xs text-v2-text-tertiary")}>{text}</span>
    <div className={tw("flex items-center gap-2 text-v2-text-tertiary")}><Left w={16} /><span className={tw("flex size-7 items-center justify-center rounded-md bg-v2-base-2 text-xs text-v2-text-primary")}>1</span><Right w={16} /></div>
  </div>
);

const PoolRow = ({ id, a, b, step, fee, pnl, pct, value, warn, claimable, tvl, price, pair, open, children }) => (
  <div className={tw(open ? "mb-2 overflow-hidden rounded-lg bg-v2-base-1 outline outline-1 outline-v2-gray-300" : "")}>
    <div data-r={`pool-${id}`} className={tw(`${WIDE} grid items-center gap-6 px-5 py-3`)}>
      <div className={tw("flex items-center gap-4")}><PairIcons a={a} b={b} /><div className={tw("flex flex-col items-start gap-0.5")}><Name>{a}-{b}</Name><Sub step={step} fee={fee} /></div></div>
      <div className={tw("flex flex-col items-start gap-0.5")}>
        <div className={tw("flex items-start gap-1")}><Pnl n={pnl} className="text-sm font-medium leading-4" /><Pct n={pct} className="text-xs leading-4" /></div>
        <span className={tw("text-xxs leading-4 text-v2-text-secondary")}>2m ago</span>
      </div>
      <div className={tw("flex")}>{warn ? <span className={tw("flex items-center gap-1.5 border-b border-dashed border-v2-warning-opacity4")}><Warning /><Money warn>{usd(value)}</Money></span> : <Money>{usd(value)}</Money>}</div>
      <Money>{usd(claimable)}</Money>
      <Money>{tvl}</Money>
      <PoolPrice price={price} pair={pair} />
      <div className={tw("flex items-center justify-end gap-2")}>
        <div className={tw("flex items-center gap-1")}>{claimable > 0 && <Claim id={`claim-${id}`} />}<Zap /><Close /></div>
        <span className={tw(open ? "rotate-180 text-v2-text-primary" : "text-v2-text-tertiary")}><Down w={20} /></span>
      </div>
    </div>
    {children}
  </div>
);

const Dlmm = ({ s }) => (
  <Section id="dlmm" title="DLMM Positions" icon={<SectionIcon bg="bg-v2-accent-400-base" d={BARS} />} stats={[<PnlStat n={42.8} pct={1.28} />, <Stat label="Total Deposit">$3,392.85</Stat>, <Stat label="Claimable Fees">{usd(s.claimed ? 7.06 : 25.48)}</Stat>, <Stat label="Total Positions">3</Stat>]}>
    <Cols cols={WIDE}>
      <span>Pool / Position</span><Heading hint>PnL</Heading><span>Your Liquidity</span><span>Claimable Fees</span><Heading hint>24h Fee / TVL</Heading><span>Pool Price</span>
      <span className={tw("flex justify-end gap-2")}>Quick Actions<span className={tw("size-5 shrink-0")} /></span>
    </Cols>
    <PoolRow id="SOL" a="SOL" b="USDC" step="10" fee="0.1%" pnl={64.2} pct={2.66} value={2480.55} claimable={s.claimed ? 0 : 18.42} tvl="0.42%" price="59.93" pair="USDC/SOL" open={s.open}>
      {s.open && (
        <div data-r="positions" className={`${tw("bg-v2-base-0")} replica-in`}>
          <div className={tw("border-b border-v2-border-secondary px-6 py-3")}><span className={tw("text-xs text-v2-text-tertiary")}>All Positions</span></div>
          {POSITIONS.map((p) => <Position key={p.range} p={p} claimed={s.claimed} />)}
          <Pager text="1 – 2 of 2 positions" />
        </div>
      )}
    </PoolRow>
    <PoolRow id="NOVA" a="NOVA" b="SOL" step="100" fee="2%" pnl={-21.4} pct={-2.29} value={912.3} warn claimable={7.06} tvl="3.8%" price="0.0021" pair="SOL/NOVA" />
    <Pager text="1 – 2 of 2 pools" />
  </Section>
);

const Orders = () => (
  <Section id="orders" title="DLMM Limit Orders" icon={<SectionIcon bg="bg-v2-accent-50" box={14} d={TARGET} fill="#F8824E" />} stats={[<PnlStat n={6.9} pct={1.17} />, <Stat label="Total Value">$598.00</Stat>, <Stat label="Total Bonus">$1.36</Stat>, <Stat label="Total Orders">2</Stat>]}>
    <Cols cols={EVEN}>
      <span>Pool / Order</span><Heading hint>PnL</Heading><span>Limit Price</span><Heading hint>Value and Progress</Heading><Heading hint>Bonus</Heading><span />
      <span className={tw("flex justify-end gap-2")}>Quick Actions<span className={tw("size-5 shrink-0")} /></span>
    </Cols>
    <div className={tw(`${EVEN} grid items-center gap-6 px-5 py-3`)}>
      <div className={tw("flex items-center gap-4")}><PairIcons a="MET" b="USDC" /><div className={tw("flex flex-col items-start gap-0.5")}><Name>MET-USDC</Name><Sub step="20" fee="0.2%" /></div></div>
      <div className={tw("flex flex-col items-start gap-1")}><Pnl n={6.9} className="text-sm font-medium" /><Pct n={1.17} wrap={false} className="text-xs leading-4" /></div>
      <div className={tw("flex flex-col items-start gap-0.5")}><Money>0.1750 - 0.1900</Money><span className={tw("text-xs text-v2-text-tertiary")}>USDC/MET</span></div>
      <div className={tw("flex flex-col items-start gap-0.5")}><Money>$598.00</Money><span className={tw("text-xs text-v2-text-tertiary")}><span className={tw("font-medium text-v2-success-primary")}>1</span>/2 Filled</span></div>
      <Money>$1.36</Money>
      <span />
      <div className={tw("flex items-center justify-end gap-2")}><Close /><Claim /><span className={tw("text-v2-text-tertiary")}><Down w={20} /></span></div>
    </div>
    <Pager text="1 – 1 of 1 pools" />
  </Section>
);

const Damm = () => (
  <Section id="damm" title="DAMM V2" icon={<SectionIcon bg="bg-v2-primary-400-base" box={14} d={FIRE} />} stats={[<PnlStat n={18.75} pct={2.58} />, <Stat label="Total Deposit">$745.20</Stat>, <Stat label="Claimable Fees">$4.12</Stat>, <Stat label="Total Position">1</Stat>]}>
    <Cols cols={EVEN}>
      <span>Pool</span><Heading hint>PnL</Heading><span>Your Liquidity</span><span>Claimable Fees</span><Heading hint>24h Fee / TVL</Heading><span>Pool Price</span>
      <span className={tw("flex justify-end gap-2")}>Quick Actions<span className={tw("size-5 shrink-0")} /></span>
    </Cols>
    <div className={tw(`${EVEN} grid items-center gap-6 px-5 py-3`)}>
      <div className={tw("flex items-center gap-3.5")}>
        <PairIcons a="ORBT" b="SOL" />
        <div className={tw("flex flex-col gap-0.5")}>
          <div className={tw("flex items-center gap-1.5")}><Name>ORBT-SOL</Name><span className={tw("text-v2-text-tertiary")}><Icon n="external" w={12} /></span></div>
          <div className={tw("flex items-center gap-x-1.5 text-xs text-v2-text-tertiary")}>
            <span>Base Fee: <span className={tw("text-v2-text-primary")}>2.00%</span></span><span>· 5d ago</span>
            <img src="/assets/replica/compound.svg" alt="" style={{ width: 16, height: 16 }} />
          </div>
        </div>
      </div>
      <div className={tw("flex gap-1")}><Pnl n={18.75} className="border-b border-dashed border-v2-success-primary/30 text-sm font-medium leading-4" /><Pct n={2.58} className="text-xs leading-4" /></div>
      <div className={tw("flex flex-col gap-1 self-start")}><Money>$745.20</Money><Held rows={[["ORBT", "2.96K", 372.64], ["SOL", "6.22", 372.56]]} /></div>
      <div className={tw("flex flex-col gap-1 self-start")}><Money>$4.12</Money><Held rows={[["ORBT", "16.4", 2.06], ["SOL", "0.0344", 2.06]]} /></div>
      <Money>0.91%</Money>
      <PoolPrice price="0.0021" pair="SOL/ORBT" />
      <div className={tw("flex items-center justify-end gap-2")}><div className={tw("flex items-center gap-1")}><Claim /><Zap /><Close /></div><span className={tw("text-v2-text-tertiary")}><Right w={20} /></span></div>
    </div>
  </Section>
);

const FILTERS = ["Show All", "DLMM Positions", "DLMM Limit Orders", "DAMM V2"];
const shows = (filter, one) => filter === "Show All" || filter === one;

const Page = ({ s }) => (
  <App page="Portfolio" toast={s.toast}>
    <div className={tw("h-full overflow-hidden px-6")}>
      <div className={`${tw("flex flex-col gap-2 pt-3")} replica-move`} style={{ transform: `translateY(-${s.scroll}px)` }}>
        <div className={tw("flex flex-col gap-4")}>
          <Summary s={s} />
          <div className={tw("mt-2 flex gap-4")}>
            {["Live Positions", "Historical"].map((t, i) => <span key={t} className={tw(`border-b-2 pb-1 text-base font-semibold leading-6 ${i ? "border-transparent text-tertiary" : "border-primary text-v2-text-primary"}`)}>{t}</span>)}
          </div>
        </div>
        <div data-r="filters" className={tw("flex items-center gap-1")}>
          {FILTERS.map((f) => <span key={f} data-r={`filter-${f}`} className={tw(`whitespace-nowrap rounded-md border px-2.5 py-1 text-[13px] font-medium leading-5 ${s.filter === f ? "border-v2-accent-500 bg-v2-accent-tint-100 text-v2-text-primary" : "border-transparent bg-v2-base-1 text-v2-text-secondary"}`)}>{f}</span>)}
        </div>
        {shows(s.filter, "DLMM Positions") && <Dlmm s={s} />}
        {shows(s.filter, "DLMM Limit Orders") && <Orders />}
        {shows(s.filter, "DAMM V2") && <Damm />}
        <div className={tw("h-[300px] shrink-0")} />
      </div>
    </div>
  </App>
);

export const portfolioScene = {
  label: "Tracking and managing positions on the Portfolio page",
  initial: { range: "30D", menu: false, view: "Line Chart", filter: "Show All", scroll: 0, open: false, claimed: false, toast: null },
  steps: [
    {
      title: "View Overview",
      caption: "See your total value, claimable fees and PnL. The time range sets the period for PnL and the chart.",
      actions: [{ cam: "all", wait: 400 }, { cam: "value", wait: 800 }, { cam: "analytics" }, { to: "range", click: true, set: { menu: true }, wait: 300 }, { to: "range-7D", click: true, set: { menu: false, range: "7D" }, wait: 700 }, { to: "range", click: true, set: { menu: true } }, { to: "range-30D", click: true, set: { menu: false, range: "30D" }, wait: 400 }],
    },
    {
      title: "Filter Positions",
      caption: "Show every open position, or only DLMM positions, DLMM limit orders or DAMM V2.",
      actions: [{ set: { scroll: 440 }, wait: 600 }, { cam: "filters", wait: 300 }, { to: "filter-DLMM Limit Orders", click: true, set: { filter: "DLMM Limit Orders" }, wait: 1500 }, { to: "filter-DAMM V2", click: true, set: { filter: "DAMM V2" }, wait: 1500 }, { to: "filter-Show All", click: true, set: { filter: "Show All" }, wait: 600 }],
    },
    {
      title: "Expand Positions",
      caption: "Open a DLMM pool to see each position with its price range, PnL and fees.",
      actions: [{ set: { scroll: 440 }, wait: 300 }, { cam: "dlmm", wait: 600 }, { to: "pool-SOL", click: true, set: { open: true }, wait: 700 }, { cam: "positions", wait: 3200 }],
    },
    {
      title: "Claim Fees",
      caption: "Claim all fees from a pool in one click. Your totals update as soon as it confirms.",
      actions: [{ cam: "dlmm", wait: 600 }, { to: "claim-SOL", click: true, wait: 600 }, { set: { claimed: true, toast: ["Transactions Completed", "Rewards & fees claimed"] }, wait: 1300 }, { set: { scroll: 0 }, wait: 600 }, { cam: "value", wait: 1800 }],
    },
    {
      title: "View PnL Calendar",
      caption: "Switch to the calendar to see realized PnL and closed positions for each day.",
      actions: [{ set: { toast: null, scroll: 0 } }, { cam: "analytics", wait: 700 }, { to: "view-Calendar", click: true, set: { view: "Calendar" }, wait: 3800 }],
    },
  ],
  render: (s) => <Page s={s} />,
};

export const Portfolio = () => <Replica scene={portfolioScene} />;
