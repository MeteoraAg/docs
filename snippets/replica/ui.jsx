// Shared parts of the app replicas. Class names inside tw() are the app's own, so markup can be copied from the app.
// After changing them, rebuild the stylesheet: cd .github/replica && npm run build
import { Icon } from "/snippets/replica/icons.jsx";

export const tw = (classes) => classes.replaceAll("mint-", "").replace(/\S+/g, "app-$&"); // Mintlify adds "mint-" to a className it reads first.
export const num = (n, digits = 2) => n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const usd = (n) => `$${num(n)}`;

const ICON_FILES = { SOL: "sol", USDC: "usdc", MET: "met" };

export const Token = ({ t, size = 24 }) =>
  ICON_FILES[t] ? (
    <img src={`/assets/replica/${ICON_FILES[t]}.svg`} alt="" className={tw("shrink-0 rounded-full object-cover")} style={{ width: size, height: size }} />
  ) : (
    <span className={tw("inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-v2-text-primary")} style={{ width: size, height: size, fontSize: size * 0.5, background: "linear-gradient(135deg, #f5bd00, #f54b00 55%, #6e45ff)" }}>{t[0]}</span>
  );

export const Pair = ({ a, b, size = 24, gap = "space-x-1" }) => (
  <div className={tw(`flex items-center ${gap}`)}>{Token({ t: a, size })}{Token({ t: b, size })}</div>
);

// Labels with a dashed underline open a tooltip in the app.
export const Hint = ({ children, className = "", offset = "underline-offset-[3px]" }) => (
  <span className={tw(`underline decoration-dashed ${offset} ${className}`)}>{children}</span>
);

const BUTTON = "inline-flex items-center justify-center whitespace-nowrap shrink-0 [&_svg]:shrink-0 shadow-xs";
const VARIANTS = {
  primary: "bg-v2-accent-400-base text-v2-primary-950",
  disabled: "bg-v2-accent-tint-100 text-v2-accent-tint-300",
  secondary: "bg-v2-accent-tint-200 text-v2-accent-500",
  purple: "bg-v2-primary-tint-200 text-v2-primary-500",
  neutral: "bg-v2-gray-300 text-v2-text-primary",
  outline: "bg-transparent border border-v2-border-secondary text-v2-text-secondary",
  success: "bg-v2-success-opacity3 text-v2-success-primary",
  successOutline: "bg-transparent border border-v2-success-primary text-v2-success-primary",
  negative: "bg-v2-danger-opacity2 text-v2-danger-primary",
};
const SIZES = { sm: "px-3 py-1.5 font-normal rounded-md gap-1.5 text-xsm", md: "px-[0.625rem] py-2.5 rounded-lg gap-2 text-sm font-medium", icon: "size-7 !p-1.5 rounded-md" };

export const Button = ({ id, variant = "primary", size = "md", className = "", children }) => (
  <div data-r={id} className={tw(`${BUTTON} ${VARIANTS[variant]} ${SIZES[size]} ${className}`)}>{children}</div>
);

export const Toggle = ({ id, on }) => (
  <div data-r={id} className={tw(`flex items-center rounded-full relative w-7 h-[15px] ${on ? "bg-primary" : "bg-v2-gray-400"}`)}>
    <div className={`${tw("rounded-full absolute bg-white top-1/2 -translate-y-1/2 h-3 w-3")} replica-move`} style={{ left: on ? 14 : 2 }} />
  </div>
);

