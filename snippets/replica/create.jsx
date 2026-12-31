// Creating a pool with Quick Create and launching a token.
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { AmountField, App, Button, Token, num, tw } from "/snippets/replica/ui.jsx";

const SOL_USD = 59.93;
const WALLET = "7xKp...9fQa";
const AIRDROP = "If you plan to have a token airdrop, make sure tokens are distributed only after the Trading Start Time. Any user who gets the token airdrop can immediately create their own pool and markets, so they may add liquidity at an unsuitable price range and impact your launch.";

const Svg = ({ box = "0 0 24 24", w = 16, stroke = 2, children }) => (
  <svg width={w} height={w} viewBox={box} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={tw("shrink-0")}>{children}</svg>
);
const Down = ({ w = 16, className = "text-v2-text-tertiary" }) => <span className={tw(`flex shrink-0 ${className}`)}><Svg w={w}><path d="m6 9 6 6 6-6" /></Svg></span>;
const Right = ({ w = 16, className = "" }) => <span className={tw(`flex shrink-0 ${className}`)}><Svg w={w}><path d="m9 18 6-6-6-6" /></Svg></span>;
const Swap = () => <Svg><path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" /></Svg>;
const Calendar = () => <Svg><path d="M8 2v4M16 2v4M3 10h18" /><rect width="18" height="18" x="3" y="4" rx="2" /></Svg>;
const Warning = ({ w = 14 }) => <Svg w={w}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4M12 17h.01" /></Svg>;

const POOL_TYPES = {
  dlmm: {
    bg: "bg-v2-accent-400-base",
    box: "0 0 16 16",
    paths: [
      "M2.286 12.254c-.526 0-.953-.371-.953-.828V7.367c0-.457.427-.828.953-.828s.952.371.952.828v4.059c0 .457-.426.828-.952.828Z",
      "M5.143 12.254c-.526 0-.952-.535-.952-1.196V5.195c0-.66.426-1.195.952-1.195s.952.535.952 1.195v5.863c0 .661-.426 1.196-.952 1.196Z",
      "M7.048 4.952a.952.952 0 1 1 1.905 0v1.905a.952.952 0 1 1-1.905 0Zm0 4.444a.952.952 0 1 1 1.905 0v1.905a.952.952 0 1 1-1.905 0Z",
      "M10.857 12.254c-.526 0-.952-.535-.952-1.196V5.195c0-.66.426-1.195.952-1.195s.952.535.952 1.195v5.863c0 .661-.426 1.196-.952 1.196Z",
      "M13.714 12.254c-.526 0-.952-.371-.952-.828V7.367c0-.457.426-.828.952-.828s.953.371.953.828v4.059c0 .457-.427.828-.953.828Z",
    ],
  },
  damm: {
    bg: "bg-v2-primary-400-base",
    box: "0 0 14 14",
    paths: ["M9.969 2.66A13 13 0 0 0 8.569.998c-.204-.199-.548-.012-.49.268.111.548.228 1.272.228 1.919 0 1.202-.788 2.176-1.989 2.176a2.11 2.11 0 0 1-1.954-1.319 3 3 0 0 1-.117-.315c-.065-.245-.385-.321-.525-.105q-.158.237-.298.485a8.2 8.2 0 0 0-1.091 4.06 4.667 4.667 0 0 0 9.334 0c0-2.036-.63-3.926-1.698-5.507ZM6.831 11.083c-1.039 0-1.879-.816-1.879-1.831 0-.945.613-1.61 1.64-1.82.857-.175 1.738-.543 2.35-1.12.164-.154.432-.084.479.132.134.595.204 1.213.204 1.837.006 1.546-1.248 2.8-2.794 2.8Z"],
  },
};

const PoolIcon = ({ type, size = 20 }) => (
  <span className={tw(`flex shrink-0 items-center justify-center overflow-hidden ${POOL_TYPES[type].bg}`)} style={{ width: size, height: size, borderRadius: size * 0.3 }}>
    <svg width={size * 0.62} height={size * 0.62} viewBox={POOL_TYPES[type].box}>{POOL_TYPES[type].paths.map((d) => <path key={d} d={d} fill="white" fillOpacity="0.9" />)}</svg>
  </span>
);

/* Form parts */

const TITLE = "font-semibold text-title";

const Label = ({ children, className = "font-semibold text-v2-text-primary" }) => (
  <span className={tw(`inline-flex w-fit self-start text-sm leading-5 underline decoration-dashed decoration-v2-text-tertiary underline-offset-[3px] ${className}`)}>{children}</span>
);

const Group = ({ id, options, value, auto }) => (
  <div data-r={id} className={tw("w-full rounded-lg bg-v2-base--2 p-1 text-[13px] font-normal")}>
    <div className={tw("flex w-full items-center")}>
      {options.map(([name, icon]) => (
        <div key={name} data-r={`${id}-${name}`} className={tw(`flex h-8 ${auto ? "flex-auto" : "flex-[1_0_0]"} items-center justify-center gap-1.5 px-3 ${name === value ? "bg-v2-gray-300 text-white" : "text-v2-text-tertiary"}`)} style={{ borderRadius: 4 }}>
          {icon && <span className={tw(`flex ${name === value ? "" : "opacity-40 grayscale"}`)}><img src={`/assets/replica/${icon}.svg`} alt="" style={{ width: 18, height: 18 }} /></span>}
          <span className={tw("whitespace-nowrap leading-none")}>{name}</span>
        </div>
      ))}
    </div>
  </div>
);

const Field = ({ id, label, className, children }) => (
  <div data-r={id} className={tw("flex w-full flex-col items-start gap-2")}><Label className={className}>{label}</Label>{children}</div>
);

const Slider = ({ id, label, pct, value, hint, labelClass }) => (
  <Field id={id} label={label} className={labelClass}>
    <div className={tw("flex h-9 w-full items-center overflow-hidden rounded-lg border border-v2-border-secondary bg-v2-base-1")}>
      <div className={tw("flex h-full min-w-0 flex-1 items-center border-r border-v2-border-secondary px-3")}>
        <span className={tw("relative h-2.5 w-full rounded bg-v2-base-0")}>
          <span className={tw("absolute h-full rounded bg-v2-primary-300")} style={{ width: `${pct}%` }} />
          <span className={tw("absolute -top-[3px] size-4 rounded-full bg-v2-text-primary")} style={{ left: `calc(${pct}% - ${(pct * 16) / 100}px)` }} />
        </span>
      </div>
      <div className={tw("flex h-full w-[70px] shrink-0 items-center justify-center text-[13px] text-v2-text-primary")}>{value}</div>
    </div>
    {hint && <p className={tw("m-0 text-xs font-normal leading-4 text-v2-text-disabled")}>{hint}</p>}
  </Field>
);

const TokenSelect = ({ id, t, mint, size = "text-[13px]" }) => (
  <div data-r={id} className={tw("flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-v2-border-secondary bg-v2-base-1 px-3")}>
    {t ? (
      <div className={tw("flex min-w-0 items-center gap-2")}>
        <Token t={t} size={20} />
        <span className={tw(`${size} font-normal leading-5 text-v2-text-primary`)}>{t}</span>
        <span className={tw("text-xs font-normal leading-4 text-v2-text-secondary")}>{mint}</span>
      </div>
    ) : <span className={tw(`${size} font-normal leading-5 text-v2-text-secondary`)}>Select token</span>}
    <Down />
  </div>
);

const QUOTES = [["SOL", "sol"], ["USDC", "usdc"], ["USDT", "usdt"], ["JupUSD"]];
const QuoteIcon = ({ t, file, size }) => (file ? <img src={`/assets/replica/${file}.svg`} alt="" className={tw("rounded-full")} style={{ width: size, height: size }} /> : <Token t={t} size={size} />);

