// The DLMM pool page.
import { ChartSection, EmptyBins, PoolDepth, PositionBins, PriceBand, RangeIndicator, RangeSlider, PRICE, priceAt } from "/snippets/replica/chart.jsx";
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { AmountField, App, Button, Divider, Hint, Line, Pair, PriceField, Segmented, StrategyIcon, Tabs, Toggle, Token, num, tw, usd } from "/snippets/replica/ui.jsx";

const Legend = ({ size = "h-2.5 w-2.5", className = "text-[11px] text-v2-text-tertiary" }) => (
  <div className={tw(`flex items-center gap-4 ${className}`)}>
    {[["SOL", "#5C3AD4"], ["USDC", "#06AED4"]].map(([t, color]) => <div key={t} className={tw("flex items-center gap-1.5")}><span className={tw(`${size} rounded-full`)} style={{ backgroundColor: color }} />{t}</div>)}
  </div>
);

const TokenRow = ({ t, mint, amount, score }) => (
  <div className={tw("flex flex-col gap-1")}>
    <div className={tw("flex items-center justify-between gap-3")}>
      <div className={tw("flex items-center gap-x-3")}>
        <div className={tw("flex items-center gap-2")}>{Token({ t, size: 16 })}<span className={tw("text-sm font-medium text-v2-text-primary")}>{t}</span></div>
        <div className={tw("flex items-center gap-0.5 rounded-[4px] bg-v2-base-1 px-1 py-[2px] text-xxs text-v2-text-secondary")}>{mint}{Icon({ n: "link", w: 12 })}</div>
      </div>
      <span className={tw("text-sm font-medium text-v2-text-primary")}>{amount}</span>
    </div>
    <div className={tw("flex h-5 items-center gap-1 text-xxs font-medium text-v2-success-primary")}>{Icon({ n: "organic", w: 14 })}{score}</div>
  </div>
);

const Info = ({ label, hint, children }) => (
  <div className={tw("flex h-6 items-center justify-between text-xs text-v2-text-tertiary")}>
    {hint ? Hint({ children: label }) : <span>{label}</span>}
    <span className={tw("flex items-center gap-1 text-v2-text-primary")}>{children}</span>
  </div>
);