// Tabs with an underline. The underline is drawn on the active tab, where the app slides one along.
export const Tabs = ({ id = "tab", tabs, value, className = "gap-6 px-4", tab = "pt-2 pb-2" }) => (
  <div className={tw(`relative flex w-full items-center ${className}`)}>
    {tabs.map((t) => (
      <div key={t} data-r={`${id}-${t}`} className={tw(`relative flex items-center gap-2 whitespace-nowrap text-sm font-semibold ${tab} ${t === value ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>
        {t}
        {t === value && <span className={tw("absolute inset-x-0 bottom-0 h-0.5 bg-primary")} />}
      </div>
    ))}
  </div>
);

// The app's sliding button group.
export const Segmented = ({ id, options, value, icons, height = "h-8", className = "" }) => (
  <div className={tw(`bg-v2-base-3 p-1 whitespace-nowrap rounded-lg text-xsm font-medium ${className}`)}>
    <div className={tw("relative flex w-full items-center")}>
      <div className={`${tw("absolute inset-y-0 bg-v2-gray-300")} replica-move`} style={{ width: `calc(${100 / options.length}% - 2.5px)`, left: `calc(${(100 / options.length) * options.indexOf(value)}% + 1.25px)`, borderRadius: 4 }} />
      {options.map((o) => (
        <div key={o} data-r={`${id}-${o}`} className={tw(`relative z-10 flex flex-[1_0_0] min-w-0 items-center justify-center gap-1.5 px-3 py-2 ${height} ${o === value ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>
          {icons?.(o, o === value)}
          {o}
        </div>
      ))}
    </div>
  </div>
);

const SHAPES = { Spot: [12, 12, 12, 12, 12, 12, 12], Curve: [5, 8, 10, 12, 10, 8, 5], "Bid Ask": [12, 8, 5, 3, 5, 8, 12] };

export const StrategyIcon = ({ shape, on }) => (
  <svg width="24" height="12" viewBox="0 0 24 12">
    {SHAPES[shape].map((h, i) => <rect key={i} x={i * 3.6133} y={12 - h} width="2.3175" height={h} rx="1.15875" fill={!on ? "#434562" : i < 4 ? "#06AED4" : "#5C3AD4"} />)}
  </svg>
);

// One token amount, with the wallet balance and quick percentages under it.
export const AmountField = ({ id, t, value, worth = 0, balance = "0", active }) => (
  <div data-r={id} className={tw(`flex flex-col overflow-hidden rounded-lg border ${active ? "bg-v2-base-3 border-v2-primary-500" : "bg-v2-base-1 border-v2-border-secondary"}`)}>
    <div className={tw("flex items-center gap-2 px-3 py-1.5")}>
      {Token({ t })}
      <span className={tw("min-w-0 truncate text-[15px] font-semibold leading-5 text-v2-text-primary")}>{t}</span>
      <div className={tw("flex min-w-0 flex-1 flex-col items-end gap-0.5")}>
        <span className={tw(`h-5 text-[15px] font-semibold leading-5 ${value ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{value || "0.00"}</span>
        <span className={tw("text-[11px] font-medium leading-none text-v2-text-tertiary")}>{usd(worth)}</span>
      </div>
    </div>
    <div className={tw("h-px bg-v2-border-secondary")} />
    <div className={tw(`flex w-full items-center justify-between gap-3 px-3 py-1 text-xs font-medium text-v2-text-secondary ${active ? "bg-v2-base-1" : ""}`)}>
      <div className={tw("flex items-center gap-1.5")}>{Icon({ n: "wallet", w: 12 })}{balance}</div>
      <div className={tw("flex shrink-0 items-center gap-1")}>
        {["25%", "50%"].map((p) => <span key={p} data-r={`${id}-${p}`} className={tw("inline-flex h-5 items-center justify-center px-1.5 leading-4 tabular-nums")}>{p}</span>)}
        <span className={tw("ml-1 flex size-5 items-center justify-center")}>{Icon({ n: "pencil", w: 12 })}</span>
      </div>
    </div>
  </div>
);

// A price with its distance from the pool price and one-step buttons.
export const PriceField = ({ id, label, value, percent, active }) => (
  <div data-r={id} className={tw("flex flex-col space-y-1.5")}>
    <span className={tw("ml-0.5 font-medium text-xs text-v2-text-secondary")}>{label}</span>
    <div className={tw(`flex h-10 flex-row items-stretch overflow-hidden rounded-lg border bg-v2-base-1 text-xsm font-medium text-v2-text-primary ${active ? "border-v2-primary-500" : "border-v2-border-secondary"}`)}>
      <div className={tw("flex flex-1 items-center px-3")}>{value}</div>
      <div className={tw("w-px bg-v2-border-secondary")} />
      <div className={tw("flex flex-[0.6] min-w-[60px] items-center px-3")}>{percent}</div>
      <div className={tw("flex flex-col border-l border-v2-border-secondary text-sm font-semibold leading-none text-v2-text-secondary")}>
        <span data-r={`${id}-up`} className={tw("flex flex-1 items-center border-b border-v2-border-secondary px-1.5")}>+</span>
        <span data-r={`${id}-down`} className={tw("flex flex-1 items-center px-1.5")}>–</span>
      </div>
    </div>
  </div>
);

export const Divider = ({ className = "mt-4 mb-4" }) => <div className={tw(`h-px bg-v2-border-secondary ${className}`)} />;

export const Line = ({ id, label, children, hint }) => (
  <div data-r={id} className={tw("flex items-center justify-between gap-2.5 text-xs")}>
    {hint ? Hint({ className: "text-v2-text-secondary", children: label }) : <span className={tw("text-v2-text-secondary")}>{label}</span>}
    <span className={tw("text-right text-v2-text-primary")}>{children}</span>
  </div>
);

export const Toast = ({ title, text }) => (
  <div data-r="toast" className={`${tw("absolute left-[15px] bottom-[56px] z-50 flex w-[325px] items-start gap-2.5 rounded-xl border border-v2-border-primary bg-v2-base-1 px-3 py-2.5 shadow-lg")} replica-in`}>
    <span className={tw("mt-[3px] shrink-0 text-v2-success-primary")}>{Icon({ n: "success" })}</span>
    <div className={tw("min-w-0 flex-1")}>
      <p className={tw("text-sm font-medium text-v2-text-primary")}>{title}</p>
      <p className={tw("mt-0.5 text-xs text-v2-text-secondary")}>{text}</p>
    </div>
    <span className={tw("shrink-0 text-v2-text-secondary")}>{Icon({ n: "x" })}</span>
  </div>
);

export const Dialog = ({ id = "dialog", width = 520, title, children }) => (
  <div className={`${tw("absolute inset-0 z-40 flex items-center justify-center bg-black/80")} replica-in`}>
    <div data-r={id} className={tw("flex flex-col overflow-hidden rounded-xl border border-v2-border-secondary bg-v2-base-0")} style={{ width }}>
      <div className={tw("flex items-center justify-between border-b border-v2-border-secondary px-4 py-3")}>
        <span className={tw("text-base font-semibold text-v2-text-primary")}>{title}</span>
        <span className={tw("text-v2-text-secondary")}>{Icon({ n: "x", w: 20 })}</span>
      </div>
      {children}
    </div>
  </div>
);

const NAV = "whitespace-nowrap text-sm font-medium flex px-2.5 py-2.5 justify-center items-center gap-1";

// The header, footer and toast that surround every page.
export const App = ({ page, toast, dialog, balance = "24.16", swapOpen, children }) => (
  <div className={tw("relative flex h-full flex-col bg-v2-base-3 text-v2-text-primary")}>
    <div className={tw("absolute inset-x-0 top-0 h-[320px] bg-cover")} style={{ backgroundImage: "url(/assets/replica/header.svg)" }} />
    <div className={tw("relative flex h-[50px] shrink-0 items-center justify-between gap-4 py-2 pl-5 pr-4")}>
      <div className={tw("flex shrink-0 items-center gap-[30px]")}>
        <div className={tw("flex items-center gap-2")}>
          <img src="/assets/replica/logo.svg" alt="" className={tw("h-[22px] w-[22px]")} />
          <span className={tw("text-base font-semibold text-v2-text-primary")}>Meteora</span>
        </div>
        <div className={tw("flex items-center")}>
          {["Discover", "Exchange", "Portfolio", "Create", "Referral"].map((p) => (
            <div key={p} data-r={`nav-${p}`} className={tw(`${NAV} ${p === page ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>
              <span className={tw("inline-flex items-center gap-2")}>
                {p}
                {p === "Exchange" && (
                  <span className={tw("inline-flex shrink-0 items-center rounded bg-gradient-to-r from-v2-primary-400-base to-v2-accent-400-base p-px")}>
                    <span className={tw("inline-flex items-center justify-center rounded bg-v2-base--1 px-1.5 py-[3px]")}>
                      <span className={tw("bg-gradient-to-r from-v2-primary-400-base to-v2-accent-400-base bg-clip-text text-[10px] font-semibold leading-[10px] text-transparent")}>NEW</span>
                    </span>
                  </span>
                )}
              </span>
            </div>
          ))}
          <div className={tw(`${NAV} text-v2-text-tertiary`)}>More<span className={tw("opacity-80")}>{Icon({ n: "chevronDown" })}</span></div>
        </div>
      </div>
      <div className={tw("flex min-w-0 flex-1 items-center justify-end gap-2")}>
        <div data-r="search" className={tw("relative flex h-9 w-[360px] items-center gap-1.5 rounded-full border border-v2-border-secondary pl-2 pr-3")}>
          <span className={tw("text-v2-text-tertiary")}>{Icon({ n: "search", w: 20 })}</span>
          <span className={tw("truncate text-[13px] leading-4 text-v2-text-tertiary")}>Search by token, CA, or pool address</span>
          <span className={tw("absolute right-[9px] top-1/2 flex -translate-y-1/2 items-center rounded bg-v2-base-2 px-1 py-0.5 text-[13px] font-semibold leading-4 text-v2-text-secondary")}>/</span>
        </div>
        <span data-r="settings" className={tw("flex h-10 w-10 items-center justify-center text-v2-text-tertiary")}>{Icon({ n: "gear", w: 20 })}</span>
        <span data-r="bell" className={tw("flex h-10 w-10 items-center justify-center text-v2-text-tertiary")}>{Icon({ n: "bell", w: 24 })}</span>
        <div data-r="campaigns" className={tw("inline-flex shrink-0 items-center gap-2 rounded-lg bg-v2-primary-tint-200 px-3 py-2 text-[13px] font-semibold leading-4 text-v2-primary-600")}>{Icon({ n: "campaigns", w: 14 })}Campaigns</div>
        <div className={tw("flex h-8 shrink-0 items-center gap-2 rounded-lg bg-v2-base-1 p-1.5")}>
          <span className={tw("h-5 w-5 rounded-full")} style={{ background: "linear-gradient(135deg, #8664ff, #452ba1)" }} />
          <div className={tw("flex flex-col gap-0.5")}>
            <div className={tw("flex items-center gap-[5px] whitespace-nowrap text-xs font-semibold leading-none text-v2-text-primary")}>{balance} SOL<span className={tw("text-v2-text-tertiary")}>{Icon({ n: "eye", w: 13 })}</span></div>
            <div className={tw("text-[9px] font-normal leading-[7px] text-v2-text-secondary")}>7xKp...9fQa</div>
          </div>
          <span className={tw("text-v2-text-tertiary")}>{Icon({ n: "chevronDown" })}</span>
        </div>
      </div>
    </div>
    <div className={tw("relative min-h-0 flex-1")}>{children}</div>
    <div className={tw("relative z-30 flex h-[33px] shrink-0 items-stretch border-t border-v2-border-tertiary bg-v2-base-0 text-xs leading-4")}>
      <div data-r="footer-swap" className={tw("flex items-center gap-1 border-r border-v2-border-tertiary px-3 text-v2-text-primary")}>{swapOpen ? <>{Icon({ n: "chevronDown", w: 16 })}Close</> : <><img src="/assets/replica/jupiter.svg" alt="" className={tw("h-4 w-4 rounded-full")} />Swap</>}</div>
      <div className={tw("flex-1")} />
      <div className={tw("flex items-center gap-1 border-l border-v2-border-tertiary px-2.5")}>
        <div className={tw("flex size-4 items-end gap-[2px] px-[3px] pb-[3px]")}>{[6, 8, 10].map((h) => <span key={h} className={tw("w-[2px] rounded-full bg-v2-success-primary shadow-[0_0_4px_rgba(36,201,141,0.8)]")} style={{ height: h }} />)}</div>
        <span className={tw("text-v2-text-secondary")}>RPC:</span><span className={tw("text-v2-text-primary")}>Triton RPC Pool 1 (68ms)</span>
      </div>
      <div className={tw("flex items-center gap-1 border-l border-v2-border-tertiary px-3")}><span className={tw("text-v2-text-secondary")}>{Icon({ n: "gauge" })}</span><span className={tw("text-v2-text-secondary")}>Priority:</span><span className={tw("text-v2-text-primary")}>Ultra</span></div>
    </div>
    {dialog}
    {toast && Toast({ title: toast[0], text: toast[1] })}
  </div>
);