const Price = ({ id, value, market, edited, compact }) => {
  const text = compact ? "text-[13px]" : "text-sm";
  return (
    <div data-r={id} className={tw("flex flex-col gap-1")}>
      <div className={tw("flex flex-wrap items-center gap-2")}>
        <Label className="font-normal text-v2-text-primary">Initial Price</Label>
        {edited && <span className={tw("inline-flex items-center gap-1 rounded-md bg-v2-warning-opacity1 px-1.5 py-0.5 text-xs font-medium leading-4 text-v2-warning-primary")}><Warning />Please verify price before using</span>}
      </div>
      <div className={tw("flex flex-col gap-1.5")}>
        <div data-r={`${id}-input`} className={tw(`flex overflow-hidden rounded-lg border border-v2-border-secondary bg-v2-base-1 ${compact ? "h-9" : "h-10"}`)}>
          <div className={tw("flex min-w-0 flex-1 items-center gap-2 px-3")}>
            <span className={tw(`min-w-0 flex-1 ${text} leading-5 ${value ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{value || "0.00"}</span>
            <span className={tw(`inline-flex items-center gap-2 ${text} leading-5 text-v2-text-secondary`)}>SOL/NOVA<Swap /></span>
          </div>
          <div className={tw(`flex min-w-[76px] shrink-0 items-center justify-end border-l border-v2-border-secondary px-3 tabular-nums ${text} leading-5 text-v2-text-secondary`)}>{value && Number(value) ? `$${(Number(value) * SOL_USD).toFixed(5)}` : "$0.00"}</div>
        </div>
        <div className={tw("flex items-center gap-x-1 text-xs leading-4")}>
          <span className={tw("font-normal text-v2-text-secondary underline decoration-dashed decoration-v2-text-tertiary underline-offset-[3px]")}>Market Price:</span>
          {market ? <span className={tw("font-medium text-v2-text-primary")}>{market} SOL/NOVA <span className={tw("font-normal text-v2-text-tertiary")}>(${(Number(market) * SOL_USD).toFixed(5)})</span></span> : <span className={tw("font-medium text-v2-text-tertiary")}>-</span>}
        </div>
      </div>
    </div>
  );
};

const Check = ({ on }) => (
  <span className={tw(`flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border shadow-xs ${on ? "border-v2-accent-400-base bg-v2-accent-400-base text-v2-text-primary" : "border-v2-border-primary"}`)}>{on && <Icon n="check" w={14} />}</span>
);

const Scroll = ({ y, className, children }) => (
  <div className={tw("min-h-0 flex-1 overflow-hidden")}><div className={`${tw(className)} replica-move`} style={{ transform: `translateY(-${y}px)` }}>{children}</div></div>
);

/* Review and success */

const Row = ({ id, label, children }) => (
  <div data-r={id} className={tw("flex min-w-0 items-center justify-between gap-3")}>
    <span className={tw("text-[13px] font-normal leading-4 text-v2-text-secondary")}>{label}</span>
    <span className={tw("flex items-center justify-end gap-1.5 text-right text-[13px] font-normal leading-4 text-v2-text-primary")}>{children}</span>
  </div>
);
const Muted = ({ children }) => <span className={tw("text-v2-text-tertiary")}>{children}</span>;
const Rule = () => <div className={tw("h-px w-full shrink-0 bg-v2-border-tertiary")} />;
const Pair = () => <Row label="Pair"><Token t="NOVA" size={16} /><Token t="SOL" size={16} />NOVA-SOL</Row>;
const Mode = ({ label = "Fee Collection Mode", icon, children }) => <Row label={label}><img src={`/assets/replica/${icon}.svg`} alt="" style={{ width: 14, height: 14 }} />{children}</Row>;
const YesNo = ({ label, yes }) => (
  <Row label={label}><span className={tw(yes ? "flex text-v2-success-primary" : "flex text-v2-danger-primary")}><Icon n={yes ? "check" : "x"} w={yes ? 14 : 16} /></span>{yes ? "Yes" : "No"}</Row>
);
const Cost = ({ total, refunded, rest }) => (
  <div data-r="cost" className={tw("flex flex-col gap-2.5")}>
    <div className={tw("flex items-center justify-between gap-3")}>
      <span className={tw("text-[13px] font-semibold leading-4 text-v2-text-primary")}>Pool Creation Cost</span>
      <span className={tw("flex items-center gap-1 text-[13px] leading-4 text-v2-text-primary")}>{total} SOL<Down className="text-v2-text-secondary" /></span>
    </div>
    {refunded && <Row label="Refunded When Accounts Are Closed">{refunded} SOL</Row>}
    {rest && <Row label="Non-Refundable Amount"><span className={tw("flex items-center gap-1 text-warning")}><Warning />{rest} SOL</span></Row>}
  </div>
);

const Close = () => <span className={tw("flex text-v2-text-tertiary")}><Icon n="x" w={22} /></span>;

const Head = ({ title, large }) => (
  <div className={tw(`flex shrink-0 items-center justify-between border-b ${large ? "border-v2-border-tertiary bg-v2-base-0 px-4 py-3" : "border-v2-border-secondary bg-v2-base-1 px-3 py-2.5"}`)}>
    <span className={tw(large ? "text-lg font-semibold leading-7 text-v2-text-primary" : "text-[15px] font-medium leading-none text-v2-text-primary")}>{title}</span>
    <Close />
  </div>
);

const Foot = ({ back = "Cancel", action, variant = "primary", tight }) => (
  <div className={tw(`flex shrink-0 gap-3 px-3 pb-3 ${tight ? "pt-1" : "border-t border-v2-border-tertiary pt-3"}`)}>
    <Button id="back" variant="neutral" className="flex-1">{back}</Button>
    <Button id="confirm" variant={variant} className="flex-1">{action}</Button>
  </div>
);

const Modal = ({ top, height, children }) => (
  <div className={`${tw("absolute inset-0 z-40 bg-black/80")} replica-in`}>
    <div data-r="dialog" className={tw("absolute flex flex-col overflow-hidden rounded-2xl border border-v2-border-tertiary bg-v2-base-0")} style={{ left: 445, width: 550, top, height }}>{children}</div>
  </div>
);

const Success = ({ type }) => (
  <>
    <Head title="Pool Creation Success" />
    <div data-r="success" className={tw("flex w-full flex-col gap-6 px-3 pb-3 pt-5")}>
      <div className={tw("flex flex-col items-center")}>
        <div className={tw("mb-4 flex size-16 items-center justify-center rounded-full bg-v2-success-opacity1")}>
          <div className={tw("flex size-10 items-center justify-center rounded-full bg-v2-success-primary text-v2-base-0")}><Svg w={22} stroke={3}><path d="M20 6 9 17l-5-5" /></Svg></div>
        </div>
        <span className={tw("text-lg font-semibold leading-7 text-v2-text-primary")}>Pool Created</span>
      </div>
      <div className={tw("flex h-10 items-center justify-between gap-3 rounded-lg bg-v2-base--1 px-4 text-xsm leading-4")}>
        <span className={tw("text-v2-text-secondary")}>Pool Link</span>
        <span className={tw("flex items-center gap-1 text-v2-text-primary")}>https://www.meteora.ag/{type}/8mQz...tR4w<span className={tw("flex text-v2-text-secondary")}><Svg w={12}><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.100 0-2-.900-2-2V4c0-1.100.900-2 2-2h10c1.100 0 2 .900 2 2" /></Svg></span></span>
      </div>
      <Button id="go" className="w-full">Go to Pool<Right /></Button>
    </div>
  </>
);

/* Create page */

const CARDS = [
  { type: "dlmm", name: "DLMM", tags: ["Zero Slippage Bins", "Dynamic Fees", "Concentrated Liquidity"], text: "Place liquidity only where you want a market, and earn whenever trades pass through those prices." },
  { type: "damm", name: "DAMM V2", tags: ["Constant Product", "Compound Liquidity", "Lock Liquidity"], text: "Cover one price range or the full market. Fees you earn stay in the position and keep working." },
];
const LAUNCH = [
  ["dlmm", "DLMM Launch Pool", "Shape the price curve across bins and set a trading start time."],
  ["damm", "DAMM V2 Launch Pool", "Anti-sniper protection with fees that start high and taper off."],
];

const CreatePage = () => (
  <div className={tw("relative h-full")}>
    <div className={tw("absolute inset-x-0 -top-14 h-[402px] bg-top bg-no-repeat")} style={{ backgroundImage: "url(/assets/replica/create-bg.png)", backgroundSize: "100% auto" }} />
    <div className={tw("relative flex flex-col items-center gap-10 px-4 pt-6")}>
      <div className={tw("flex flex-col items-center text-center")}>
        <span className={tw("bg-gradient-to-r from-v2-primary-400-base via-v2-accent-400-base to-v2-accent-500 bg-clip-text text-lg font-medium leading-7 text-transparent")}>Create a Liquidity Pool</span>
        <div className={tw("mt-3 text-3xl font-semibold text-v2-text-primary")}>Capital efficient markets<br />your token deserves</div>
      </div>
      <div className={tw("flex w-[1248px] flex-col gap-12")}>
        <div data-r="cards" className={tw("grid grid-cols-2 gap-3")}>
          {CARDS.map((c) => (
            <div key={c.name} data-r={`card-${c.type}`} className={tw("relative flex min-w-0 flex-col gap-4 rounded-xl border border-v2-border-secondary bg-v2-base-0 p-4")}>
              <div className={tw("flex flex-col gap-2.5")}>
                <div className={tw("flex h-5 items-start justify-between")}>
                  <div className={tw("flex h-5 items-center gap-2.5")}><PoolIcon type={c.type} /><span className={tw("text-base font-semibold leading-5 text-v2-text-primary")}>{c.name}</span></div>
                  <span className={tw("-mt-1 flex size-7 items-center justify-center rounded-md border border-v2-border-secondary text-v2-text-secondary")}><Icon n="book" w={14} /></span>
                </div>
                <div className={tw("flex gap-1")}>{c.tags.map((t) => <span key={t} className={tw("flex h-6 items-center rounded-full bg-v2-base-1 px-2 text-xxs font-medium text-v2-text-secondary")}>{t}</span>)}</div>
                <p className={tw("m-0 text-[13px] font-normal leading-5 text-v2-text-secondary")}>{c.text}</p>
              </div>
              <div className={tw("mt-auto flex items-center gap-0.5 self-end text-sm font-medium text-v2-accent-500")}>Create pool<Right /></div>
            </div>
          ))}
        </div>
        <div className={tw("flex flex-col gap-4")}>
          <div className={tw("flex flex-col gap-1")}>
            <span className={tw("text-lg font-semibold leading-7 text-v2-text-primary")}>Launching a new token?</span>
            <span className={tw("text-sm font-normal leading-5 text-v2-text-secondary")}>Use a launch pool to seed liquidity and control how trading opens.</span>
          </div>
          <div className={tw("grid grid-cols-2 gap-3")}>
            {LAUNCH.map(([type, name, text]) => (
              <div key={name} className={tw("flex items-center gap-3 rounded-xl border border-v2-border-secondary bg-v2-base-0 p-4")}>
                <div className={tw("flex min-w-0 flex-1 items-start gap-2.5")}>
                  <PoolIcon type={type} />
                  <div><div className={tw("text-base font-semibold leading-5 text-v2-text-primary")}>{name}</div><div className={tw("mt-0.5 text-xs font-normal leading-4 text-v2-text-secondary")}>{text}</div></div>
                </div>
                <Right className="text-v2-text-tertiary" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* Quick Create */

const PRESETS = [["Stable", "0.01", 1], ["Print", "0.2", 20], ["Volatile", "1", 80], ["Trench", "1", 100], ["Degen", "2", 100]];

const PresetPair = ([, fee, step]) => (
  <span className={tw("inline-flex items-baseline gap-1.5 text-[13px] font-normal leading-4")}>
    <Muted>Base Fee:</Muted><span className={tw("font-medium text-v2-text-primary")}>{fee}%</span><Muted>·</Muted><Muted>Bin Step:</Muted><span className={tw("font-medium text-v2-text-primary")}>{step}</span>
  </span>
);

const Disclosure = ({ title, text, off }) => (
  <div className={tw(`flex w-full items-center gap-3 px-3 pb-4 ${off ? "opacity-50" : ""}`)}>
    <span className={tw("flex flex-1 flex-col gap-0.5")}>
      <span className={tw("text-sm font-normal leading-5 text-v2-text-primary")}>{title}</span>
      <span className={tw("text-xs leading-4 text-v2-text-secondary")}>{text}</span>
    </span>
    <Down className="text-v2-text-secondary" />
  </div>
);

const Locked = ({ locked, children }) => (
  <div className={tw("relative mt-4")}>
    <div className={tw(locked ? "opacity-10 blur-[1.75px]" : "")}>{children}</div>
    {locked && <div className={tw("absolute inset-0 flex items-center justify-center")}><span className={tw("rounded-2xl bg-v2-base-1 px-3 py-1 text-[13px] leading-5 text-v2-text-secondary")}>Select a Token Pair</span></div>}
  </div>
);

const Toggle = ({ type }) => (
  <div className={tw("px-3 pb-3 pt-3")}>
    <div data-r="pool-toggle" className={tw("flex w-full rounded-lg bg-v2-base--2 p-1 text-sm font-normal")}>
      {[["dlmm", "DLMM"], ["damm", "DAMM V2"]].map(([key, name]) => (
        <div key={key} data-r={`toggle-${key}`} className={tw(`flex h-8 flex-1 items-center justify-center gap-1.5 ${key === type ? "bg-v2-gray-300 text-v2-text-primary" : "text-v2-text-tertiary"}`)} style={{ borderRadius: 4 }}><PoolIcon type={key} size={16} />{name}</div>
      ))}
    </div>
  </div>
);

const Chips = ({ value }) => (
  <div className={tw("ml-auto flex items-center gap-0.5")}>
    {QUOTES.map(([t, file]) => (
      <span key={t} className={tw(`flex h-5 items-center gap-1 rounded-full border py-0 pl-0.5 pr-1.5 text-[11px] font-medium leading-none ${t === value ? "border-v2-primary-tint-400 bg-v2-primary-tint-200 text-v2-text-primary" : "border-v2-border-secondary text-v2-text-secondary"}`)}><QuoteIcon t={t} file={file} size={14} />{t}</span>
    ))}
  </div>
);

const Title = ({ children }) => <span className={tw("shrink-0 text-sm font-normal leading-5 text-title")}>{children}</span>;

const QuickDlmm = ({ s }) => (
  <>
    <div data-r="tokens" className={tw("flex flex-col gap-4 px-3")}>
      <div className={tw("flex flex-col gap-1")}><Title>Base Token</Title><TokenSelect id="base" t={s.base} mint="NoVa...7xq2" /></div>
      <div className={tw("flex flex-col gap-1.5")}>
        <div className={tw("flex items-end gap-3")}><Title>Quote Token</Title><Chips value="SOL" /></div>
        <TokenSelect id="quote" t="SOL" mint="So11...1112" />
      </div>
    </div>
    <Locked locked={!s.base}>
      <div data-r="fee-preset" className={tw("relative z-10 flex flex-col gap-1 px-3")}>
        <div className={tw("flex items-center justify-between gap-3")}>
          <span className={tw("text-sm font-normal leading-5 text-v2-text-primary")}>Fee Preset</span>
          <span className={tw("text-[13px] font-normal text-v2-text-secondary")}>Edit Presets</span>
        </div>
        <div data-r="preset" className={tw("flex min-h-9 items-center justify-between gap-2 rounded-lg border border-v2-border-secondary bg-v2-base-1 px-3 py-1.5 text-[13px]")}>
          <span className={tw("flex items-baseline gap-1.5")}><span className={tw("text-v2-text-primary")}>{PRESETS[s.preset][0]}</span><Muted>·</Muted>{PresetPair(PRESETS[s.preset])}</span>
          <Down w={14} />
        </div>
        {s.menu && (
          <div data-r="preset-menu" className={`${tw("absolute left-3 right-3 top-full z-50 mt-1 rounded-xl border border-v2-border-secondary bg-v2-base-1 p-1 shadow-2xl shadow-black")} replica-in`}>
            {PRESETS.map((p, i) => (
              <div key={p[0]} data-r={`preset-${p[0]}`} className={tw(`flex min-h-8 items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-v2-text-primary ${i === s.preset ? "bg-white/[0.06]" : ""}`)}>
                <span className={tw("flex flex-1 items-baseline gap-x-1.5")}>{p[0]}<Muted>·</Muted>{PresetPair(p)}</span>
                {i === s.preset && <span className={tw("flex text-v2-accent-500")}><Icon n="check" w={14} /></span>}
              </div>
            ))}
            <div className={tw("flex h-8 items-center rounded-md px-2 text-[13px] text-v2-text-primary")}>Custom</div>
          </div>
        )}
      </div>
      <div className={tw("px-3 pt-4")}><Price id="price" compact value={s.price} market={s.base && "0.000412"} edited={s.edited} /></div>
      <div className={tw("mt-4 border-y border-v2-border-secondary pt-4")}><Disclosure title="Advanced" text="Set fee collection." /></div>
      <div className={tw("pt-4")}><Disclosure title="Add Initial Liquidity" text={s.base ? "Seed the pool so it can be traded right after creation." : "Select both base and quote tokens first."} off={!s.base} /></div>
    </Locked>
  </>
);

const AmountBox = ({ t }) => (
  <div className={tw("flex flex-col overflow-hidden rounded-lg border border-v2-border-secondary bg-v2-base-1")}>
    <div className={tw("flex items-center gap-2 px-3 py-1.5")}>
      {t ? <><Token t={t} size={20} /><span className={tw("text-[13px] leading-5 text-v2-text-primary")}>{t}</span><span className={tw("text-xs text-v2-text-secondary")}>So11...1112</span></> : <span className={tw("text-[13px] leading-5 text-v2-text-secondary")}>Select token</span>}
      <Down w={14} />
      <div className={tw("flex flex-1 flex-col items-end gap-0.5")}><span className={tw("text-[15px] font-semibold leading-5 text-v2-text-tertiary")}>0.00</span><span className={tw("text-[11px] font-medium leading-none text-v2-text-tertiary")}>$0.00</span></div>
    </div>
    <div className={tw("h-px bg-v2-border-secondary")} />
    <div className={tw("flex items-center justify-between px-3 py-1 text-xs font-medium text-v2-text-secondary")}>
      <span className={tw("flex h-5 items-center gap-1.5")}><Icon n="wallet" w={12} />{t ? "24.16" : "—"}</span>
      <span className={tw("flex items-center gap-1")}><span className={tw("px-1.5")}>25%</span><span className={tw("px-1.5")}>50%</span><span className={tw("ml-1 flex size-5 items-center justify-center")}><Icon n="pencil" w={12} /></span></span>
    </div>
  </div>
);

const QuickDamm = () => (
  <>
    <div className={tw("flex flex-col gap-4 px-3")}>
      <div className={tw("flex flex-col gap-1")}><Title>Base Token</Title><AmountBox /></div>
      <div className={tw("flex flex-col gap-1.5")}><div className={tw("flex items-end gap-3")}><Title>Quote Token</Title><Chips value="SOL" /></div><AmountBox t="SOL" /></div>
    </div>
    <Locked locked>
      <div className={tw("flex flex-col items-start gap-1 px-3")}>
        <Label className="font-normal text-v2-text-primary">Fee Tier</Label>
        <Group auto options={["0.25%", "0.3%", "1%", "2%", "4%", "6%"].map((t) => [t])} value="1%" />
      </div>
      <div className={tw("px-3 pt-4")}><Price compact /></div>
      <div className={tw("mt-4 border-y border-v2-border-secondary pt-4")}><Disclosure title="Advanced" text="Set the fee schedule, fee collection, start time, and liquidity lock." /></div>
    </Locked>
  </>
);

const QuickReview = ({ s }) => (
  <>
    <Head title="Review DLMM Standard Pool" />
    <div data-r="summary" className={tw("flex flex-col gap-2.5 p-3")}>
      <Pair />
      <Row label="Pool Fee">{PRESETS[s.preset][1]}%</Row>
      <Row label="Bin Step">{PRESETS[s.preset][2]}</Row>
      <Row label="Initial Price">0.00045 SOL/NOVA</Row>
      <Rule />
      <Mode icon="base-quote">Base + Quote</Mode>
      <Rule />
      <YesNo label="Initial Liquidity" />
      <Rule />
      <Cost total="0.012823" />
      <Rule />
      <div data-r="ack" className={tw("flex items-start gap-2 text-[13px] leading-4 text-v2-text-primary")}>
        <span data-r="ack-box" className={tw("flex")}><Check on={s.ack} /></span>
        <span className={tw("flex min-h-5 items-center")}>I understand this price differs from market by 9.22%</span>
      </div>
    </div>
    <Foot back="Back" action={s.busy ? "Creating..." : "Create"} variant={s.ack && !s.busy ? "primary" : "disabled"} />
  </>
);

export const quickCreateScene = {
  label: "Creating a DLMM pool with Quick Create",
  initial: { view: "page", type: "dlmm", base: "", preset: 1, menu: false, price: "", edited: false, ack: false, busy: false, toast: null },
  steps: [
    {
      title: "Choose Pool Type",
      caption: "Pick a pool type on the Create page. Quick Create opens, where you can still switch between DLMM and DAMM V2.",
      actions: [{ cam: "all", wait: 300 }, { cam: "cards", wait: 200 }, { to: "card-dlmm", click: true, set: { view: "form" }, wait: 300 }, { cam: "dialog", wait: 500 }, { to: "toggle-damm", click: true, set: { type: "damm" }, wait: 900 }, { to: "toggle-dlmm", click: true, set: { type: "dlmm" }, wait: 300 }],
    },
    {
      title: "Set Token Pair",
      caption: "Choose your token as the Base Token and SOL as the Quote Token. The rest of the form unlocks.",
      actions: [{ cam: "dialog", wait: 700 }, { to: "base", click: true, set: { base: "NOVA", price: "0.000412" }, wait: 1500 }, { to: "quote", wait: 2000 }],
    },
    {
      title: "Choose Pool Fees",
      caption: "A Fee Preset sets the base fee and the bin step together. Choose Custom to set each one.",
      actions: [{ cam: "fee-preset", wait: 500 }, { to: "preset", click: true, set: { menu: true }, wait: 1800 }, { to: "preset-Volatile", click: true, set: { preset: 2, menu: false }, wait: 1600 }],
    },
    {
      title: "Set Initial Pool Price",
      caption: "The market price fills in when one exists. Check it, or type your own opening price.",
      actions: [{ cam: "price", wait: 1400 }, { to: "price-input", click: true, set: { price: "", edited: true }, wait: 200 }, { type: ["price", "0.00045"], wait: 1600 }, { cam: "dialog", wait: 500 }],
    },
    {
      title: "Review",
      caption: "Review the pool and its cost. If your price is far from the market price, tick the box before you create.",
      actions: [{ to: "confirm", click: true, set: { view: "review" }, wait: 200 }, { cam: "dialog", wait: 1200 }, { to: "ack-box", click: true, set: { ack: true }, wait: 700 }, { to: "confirm", click: true, set: { busy: true }, wait: 1100 }, { set: { view: "done", busy: false, toast: ["NOVA-SOL pool created", "Pool creation confirmed"] }, wait: 2000 }],
    },
  ],
  render: (s) => (
    <div className={tw("relative h-full")}>
      <App page="Create" toast={s.toast}><CreatePage /></App>
      {s.view === "form" && (
        <Modal top={80}>
          <Head title={s.type === "dlmm" ? "Create DLMM Standard Pool" : "Create DAMM V2 Standard Pool"} />
          <Toggle type={s.type} />
          {s.type === "dlmm" ? <QuickDlmm s={s} /> : <QuickDamm />}
          <Foot action="Review" variant={s.base && s.type === "dlmm" ? "primary" : "disabled"} />
        </Modal>
      )}
      {s.view === "review" && <Modal top={80}><QuickReview s={s} /></Modal>}
      {s.view === "done" && <Modal top={80}><Success type="dlmm" /></Modal>}
    </div>
  ),
};

export const QuickCreate = () => <Replica scene={quickCreateScene} />;

/* Launch pages */

const Grip = () => (
  <div className={tw("relative flex w-[6px] items-center justify-center text-v2-text-tertiary")}>
    <span className={tw("absolute flex rotate-90")}><Icon n="dots" w={16} /></span>
  </div>
);

const LaunchPage = ({ title, scroll, form, ready, summary, emptyTitle, preview, previewScroll = 0, action, toast, modal }) => (
  <div className={tw("relative h-full")}>
    <App page="Create" toast={toast}>
      <div className={tw("flex h-full w-full p-1")}>
        <div data-r="panel" className={tw("flex w-[510px] shrink-0 flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
          <div className={tw("flex shrink-0 items-center gap-4 px-3 pb-3 pt-3")}>
            <span className={tw("flex text-v2-text-primary")}><Icon n="chevronLeft" w={24} /></span>
            <span className={tw("text-xl font-semibold leading-[30px] text-v2-text-primary")}>{title}</span>
          </div>
          <Scroll y={scroll} className="flex flex-col gap-6 px-3 pb-3">{form}</Scroll>
          <div className={tw("shrink-0 border-t border-v2-border-tertiary px-3 pb-3 pt-3")}>
            <Button id="submit" variant={action ? "primary" : "disabled"} className="w-full !px-4 !py-3 !font-semibold leading-5">Confirm</Button>
          </div>
        </div>
        <Grip />
        <div data-r="preview" className={tw("flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
          <div className={tw("flex h-14 shrink-0 items-center justify-between gap-3 px-4 py-3")}>
            <span className={tw("text-base font-semibold leading-6 text-v2-text-primary")}>Pool Preview</span>
            {summary}
          </div>
          {ready ? <Scroll y={previewScroll} className="flex flex-col gap-2 px-2 pb-2">{preview}</Scroll> : (
            <div className={tw("flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center")}>
              <img src="/assets/replica/rocket.png" alt="" className={tw("size-24 grayscale")} />
              <div className={tw("flex flex-col gap-1")}>
                <span className={tw("text-base font-semibold leading-7 text-v2-text-primary")}>{emptyTitle}</span>
                <span className={tw("text-sm font-normal leading-6 text-v2-text-secondary")}>Complete your pool setup, and your launch pool preview will appear here.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </App>
    {modal}
  </div>
);

const Section = ({ children }) => (
  <div className={tw("flex w-full flex-col gap-2")}><span className={tw("text-base font-semibold leading-6 text-v2-text-primary")}>{children}</span><div className={tw("h-px w-full bg-v2-border-secondary")} /></div>
);

const Tokens = ({ s }) => (
  <div data-r="tokens" className={tw("flex w-full flex-col gap-4")}>
    <Section>Token Selection</Section>
    <div className={tw("flex flex-col gap-1")}><Title>Base Token</Title><TokenSelect id="base" size="text-sm" t={s.base} mint="NoVa...7xq2" /></div>
    <div className={tw("flex flex-col gap-1")}>
      <Title>Quote Token</Title>
      <TokenSelect id="quote" size="text-sm" t={s.quote} mint="So11...1112" />
      <div className={tw("flex flex-wrap items-center gap-1.5")}>
        {QUOTES.map(([t, file]) => (
          <span key={t} data-r={`chip-${t}`} className={tw(`flex items-center gap-1.5 rounded-full border-[0.5px] py-1 pl-1.5 pr-2.5 text-[13px] font-semibold leading-4 ${t === s.quote ? "border-v2-primary-tint-400 bg-v2-primary-tint-200 text-v2-text-primary" : "border-v2-border-secondary bg-v2-base-1 text-v2-text-secondary"}`)}><QuoteIcon t={t} file={file} size={20} />{t}</span>
        ))}
      </div>
    </div>
  </div>
);

const Config = ({ locked, gap = "gap-4", children }) => (
  <div className={tw("relative flex w-full flex-col")}>
    <div className={tw(`flex w-full flex-col ${gap} ${locked ? "opacity-10 blur-[1.75px]" : ""}`)}><Section>Pool Configuration</Section>{children}</div>
    {locked && <div className={tw("absolute inset-x-0 top-[216px] flex justify-center")}><span className={tw("rounded-2xl bg-v2-base-1 px-3 py-1 text-xs leading-4 text-v2-text-secondary")}>Select tokens to configure pool parameters</span></div>}
  </div>
);

const Airdrop = () => (
  <div className={tw("flex items-start gap-2 rounded-lg bg-v2-warning-opacity1 px-3 py-2.5")}>
    <span className={tw("mt-0.5 flex text-v2-warning-primary")}><Icon n="info" w={16} /></span>
    <p className={tw("m-0 text-xs leading-4 text-v2-warning-primary")}>{AIRDROP}</p>
  </div>
);

const DateButton = ({ id, children }) => (
  <div data-r={id} className={tw("flex h-11 w-full items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4 py-3")}>
    <span className={tw("flex items-center gap-2 text-[13px] leading-4 text-v2-text-primary")}><span className={tw("flex text-v2-text-secondary")}><Calendar /></span>{children}</span>
    <Down className="text-v2-text-secondary" />
  </div>
);

const CostSummary = ({ total, what }) => (
  <div data-r="cost-panel" className={tw("flex w-full items-center justify-between gap-3 rounded-lg border-[0.5px] border-v2-border-tertiary bg-v2-base--1 px-4 py-3")}>
    <div className={tw("flex flex-col gap-0.5")}>
      <span className={tw("text-sm font-semibold leading-5 text-v2-text-primary")}>Pool Creation Cost</span>
      <span className={tw("text-[11px] font-normal leading-4 text-v2-text-disabled")}>SOL spent on rent + transaction fees, excluding {what} liquidity.</span>
    </div>
    <span className={tw("flex items-center gap-2 whitespace-nowrap text-sm font-semibold leading-5 text-warning")}>~{total} SOL<Right w={12} className="text-v2-text-secondary" /></span>
  </div>
);

const Amount = ({ id, label, labelClass = "font-medium text-v2-text-primary", t, value, worth, balance, active }) => (
  <div className={tw("flex flex-col gap-3")}>
    <Label className={labelClass}>{label}</Label>
    {t ? <AmountField id={id} t={t} value={value} worth={worth} balance={balance} active={active} /> : (
      <div className={tw("flex items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 px-3 py-1.5 opacity-60")}>
        <span className={tw("text-[15px] font-semibold leading-5 text-v2-text-primary")}>Select</span>
        <span className={tw("flex flex-col items-end gap-0.5")}><span className={tw("text-[15px] font-semibold leading-5 text-v2-text-tertiary")}>0.00</span><span className={tw("text-[11px] font-medium leading-none text-v2-text-tertiary")}>$0.00</span></span>
      </div>
    )}
  </div>
);

/* DAMM v2 launch */

const Axis = ({ x, y, anchor = "middle", children }) => <text x={x} y={y} textAnchor={anchor} fontSize="11" fontFamily="Inter, system-ui, sans-serif" fill="#6C6C89">{children}</text>;

// Token split across a full range position: all base below the price, more quote as it rises.
const RangeBars = ({ width, height }) => (
  <svg width={width} height={height}>
    {Array.from({ length: 50 }, (_, i) => {
      const x = 0.5 + i / 49;
      const base = Math.sqrt(0.5 / x);
      const quote = Math.sqrt(x / 1.5);
      const h = (height - 34) / 2;
      const split = (h * base) / (base + quote);
      const left = 4 + (i * (width - 8)) / 50;
      return (
        <g key={i}>
          <rect x={left} y={height - 30 - split} width={(width - 8) / 50 - 2} height={split} rx="3" fill="#5C3AD4" />
          <rect x={left} y={height - 30 - h} width={(width - 8) / 50 - 2} height={h - split} rx="3" fill="#06AED4" />
        </g>
      );
    })}
    <line x1="0" x2={width} y1={height - 30} y2={height - 30} stroke="#565676" />
    <line x1={width / 2} x2={width / 2} y1={height / 2 - 40} y2={height - 30} stroke="#fff" strokeWidth="2" strokeDasharray="6 2" />
    <rect x={width / 2 - 68} y="4" width="136" height="36" rx="6" fill="#2A2A3C" />
    <g fontSize="10" fontWeight="500" fill="#F9F9FB" textAnchor="middle"><text x={width / 2} y="19">Initial Price</text><text x={width / 2} y="33">0.00002 SOL/NOVA</text></g>
    <Axis x={4} y={height - 8} anchor="start">∞</Axis>
    <Axis x={width - 4} y={height - 8} anchor="end">∞</Axis>
  </svg>
);

const FeeCurve = ({ width, height, scheduled, duration }) => {
  const x = (i) => 34 + (i * (width - 46)) / 30;
  const y = (fee) => 16 + (1 - fee / (scheduled ? 50 : 2)) * (height - 46);
  const fees = Array.from({ length: 31 }, (_, i) => (scheduled ? 50 * (1 / 50) ** (i / 30) : 1));
  const line = fees.map((f, i) => `${i ? `H${x(i)}V` : `M${x(0)},`}${y(f)}`).join("");
  return (
    <svg width={width} height={height}>
      <path d={`${line}V${height - 30}H${x(0)}Z`} fill="#6E45FF" fillOpacity="0.14" />
      <path d={line} fill="none" stroke="#6E45FF" strokeWidth="2" />
      {(scheduled ? [0, 10, 20, 30, 40, 50] : [0, 0.5, 1, 1.5, 2]).map((f) => <Axis key={f} x={24} y={y(f) + 4} anchor="end">{f}</Axis>)}
      {(!scheduled ? ["0s", "", "", ""] : duration === "300" ? ["0s", "1m 40s", "3m 20s", "5m"] : ["0s", "40m", "1h 20m", "2h"]).map((t, i) => <Axis key={i} x={x(i * 10)} y={height - 8} anchor={i === 0 ? "start" : i === 3 ? "end" : "middle"}>{t}</Axis>)}
    </svg>
  );
};

const ChartCard = ({ id, title, children, className = "text-sm" }) => (
  <div data-r={id} className={tw("shrink-0 overflow-hidden rounded-xl border-[0.5px] border-v2-border-tertiary bg-v2-base--2")}>
    <div className={tw(`px-3 py-2 font-medium text-v2-text-primary ${className}`)}>{title}</div>
    <div className={tw("px-3 pb-2")}>{children}</div>
  </div>
);

const DammForm = ({ s }) => {
  const scheduled = s.mode === "Time Scheduler";
  const base = Number(s.amount.replace(/,/g, "")) || 0;
  const quote = base * 0.00002;
  return (
    <>
      <Tokens s={{ ...s, quote: s.base && "SOL" }} />
      <Config locked={!s.base} gap="gap-5">
        <Price id="price" value={s.price} />
        <div className={tw(`flex flex-col gap-5 ${Number(s.price) ? "" : "opacity-50"}`)}>
          <div data-r="liquidity" className={tw("flex flex-col gap-5")}>
            <Field label="Liquidity Distribution"><Group options={[["Dual-sided"], ["Single-sided"]]} value="Dual-sided" /></Field>
            <Amount id="base-amount" label="Base Token Amount" t={s.base} value={s.amount} worth={quote * SOL_USD} balance="250,000,000" active={s.focus} />
            <Amount id="quote-amount" label="Quote Token Amount" t={s.base && "SOL"} value={quote ? num(quote) : ""} worth={quote * SOL_USD} balance="24.16" />
            <Field label="Fee Collection Mode"><Group auto options={[["Base + Quote", "base-quote"], ["Quote", "quote"], ["Quote + Compounding", "compound"]]} value="Base + Quote" /></Field>
            <div className={tw("grid grid-cols-1 gap-3")}>
              {["Min Price", "Max Price"].map((l) => (
                <div key={l} className={tw("flex flex-col gap-2")}>
                  <span className={tw("flex h-6 items-center text-sm font-medium leading-5 text-v2-text-primary")}>{l}</span>
                  <div className={tw("flex h-12 items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4")}><span className={tw("text-sm font-medium text-v2-text-tertiary")}>Full Range</span><span className={tw("text-xs font-medium text-v2-text-disabled")}>Default</span></div>
                </div>
              ))}
            </div>
          </div>
          <div data-r="fees" className={tw("flex flex-col gap-5")}>
            <Field label="Base Fee Mode"><Group id="mode" options={[["Fixed"], ["Time Scheduler"], ["Market Cap Scheduler"]]} value={s.mode} /></Field>
            {scheduled ? (
              <>
                <Field label="Scheduler Type"><Group id="type" options={[["Linear"], ["Exponential"]]} value="Exponential" /></Field>
                <Slider id="start-fee" label="Starting Fee" labelClass="font-medium text-v2-text-primary" pct={s.startFee === "50%" ? 50.4 : 9.9} value={s.startFee} />
                <Slider id="end-fee" label="Ending Fee" labelClass="font-medium text-v2-text-primary" pct={s.endFee === "1%" ? 13 : 0} value={s.endFee} />
                <div data-r="duration" className={tw("flex flex-col")}>
                  <div className={tw("mb-2 flex items-center justify-between gap-2")}>
                    <Label className="font-medium text-v2-text-primary">Total Duration</Label>
                    <div className={tw("flex items-center p-1")}>
                      {["1MIN", "2MIN", "3MIN", "4MIN", "5MIN", "MAX"].map((p) => <span key={p} data-r={`dur-${p}`} className={tw(`px-2 py-0.5 text-[13px] font-medium leading-4 ${s.duration === { "5MIN": "300", MAX: "7,200" }[p] ? "text-v2-accent-400-base" : "text-v2-text-secondary"}`)}>{p}</span>)}
                    </div>
                  </div>
                  <div className={tw("flex items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4 py-3 text-base text-v2-text-primary")}>{s.duration}<span className={tw("text-sm text-v2-text-tertiary")}>seconds</span></div>
                  <p className={tw("mb-0 mt-2 text-xs leading-4 text-v2-text-tertiary")}>Max duration: 2 hours.</p>
                </div>
              </>
            ) : <Slider label="Base Fee" labelClass="font-medium text-v2-text-primary" pct={13} value="1%" />}
          </div>
          <Field label="Dynamic Fee"><Group options={[["Yes"], ["No"]]} value="No" /></Field>
          <div data-r="start" className={tw("flex flex-col gap-3")}>
            <Field label="Trading Start Time">
              <Group id="when" options={[["Now"], ["Custom"]]} value={s.when} />
              {s.when === "Custom" && <DateButton id="date">Dec 27, 2026 02:00 PM UTC</DateButton>}
            </Field>
            <Airdrop />
          </div>
          <div className={tw("flex items-center gap-2 py-1")}><Check /><span className={tw("text-sm font-medium leading-4 text-v2-text-primary")}>Permanently lock my liquidity</span></div>
          {s.base && <CostSummary total="0.009883" what="deposited" />}
        </div>
      </Config>
    </>
  );
};

const DammCharts = ({ s, width, plain }) => (
  <>
    <ChartCard id="range-chart" title="Price Range"><RangeBars width={width} height={plain ? 150 : 260} /></ChartCard>
    <ChartCard id="fee-chart" title="Fee Visualization" className="text-base"><FeeCurve width={width} height={plain ? 200 : 280} scheduled={s.mode === "Time Scheduler"} duration={s.duration} /></ChartCard>
  </>
);

const LaunchReview = ({ title, action, busy, scroll = 0, children }) => (
  <>
    <Head title={title} large />
    <Scroll y={scroll} className="flex flex-col gap-4 p-4">{children}</Scroll>
    <Foot tight action={busy ? "Creating..." : action} variant={busy ? "disabled" : "primary"} />
  </>
);

export const dammLaunchScene = {
  label: "Launching a token on a DAMM v2 pool",
  initial: { base: "", price: "", amount: "", focus: false, mode: "Fixed", startFee: "10%", endFee: "0.25%", duration: "7,200", when: "Now", scroll: 0, view: "", busy: false, toast: null },
  steps: [
    {
      title: "Set Tokens and Initial Price",
      caption: "Choose your token and a quote token, then set the price trading opens at.",
      actions: [{ cam: "all", wait: 300 }, { cam: "panel", wait: 200 }, { to: "base", click: true, set: { base: "NOVA" }, wait: 300 }, { cam: "price", set: { scroll: 150 }, wait: 700 }, { to: "price-input", click: true, wait: 200 }, { type: ["price", "0.00002"], wait: 1200 }],
    },
    {
      title: "Configure Liquidity Distribution",
      caption: "Enter your token amount. A dual-sided pool pairs it with SOL at your opening price.",
      actions: [{ cam: "panel", set: { scroll: 420 }, wait: 700 }, { to: "base-amount", click: true, set: { focus: true }, wait: 200 }, { type: ["amount", "500,000"], wait: 800 }, { set: { focus: false }, wait: 600 }, { cam: "all", wait: 1500 }],
    },
    {
      title: "Set Pool Fees",
      caption: "Time Scheduler starts with a high fee to discourage snipers and lowers it over the time you set.",
      actions: [{ set: { scroll: 890 }, cam: "panel", wait: 500 }, { to: "mode-Time Scheduler", click: true, set: { mode: "Time Scheduler" }, wait: 500 }, { to: "start-fee", click: true, set: { startFee: "50%" }, wait: 100 }, { to: "end-fee", click: true, set: { endFee: "1%" }, wait: 100 }, { set: { scroll: 1060 }, wait: 700 }, { to: "dur-5MIN", click: true, set: { duration: "300" }, wait: 500 }, { cam: "fee-chart", wait: 900 }],
    },
    {
      title: "Configure Start Time",
      caption: "Trade right away with Now, or choose Custom to open trading at a date and time you set.",
      actions: [{ set: { scroll: 1290 }, cam: "panel", wait: 600 }, { cam: "start", wait: 300 }, { to: "when-Custom", click: true, set: { when: "Custom" }, wait: 2000 }, { to: "when-Now", click: true, set: { when: "Now" }, wait: 1200 }],
    },
    {
      title: "Review",
      caption: "Check the pool, the fees and the cost, then confirm and sign in your wallet.",
      actions: [{ cam: "panel", wait: 500 }, { to: "submit", click: true, set: { view: "review" }, wait: 500 }, { cam: "dialog", wait: 1800 }, { to: "confirm", click: true, set: { busy: true }, wait: 900 }, { set: { view: "done", busy: false, toast: ["NOVA-SOL pool created", "Pool creation confirmed"] }, wait: 1800 }],
    },
  ],
  render: (s) => (
    <LaunchPage
      title="DAMM v2 Launch Pool"
      scroll={s.scroll}
      toast={s.toast}
      form={<DammForm s={s} />}
      action={Boolean(s.amount)}
      ready={Boolean(s.amount) && s.amount.length === 7}
      emptyTitle="Pool Visualization"
      summary={s.base && (
        <div className={tw("flex items-center gap-2")}>
          <span className={tw("text-sm font-medium leading-5 text-v2-text-secondary")}>Fees: <span className={tw("font-semibold text-v2-text-primary")}>{s.mode === "Fixed" ? "1%" : s.endFee}</span></span>
          <img src="/assets/replica/base-quote.svg" alt="" style={{ width: 18, height: 18 }} />
        </div>
      )}
      preview={<div className={tw("flex flex-col gap-4 px-2 pb-2")}><DammCharts s={s} width={858} /></div>}
      modal={s.view && (
        <Modal top={s.view === "review" ? 45 : 250} height={s.view === "review" ? 810 : undefined}>
          {s.view === "done" ? <Success type="dammv2" /> : (
            <LaunchReview title="Review DAMM V2 Launch Pool" action="Confirm" busy={s.busy}>
              <Pair />
              <Row label="Liquidity Distribution">Dual-sided</Row>
              <Row label="Base amount">500,000 NOVA <Muted>($599.30)</Muted></Row>
              <Row label="Quote amount">10 SOL <Muted>($599.30)</Muted></Row>
              <Row label="Initial price">0.00002 SOL/NOVA</Row>
              <Row label="Total Supply">1,000,000,000 NOVA</Row>
              <Row label="Initial FDV">20,000 SOL <Muted>($1.2M)</Muted></Row>
              <Row label="Min / Max price">∞ Full Range</Row>
              <Row label="Base Fee Mode">Time Scheduler (Exponential)</Row>
              <YesNo label="Dynamic Fee" />
              <Mode label="Collect Fee Mode" icon="base-quote">Base + Quote</Mode>
              <Row label="Start time">Now</Row>
              <YesNo label="Lock liquidity" />
              <Rule />
              <Cost total="~0.009883" refunded="0.005171" rest="0.004712" />
              <Rule />
              <DammCharts s={s} width={492} plain />
            </LaunchReview>
          )}
        </Modal>
      )}
    />
  ),
};


/* DLMM launch with an ILM curve */

const SEED = 200e6;
const P0 = 0.00001;
const P1 = 0.00003;
const K = 0.8;

const Curve = ({ title, text, x, ticks, max, color, points, bars, id, width: W, left = 56 }) => {
  const H = 280;
  const px = (v) => left + (v / x) * (W - left - 14);
  const py = (v) => H - 28 - (v / max) * (H - 40);
  return (
    <div data-r={id} className={tw("shrink-0 overflow-hidden rounded-xl bg-v2-base--1")}>
      <div className={tw("flex flex-col gap-1 px-4 pt-4")}>
        <span className={tw("text-sm font-semibold leading-5 text-v2-text-primary")}>{title}</span>
        <span className={tw("text-[13px] font-normal leading-4 text-v2-text-secondary opacity-60")}>{text}</span>
      </div>
      <div className={tw("px-4 pb-6 pt-6")}>
        <svg width={W} height={H}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <line x1={left} x2={W - 14} y1={py((max * i) / 4)} y2={py((max * i) / 4)} stroke="rgba(255,255,255,0.06)" />
              <Axis x={left - 8} y={py((max * i) / 4) + 4} anchor="end">{ticks.y(i / 4)}</Axis>
              <Axis x={px((x * i) / 4)} y={H - 6} anchor={i === 4 ? "end" : "middle"}>{ticks.x(i / 4)}</Axis>
            </g>
          ))}
          {bars ? points.map(([a, b]) => <rect key={a} x={px(a)} y={py(b)} width={(W - left - 14) / points.length - 2} height={H - 28 - py(b)} fill={color} />)
            : <polyline points={points.map(([a, b]) => `${px(a)},${py(b)}`).join(" ")} fill="none" stroke={color} strokeWidth="2" />}
        </svg>
      </div>
    </div>
  );
};

const steps40 = Array.from({ length: 41 }, (_, i) => i / 40);
const CurveCharts = ({ width }) => (
  <>
    <Curve width={width} id="price-curve" title="Price Curve" text="Shows how the price changes over time as NOVA tokens are withdrawn from the pool." color="#FCC663" x={1} max={0.00004} ticks={{ x: (f) => `${f * 200}M`, y: (f) => (f * 0.00004).toFixed(5) }} points={steps40.map((r) => [r, (P1 - P0) * r ** K + P0])} />
    <Curve width={width} id="liquidity-curve" title="Liquidity Distribution" text="Illustrates how much liquidity is available at each price point." color="#6E45FF" x={1} max={20} ticks={{ x: (f) => (P0 + f * (P1 - P0)).toFixed(6), y: (f) => (f * 20e12).toLocaleString("en-US") }} left={116} points={steps40.slice(1).map((r) => [r, (SEED * (r * (P1 - P0)) ** (1 / K - 1)) / (K * (P1 - P0) ** (1 / K)) / 1e12])} />
    <Curve width={width} id="bins-chart" bars title="DLMM Bins" text="Each bin and its value in Meteora DLMM bins. Numbers shown are for illustrative purposes and may deviate." color="#F76727" x={1} max={160} ticks={{ x: (f) => (P0 + f * (P1 - P0)).toFixed(6), y: (f) => f * 160 }} points={steps40.slice(0, 40).map((r) => [r, 40 + 100 * r ** 0.5])} />
  </>
);

const Supply = ({ label, children }) => (
  <div className={tw("flex items-center justify-between gap-4 text-[13px] font-normal leading-4")}>
    <span className={tw("text-v2-text-secondary")}>{label}</span>
    {children ? <span className={tw("text-v2-text-primary")}>{children}</span> : <span className={tw("text-v2-text-disabled")}>—</span>}
  </div>
);

const LOCKS = ["None", "1W", "1M", "3M", "6M", "1Y"];

const Owner = ({ label, change }) => (
  <div className={tw("flex flex-col gap-2")}>
    <div className={tw("flex items-center justify-between")}>
      <Label className="font-medium text-v2-text-primary">{label}</Label>
      {change && <span className={tw("rounded-lg bg-v2-gray-300 px-3 py-1 text-xs font-semibold leading-5 text-v2-text-secondary")}>Change</span>}
    </div>
    <div className={tw("flex h-12 items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4")}>
      <span className={tw("text-sm font-medium leading-5 text-v2-text-tertiary")}>{WALLET}</span>
      <span className={tw("text-xs font-medium leading-4 text-v2-text-disabled")}>Defaults to connected wallet</span>
    </div>
  </div>
);

const DlmmForm = ({ s }) => {
  const seeded = s.seed === "200,000,000";
  const curve = seeded && s.max === "0.00003";
  return (
    <>
      <Tokens s={{ ...s, quote: s.base && "SOL" }} />
      <Config locked={!s.base}>
        <Price id="price" value={s.price} />
        <div className={tw("flex flex-col gap-4")}>
          <div data-r="fees" className={tw("flex flex-col gap-4")}>
            <Slider label="Bin Step" labelClass={TITLE} pct={14.77} value="25" hint="Price spacing between bins. Smaller steps give finer price granularity." />
            <Slider label="Base Fee" labelClass={TITLE} pct={61.11} value="1.00%" hint="0.01% to 1.63% base fee for bin step 25" />
            <Field id="fee-mode" label="Fee Collection Mode" className={TITLE}><Group id="collect" options={[["Quote", "quote"], ["Base + Quote", "base-quote"]]} value={s.collect} /></Field>
          </div>
          <Field id="seed-mode" label="Seed Liquidity Mode" className={TITLE}><Group id="seed" options={[["ILM Curve"], ["Single Bin"]]} value="ILM Curve" /></Field>
          <div className={tw("flex flex-col gap-1.5 rounded-xl bg-v2-base-1 px-4 py-3")}>
            <span className={tw("flex items-center gap-2 text-[13px] font-semibold leading-4 text-v2-text-primary")}><span className={tw("flex text-v2-accent-500")}><Icon n="info" w={16} /></span>Intuitive Launchpool Modelling</span>
            <p className={tw("m-0 text-[13px] leading-[18px] text-v2-text-secondary")}>ILM Curve gives you full design control over your liquidity curve. You can adjust liquidity curve parameters to create the ideal liquidity distribution for your token launch, helping you bootstrap organic liquidity while ensuring sufficient backstop liquidity. <span className={tw("font-medium text-v2-accent-500")}>Read More</span></p>
          </div>
          <Amount id="seed-amount" label="Seed Amount" labelClass={TITLE} t={s.base} value={s.seed} balance="250,000,000" active={s.focus} />
          <div data-r="lock" className={tw("flex flex-col gap-2")}>
            <div className={tw("flex items-center justify-between gap-3")}>
              <Label className={TITLE}>Lock Release Duration</Label>
              <div className={tw("flex items-center gap-1")}>{LOCKS.map((l) => <span key={l} data-r={`lock-${l}`} className={tw(`px-1 text-xs leading-4 ${l === s.lock ? "text-v2-accent-500" : "text-v2-text-tertiary"}`)}>{l}</span>)}</div>
            </div>
            <div className={tw("flex h-12 items-center rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4")}>
              <span className={tw(`flex-1 text-sm font-medium ${s.lock === "1M" ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{s.lock === "1M" ? "2592000" : "0"}</span>
              <span className={tw("text-sm leading-5 text-v2-text-disabled")}>Seconds</span>
            </div>
          </div>
          <div data-r="curve" className={tw("flex flex-col gap-4")}>
            <div className={tw("flex flex-col gap-2")}>
              <Label className={TITLE}>Max Price (SOL/NOVA)</Label>
              <div data-r="max-price" className={tw("flex h-12 items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4")}>
                <span className={tw(`text-sm font-medium ${s.max ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{s.max || "0.00"}</span>
                <span className={tw("text-sm leading-5 text-v2-text-disabled")}>SOL/NOVA</span>
              </div>
            </div>
            <Slider id="curvature" label="Liquidity Curvature" labelClass={TITLE} pct={0.75} value="0.8" />
          </div>
          <Owner label="Position Owner" />
          <Owner label="Fee Owner" change />
          <div data-r="start" className={tw("flex flex-col gap-3")}>
            <Field label="Trading Start Time"><DateButton id="date">Dec 27, 2026 12:30 PM UTC</DateButton></Field>
            <Airdrop />
          </div>
          <div data-r="supply" className={tw("flex flex-col gap-4")}>
            <Supply label="Total Supply">{s.base && <>1,000,000,000 NOVA</>}</Supply>
            <Supply label="Initial FDV">{s.price === "0.00001" && <>10,000 SOL <Muted>($599.3K)</Muted></>}</Supply>
            <Supply label="Final FDV">{curve && <>30,000 SOL <Muted>($1.8M)</Muted></>}</Supply>
            <Supply label="Max SOL Secured">{curve && <>4,222.22 SOL <Muted>($253.04K)</Muted></>}</Supply>
            <Supply label="Percentage of Supply in Pool">{seeded && "20%"}</Supply>
          </div>
          {curve && <CostSummary total="0.3276" what="seeded" />}
        </div>
      </Config>
    </>
  );
};

export const dlmmLaunchScene = {
  label: "Launching a token on a DLMM pool with an ILM Curve",
  initial: { base: "", price: "", seed: "", focus: false, max: "", collect: "Base + Quote", lock: "None", scroll: 0, preview: 0, view: "", busy: false, review: 0, toast: null },
  steps: [
    {
      title: "Set Tokens and Initial Price",
      caption: "Choose your token, set the opening price and enter how much of the supply to seed.",
      actions: [{ cam: "panel", wait: 300 }, { to: "base", click: true, set: { base: "NOVA" }, wait: 300 }, { set: { scroll: 150 }, wait: 300 }, { to: "price-input", click: true, wait: 100 }, { type: ["price", "0.00001"], wait: 500 }, { set: { scroll: 620 }, wait: 400 }, { to: "seed-amount", click: true, set: { focus: true }, wait: 100 }, { type: ["seed", "200,000,000"], wait: 800 }],
    },
    {
      title: "Configure Liquidity Distribution",
      caption: "Set the Max Price and curvature of the ILM Curve. The preview shows how the price climbs as tokens sell.",
      actions: [{ set: { focus: false, scroll: 920 }, cam: "panel", wait: 500 }, { to: "max-price", click: true, wait: 100 }, { type: ["max", "0.00003"], wait: 900 }, { cam: "price-curve", wait: 1600 }, { set: { preview: 360 }, cam: "preview", wait: 1400 }],
    },
    {
      title: "Set Pool Fees",
      caption: "Choose how fees are collected and how long the seeded liquidity stays locked, counted from creation.",
      actions: [{ set: { preview: 0, scroll: 250 }, cam: "panel", wait: 700 }, { to: "collect-Quote", click: true, set: { collect: "Quote" }, wait: 1200 }, { set: { scroll: 800 }, wait: 800 }, { to: "lock-1M", click: true, set: { lock: "1M" }, wait: 1800 }],
    },
    {
      title: "Configure Start Time",
      caption: "Set when trading opens. Any airdrop should reach holders only after that time.",
      actions: [{ set: { scroll: 1230 }, cam: "panel", wait: 800 }, { cam: "start", wait: 700 }, { to: "date", wait: 2500 }],
    },
    {
      title: "Review",
      caption: "Check the supply figures and the cost, then create. Your wallet signs the transactions together.",
      actions: [{ set: { scroll: 1230 }, cam: "panel", wait: 800 }, { to: "submit", click: true, set: { view: "review" }, wait: 300 }, { cam: "dialog", wait: 700 }, { set: { review: 310 }, wait: 1100 }, { to: "confirm", click: true, set: { busy: true }, wait: 800 }, { set: { view: "done", busy: false, toast: ["NOVA-SOL pool created", "Curve liquidity seeded"] }, wait: 1200 }],
    },
  ],
  render: (s) => (
    <LaunchPage
      title="DLMM Launch Pool"
      scroll={s.scroll}
      previewScroll={s.preview}
      toast={s.toast}
      form={<DlmmForm s={s} />}
      action={s.max === "0.00003"}
      ready={s.max === "0.00003"}
      emptyTitle="Liquidity Visualization"
      summary={(
        <div className={tw("flex items-center gap-3 text-[13px] font-normal leading-4 text-v2-text-tertiary")}>
          <span>Bin Step: <span className={tw("font-semibold text-v2-text-primary")}>25</span></span>
          <span className={tw("text-v2-text-disabled")}>·</span>
          <span>Base Fee: <span className={tw("font-semibold text-v2-text-primary")}>1.00%</span></span>
          <span className={tw("text-v2-text-disabled")}>·</span>
          <img src={`/assets/replica/${s.collect === "Quote" ? "quote" : "base-quote"}.svg`} alt="" style={{ width: 18, height: 18 }} />
        </div>
      )}
      preview={<CurveCharts width={868} />}
      modal={s.view && (
        <Modal top={s.view === "review" ? 45 : 250} height={s.view === "review" ? 810 : undefined}>
          {s.view === "done" ? <Success type="dlmm" /> : (
            <LaunchReview title="Review DLMM Launch Pool" action="Create" busy={s.busy} scroll={s.review}>
              <Pair />
              <Row label="Bin Step">25</Row>
              <Row label="Fee">1.00%</Row>
              <YesNo label="Dynamic Fee" yes />
              <Mode icon="quote">{s.collect}</Mode>
              <Row label="Initial Price">0.00001 SOL/NOVA</Row>
              <Row label="Start Time">Dec 27, 2026 12:30 PM UTC</Row>
              <Rule />
              <Row label="Seed Mode">Curve</Row>
              <Row label="Seed Amount">200,000,000 NOVA</Row>
              <Row label="Lock Duration">30 days</Row>
              <Row label="Curve Max Price">0.00003 SOL/NOVA</Row>
              <Row label="Curve Curvature">0.80</Row>
              <Rule />
              <Row label="Total Supply">1,000,000,000 NOVA</Row>
              <Row label="Percentage of Supply in Pool">20%</Row>
              <Row label="Initial FDV">10,000 SOL <Muted>($599.3K)</Muted></Row>
              <Row label="Final FDV">30,000 SOL <Muted>($1.8M)</Muted></Row>
              <Row label="Max SOL Secured">4,222.22 SOL <Muted>($253.04K)</Muted></Row>
              <Rule />
              <Row label="Position Owner">{WALLET}</Row>
              <Row label="Fee Owner">{WALLET}</Row>
              <Rule />
              <Cost total="~0.3276" refunded="0.1298" rest="0.1978" />
              <Rule />
              <CurveCharts width={484} />
            </LaunchReview>
          )}
        </Modal>
      )}
    />
  ),
};

export const Launch = ({ pool }) => <Replica scene={pool === "dlmm" ? dlmmLaunchScene : dammLaunchScene} />;