export const PoolDetails = () => (
  <div className={tw("flex h-full w-[280px] shrink-0 flex-col gap-[2px] overflow-hidden")}>
    <div className={tw("flex h-14 shrink-0 items-center justify-between rounded-t-lg bg-v2-base-0 pl-4 pr-3")}>
      <div className={tw("flex items-center gap-3")}>
        {Pair({ a: "SOL", b: "USDC", size: 20 })}
        <div className={tw("flex flex-col gap-1")}>
          <div className={tw("flex items-center gap-1.5 text-[15px] font-semibold leading-5 text-v2-text-primary")}><span className={tw("text-v2-text-tertiary")}>{Icon({ n: "star", w: 16 })}</span>SOL-USDC</div>
          <div className={tw("text-xxs leading-3 text-v2-text-secondary")}>Fee: 0.10% &nbsp;•&nbsp; Bin Step: 10</div>
        </div>
      </div>
      <span className={tw("-rotate-90 text-v2-text-secondary")}>{Icon({ n: "chevronLeft", w: 24 })}</span>
    </div>
    <div className={tw("flex h-[42px] shrink-0 items-center gap-2 bg-v2-base-0 px-4")}>
      <img src="/assets/replica/dlmm-label.png" alt="" style={{ width: 42, height: 18 }} />
      <img src="/assets/replica/base-quote.svg" alt="" style={{ width: 18, height: 18 }} />
    </div>
    <div className={tw("flex h-11 shrink-0 items-center justify-between bg-v2-base-0 px-4")}>
      <div className={tw("flex items-center gap-2")}>{Icon({ n: "refer" })}<span className={tw("bg-clip-text text-sm font-medium text-transparent")} style={{ backgroundImage: "linear-gradient(185deg, rgb(245, 189, 0) -7.9%, rgb(245, 75, 0) 28.48%, rgb(110, 69, 255) 91.8%)" }}>Refer & Earn Rewards</span></div>
      <span className={tw("text-v2-text-tertiary")}>{Icon({ n: "chevronRight", w: 7, h: 12 })}</span>
    </div>
    <div data-r="pool-price" className={tw("flex shrink-0 flex-col gap-3 bg-v2-base-0 px-4 py-3 text-xsm")}>
      <div className={tw("flex flex-col gap-1")}>
        {Hint({ className: "text-v2-text-tertiary", children: "Current Pool Price" })}
        <span className={tw("flex items-center gap-1 font-semibold text-v2-text-primary")}>{num(PRICE)}<span className={tw("text-v2-text-tertiary")}>USDC/SOL</span><span className={tw("text-v2-text-tertiary")}>{Icon({ n: "swap" })}</span></span>
      </div>
      <div className={tw("flex flex-col gap-0.5")}><span className={tw("text-v2-text-tertiary")}>Total Value Locked</span><span className={tw("font-semibold text-v2-text-primary")}>$1.97M</span></div>
    </div>
    <div className={tw("flex shrink-0 flex-col gap-5 bg-v2-base-0 px-4 py-3")}>
      {TokenRow({ t: "SOL", mint: "So11...1112", amount: "28.4K", score: "99" })}
      {TokenRow({ t: "USDC", mint: "EPjF...Dt1v", amount: "278.22K", score: "100" })}
    </div>
    <div data-r="pool-depth" className={tw("flex shrink-0 flex-col gap-2 bg-v2-base-0 px-4 py-3")}>
      <div className={tw("flex items-center justify-between text-sm font-medium text-v2-text-primary")}>Liquidity Distribution<span className={tw("flex gap-4 pr-1 text-v2-text-tertiary")}>{Icon({ n: "zoomIn", w: 18 })}{Icon({ n: "zoomOut", w: 18 })}</span></div>
      {Legend({ size: "h-2 w-2", className: "!gap-3 [&>div]:!gap-2 text-xxs font-medium text-v2-text-secondary" })}
      {PoolDepth({})}
    </div>
    <div className={tw("flex shrink-0 flex-col gap-1 bg-v2-base-0 px-4 py-3")}>
      {Info({ label: "24h Fees", children: <>$2.84K<span className={tw("text-v2-danger-primary")}>(-39.96%)</span></> })}
      {Info({ label: "24h Fees/TVL", children: <>0.14%<span className={tw("text-v2-success-primary")}>(+62.92%)</span></> })}
    </div>
    <div data-r="pool-fees" className={tw("flex shrink-0 flex-col gap-1 bg-v2-base-0 px-4 py-3")}>
      {Info({ label: "Bin Step", hint: true, children: "10" })}
      {Info({ label: "Base Fee", hint: true, children: "0.1%" })}
      {Info({ label: "Dynamic Fee", hint: true, children: "0.0001%" })}
      {Info({ label: "Total Trading Fee", hint: true, children: "0.1001%" })}
    </div>
  </div>
);

// The page around the form on the right and the table at the bottom. The form is taller than the screen, so "scroll" moves it up.
export const PoolPage = ({
  toast, balance, dialog, details = PoolDetails(), overlay, ape,
  tabs = ["Create Position", "Limit Order", "Swap"], tab, form, scroll = 0, panel,
  bottomTabs = ["Positions", "Limit Orders", "History"], bottomTab = "Positions", action = "Create Position", bottom,
}) => (
  App({ toast, balance, dialog, children: <div className={tw("flex h-full pl-[6px]")}>
      {details}
      <div className={tw("flex h-full w-[733px] ml-[6px] shrink-0 flex-col")}>
        {ChartSection({ ape, children: overlay })}
        <div data-r="bottom" className={tw("mb-[6px] mt-[6px] flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-v2-base--1")}>
          <div className={tw("flex h-[41px] shrink-0 items-center justify-between border-b border-v2-border-tertiary bg-v2-base-0 pl-4 pr-3")}>
            {Tabs({ id: "bottom-tab", tabs: bottomTabs, value: bottomTab, className: "gap-7", tab: "py-2.5" })}
            {Button({ className: "!px-2 !py-1 !text-xsm !font-normal !rounded-md", children: action })}
          </div>
          {bottom}
        </div>
      </div>
      <div data-r="form" className={tw("relative mb-[6px] ml-[6px] flex w-[403px] shrink-0 flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
        <div className={tw("flex h-[37px] shrink-0 items-center justify-between border-b border-v2-border-secondary pr-4")}>
          {Tabs({ tabs, value: tab })}
          <span className={tw("flex items-center rounded-full bg-v2-border-secondary p-1.5 text-highlight")} style={{ fill: "currentColor" }}>{Icon({ n: "refresh", w: 12 })}</span>
        </div>
        <div className={tw("min-h-0 flex-1 overflow-hidden")}><div className={`${tw("px-4 py-3")} replica-move`} style={{ transform: `translateY(-${scroll}px)` }}>{form}</div></div>
        {panel}
      </div>
    </div> })
);

const WALLET = ["24.16", "1,240.00"];

const amounts = (s) => {
  const sol = parseFloat(s.sol) || 0;
  return { sol, usdc: (sol * PRICE * -s.from) / s.to };
};

export const PositionForm = ({ s }) => {
  const { sol, usdc } = amounts(s);
  const wallet = s.wallet || WALLET;
  const ready = sol > 0;
  return (
    <>
      <div data-r="amounts" className={tw("flex flex-col gap-2")}>
        <div className={tw("flex items-center justify-between")}>
          <span className={tw("text-sm font-medium text-v2-text-primary")}>Amount</span>
          <span className={tw("flex items-center gap-1.5 text-xs font-medium text-v2-text-primary")}>{Toggle({ on: true })}Auto-Fill</span>
        </div>
        {AmountField({ id: "sol", t: "SOL", value: s.sol, worth: sol * PRICE, balance: wallet[0], active: s.focus === "sol" })}
        {AmountField({ id: "usdc", t: "USDC", value: ready ? num(usdc) : "", worth: usdc, balance: wallet[1] })}
      </div>
      {Divider({ className: "mt-4 mb-3" })}
      <div data-r="strategy" className={tw("flex flex-col gap-2")}>
        {Hint({ offset: "underline-offset-2", className: "self-start text-sm font-medium text-v2-text-primary decoration-v2-text-secondary", children: "Strategy" })}
        {Segmented({ id: "strategy", options: ["Spot", "Curve", "Bid Ask"], value: s.shape, icons: (o, on) => StrategyIcon({ shape: o, on }) })}
      </div>
      {Divider({})}
      <div data-r="range" className={tw("flex flex-col gap-2")}>
        <div className={tw("flex items-center justify-between gap-2")}>
          <div className={tw("flex items-center gap-3")}>{Hint({ offset: "underline-offset-2", className: "text-sm font-medium text-v2-text-primary decoration-v2-text-secondary", children: "Price Range" })}<span className={tw("text-v2-text-secondary")}>{Icon({ n: "reset", w: 13 })}</span></div>
          <span className={tw("flex items-center gap-1 text-xs text-v2-text-tertiary")}>USDC/SOL{Icon({ n: "swap", w: 14 })}</span>
        </div>
        {Legend({})}
        <div className={tw("flex flex-col space-y-3")}>
          {ready ? PositionBins({ from: s.from, to: s.to, shape: s.shape }) : EmptyBins({})}
          {RangeSlider({ from: s.from, to: s.to })}
          <div className={tw("flex flex-col gap-2.5 pt-1")}>
            {PriceField({ id: "min", label: "Min Price", value: num(priceAt(s.from)), percent: `${num((1.001 ** s.from - 1) * 100)}%` })}
            {PriceField({ id: "max", label: "Max Price", value: num(priceAt(s.to)), percent: `${num((1.001 ** s.to - 1) * 100)}%` })}
            <span className={tw("flex items-center gap-1 pt-0.5 text-xs font-medium text-v2-text-primary")}>{Hint({ offset: "underline-offset-2", className: "ml-0.5 font-normal text-v2-text-secondary", children: "Total Bins:" })}{s.to - s.from + 1}</span>
          </div>
        </div>
      </div>
      {Divider({})}
      <div data-r="submit-area" className={tw("flex flex-col gap-2")}>
        {Line({ label: "Cost required to create 1 position:", children: "0.02129 SOL" })}
        {Line({ label: "Refunded upon closing positions:", children: "0.02124 SOL" })}
        <span className={tw("mt-1 flex items-center gap-1 text-xs text-v2-text-secondary")}>View Details{Icon({ n: "chevronRight", w: 9 })}</span>
        {Button({ id: "submit", variant: ready && !s.busy ? "primary" : "disabled", className: "mt-2 w-full", children: s.busy || "Create Position" })}
      </div>
    </>
  );
};

const HEAD = "bg-v2-base--1 px-2 py-2.5 text-[12px] font-normal text-v2-text-secondary";

const Stat = ({ label, children }) => <span className={tw("flex items-center gap-1.5 whitespace-nowrap text-xsm font-medium text-v2-text-secondary")}>{label}:<span className={tw("text-v2-text-primary")}>{children}</span></span>;

const TokenAmounts = ({ total, sol, usdc, tag }) => (
  <div className={tw("flex flex-col gap-1")}>
    <div className={tw("flex items-center gap-1.5 text-xs font-medium text-v2-text-primary")}>{usd(total)}{tag && <span className={tw("rounded-full border border-v2-border-secondary bg-v2-base--1 px-1.5 py-[1px] text-[11px] font-normal text-v2-text-secondary")}>{tag}</span>}</div>
    {[["SOL", sol, sol * PRICE], ["USDC", usdc, usdc]].map(([t, amount, worth]) => (
      <div key={t} className={tw("flex items-center gap-1.5 text-xxs font-medium text-v2-text-secondary")}>{Token({ t, size: 16 })}{num(amount, amount < 1 ? 4 : 2)}<span className={tw("font-normal text-v2-text-tertiary")}>({usd(worth)})</span></div>
    ))}
  </div>
);

export const PositionsTable = ({ positions, fees, alert, selected }) => {
  const total = positions.reduce((sum, p) => sum + p.sol * PRICE + p.usdc, 0);
  return (
    <>
      <div className={tw("flex shrink-0 items-center justify-between gap-2 bg-v2-base-0 py-2 pl-3 pr-2.5")}>
        <div className={tw("flex items-center gap-2.5")}>
          {Stat({ label: "Total Liquidity", children: usd(total) })}
          <span className={tw("h-4 w-px bg-v2-border-secondary")} />
          {Stat({ label: "Claimable Fees", children: usd(fees) })}
        </div>
        <div className={tw("flex items-center gap-2 [&>div]:!py-0.5")}>
          {fees > 0 && Button({ size: "sm", variant: "successOutline", className: "!py-0.5 !font-medium", children: "Claim All" })}
          {Button({ size: "sm", variant: "outline", className: "!py-0.5 !font-medium", children: "Close All" })}
        </div>
      </div>
      <table className={tw("w-full")}>
        <thead><tr className={tw("border-b border-v2-border-tertiary")}>{["Price Range", "Your Liquidity", "Claimable Fees", "PnL", "Actions"].map((h, i) => <th key={h} className={tw(`${HEAD} ${i === 0 ? "!pl-4" : ""}`)} style={i === 4 ? { textAlign: "right", paddingRight: 16 } : undefined}>{h}</th>)}</tr></thead>
        <tbody>
          {positions.map((p) => (
            <tr key={p.from} data-r="position" className={`${tw(selected ? "border-b border-t border-b-v2-primary-tint-400 border-t-v2-primary-tint-400 bg-v2-primary-tint-100" : "border-b border-v2-border-tertiary bg-v2-base-0")} replica-in`}>
              <td className={tw("min-w-[205px] py-2 pl-4 pr-2")}>
                <div className={tw("mb-0.5 flex items-center gap-2 text-xsm font-semibold text-v2-text-primary")}>
                  {num(priceAt(p.from))} - {num(priceAt(p.to))}
                  {p.out && <span className={tw("text-v2-warning-primary")}>{Icon({ n: "info", w: 14 })}</span>}
                  <span className={tw("text-v2-text-tertiary")}>{Icon({ n: "external", w: 14 })}</span>
                </div>
                <div className={tw("text-xxs text-v2-text-tertiary")}>USDC/SOL • {p.age}</div>
                {RangeIndicator({ from: p.from, to: p.to, shape: p.shape })}
              </td>
              <td className={tw("min-w-[150px] px-2 py-2.5")}>{TokenAmounts({ total: p.sol * PRICE + p.usdc, sol: p.sol, usdc: p.usdc })}</td>
              <td className={tw("min-w-[150px] px-2 py-2.5")}>{TokenAmounts({ total: fees, sol: fees / 2 / PRICE, usdc: fees / 2, tag: fees > 0 && "0.42%" })}</td>
              <td className={tw("min-w-[75px] px-2 py-2.5")}>
                <div className={tw("inline-flex flex-col items-start gap-1")}>
                  <span className={tw(`border-b border-dashed text-[12px] font-medium leading-5 ${p.pnl ? "border-v2-success-primary/30 text-v2-success-primary" : "border-title/20 text-v2-text-primary"}`)}>{p.pnl ? "+" : ""}{usd(p.pnl)}</span>
                  <span className={tw(`text-[11px] leading-4 ${p.pnl ? "text-v2-success-primary" : "text-v2-text-secondary"}`)}>{p.pnl ? "+" : ""}{num((p.pnl / (p.sol * PRICE + p.usdc)) * 100)}%</span>
                </div>
              </td>
              <td className={tw("py-2.5 pr-4")}>
                <div className={tw("flex items-center justify-end gap-1")}>
                  <span data-r="set-alert" className={tw(`flex size-7 items-center justify-center rounded-md ${alert ? "bg-v2-primary-tint-300 text-v2-primary-600" : "bg-v2-primary-tint-200 text-v2-primary-500"}`)}>{Icon({ n: alert ? "bellRing" : "bell", w: alert ? 16 : 20 })}</span>
                  {fees > 0 && Button({ id: "claim", size: "icon", variant: "success", children: Icon({ n: "claim" }) })}
                  {Button({ id: "zap", size: "icon", variant: "purple", children: Icon({ n: "ape" }) })}
                  {Button({ id: "close", size: "icon", variant: "neutral", children: Icon({ n: "closePosition" }) })}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export const NoPositions = ({ text = "Create a liquidity position to earn fees and rewards" }) => (
  <div className={tw("flex flex-1 items-center justify-center text-xs text-v2-text-disabled")}>{text}</div>
);

export const dlmmPositionScene = {
  label: "Opening, claiming from and closing a DLMM position",
  initial: { sol: "", focus: "", shape: "Spot", from: -34, to: 34, scroll: 0, open: false, fees: 0, pnl: 0, busy: "", toast: null, wallet: WALLET },
  steps: [
    {
      title: "Enter Amount",
      caption: "Type the amount of one token. Auto-Fill works out the other from the pool price.",
      actions: [{ cam: "all", wait: 900 }, { cam: "amounts", wait: 700 }, { to: "sol", click: true, set: { focus: "sol" }, wait: 300 }, { type: ["sol", "2.00"], wait: 1300 }, { set: { focus: "" } }],
    },
    {
      title: "Choose Strategy",
      caption: "Spot spreads liquidity evenly, Curve stacks it near the price and Bid Ask puts more at the edges.",
      actions: [{ cam: "form", wait: 800 }, { to: "strategy-Curve", click: true, set: { shape: "Curve" }, wait: 1400 }, { to: "strategy-Bid Ask", click: true, set: { shape: "Bid Ask" }, wait: 1400 }, { to: "strategy-Spot", click: true, set: { shape: "Spot" }, wait: 1000 }],
    },
    {
      title: "Set Position Range",
      caption: "Drag either handle, or type a price. Your liquidity earns while the price stays between the two.",
      actions: [{ cam: "range", wait: 500 }, { to: "min-handle", click: true, drag: 72, set: { from: -20 }, wait: 500 }, { to: "max-handle", click: true, drag: -72, set: { to: 20 }, wait: 500 }, { cam: "chart", wait: 1800 }],
    },
    {
      title: "Create Position",
      caption: "Check the cost, then sign in your wallet. Most of it comes back when you close the position.",
      actions: [{ cam: "form", set: { scroll: 190 }, wait: 900 }, { cam: "submit-area", wait: 1300 }, { to: "submit", click: true, set: { busy: "Creating Position..." }, wait: 1300 }, { set: { busy: "", open: true, scroll: 0, sol: "", wallet: ["22.14", "1,120.14"], toast: ["Liquidity added", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] } }, { cam: "bottom", wait: 2000 }],
    },
    {
      title: "Claim Fees",
      caption: "Fees build up while the price is inside your range. Claim them whenever you like.",
      actions: [{ set: { toast: null, fees: 1.84, pnl: 1.84 }, wait: 900 }, { cam: "bottom", wait: 700 }, { to: "claim", click: true, wait: 700 }, { set: { fees: 0, toast: ["Transactions Completed", "Rewards & fees claimed"] }, wait: 2200 }],
    },
    {
      title: "Zap Out",
      caption: "Zap Out closes the position and swaps everything into one token.",
      actions: [{ set: { toast: null } }, { cam: "bottom", wait: 700 }, { to: "zap", click: true, wait: 900 }, { set: { open: false, wallet: ["26.15", "1,120.14"], toast: ["Position Zapped Out and Closed", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] }, wait: 1200 }, { cam: "all", wait: 1800 }],
    },
  ],
  render: (s) => (
    PoolPage({ toast: s.toast, balance: s.wallet[0], tab: "Create Position", scroll: s.scroll, form: PositionForm({ s }), overlay: PriceBand({ from: priceAt(s.from), to: priceAt(s.to) }), bottom: s.open ? PositionsTable({ positions: [{ from: s.from, to: s.to, sol: 2, usdc: 119.86, age: "Just now", pnl: s.pnl, shape: s.shape }], fees: s.fees }) : NoPositions({}) })
  ),
};

export const DlmmPosition = () => Replica({ scene: dlmmPositionScene });
