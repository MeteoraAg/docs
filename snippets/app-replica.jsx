// Animated replicas of the Meteora app for the user guides, on sample data. Styles are in /app-replica.css.
// Use: <AppReplica scene="dlmm-position" />
//
// A scene is { label, initial, steps, render }. Each step has a title, a caption and actions, and an action can:
//   cam    zoom to the element with that data-r, or "all" for the whole screen
//   to     move the cursor to the element with that data-r, and the camera too when it is off screen
//   click  press the cursor
//   drag   move the pressed cursor sideways by this many stage pixels
//   set    merge values into the scene state
//   type   [key, text] type text into a state value
//   wait   milliseconds to hold afterwards

// The stage is 1360 pixels wide unless a scene sets its own width, and always 16:10.
const WIDTH = 1360;

const usd = (n, digits = 2) => `$${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
const num = (n, digits = 2) => n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const on = (condition) => (condition ? "is-on" : "");

const Token = ({ t, size = 24 }) => (
  <span className={`mr-tok ${t.toLowerCase()}`} style={{ width: size, height: size }}>
    {t === "SOL" ? <span><i /><i /><i /></span> : t === "USDC" ? "$" : t === "NOVA" ? "N" : null}
  </span>
);

const Pair = ({ a, b, size }) => (
  <span className="mr-pair"><Token t={a} size={size} /><Token t={b} size={size} /></span>
);

const Row = ({ k, children, id }) => (
  <div className="mr-row mr-s" data-r={id}><span className="mr-f">{k}</span><span>{children}</span></div>
);

const Amount = ({ id, t, value, worth, balance, active }) => (
  <div className={`mr-amt ${on(active)}`} data-r={id}>
    <div className="mr-row">
      <span className="mr-left"><Token t={t} /><b className="mr-h">{t}</b></span>
      <span className={`mr-num ${value ? "" : "is-empty"}`}>{value || "0.00"}<small>{usd(worth || 0)}</small></span>
    </div>
    <div className="mr-row"><span>Balance {balance}</span><span>25% &nbsp; 50%</span></div>
  </div>
);

const Field = ({ id, label, children, active }) => (
  <div data-r={id}>
    {label && <span className="mr-label">{label}</span>}
    <div className={`mr-field ${on(active)}`}>{children}</div>
  </div>
);

const Segment = ({ options, value, id }) => (
  <div className="mr-seg" data-r={id}>
    {options.map((o) => <span key={o} className={on(o === value)} data-r={`${id}-${o}`}>{o}</span>)}
  </div>
);

const SHAPES = {
  Spot: () => 0.62,
  Curve: (d) => 0.14 + 0.82 * Math.exp(-d * d * 5),
  "Bid Ask": (d) => 0.16 + 0.8 * d * d,
};

// Bars left of the price hold the quote token, bars right of it hold the base token.
const Bars = ({ shape = "Spot", from = 0, to = 1, n = 48, height = 84, lit = true, flat, id }) => (
  <div className="mr-bars" style={{ height }} data-r={id}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i + 0.5) / n;
      const inside = x >= from && x <= to;
      const d = Math.min(1, Math.abs(x - 0.5) / Math.max(0.5 - from, to - 0.5, 0.05));
      const h = flat ? flat(x) : inside ? SHAPES[shape](d) : 0.04;
      return (
        <i key={i} style={{ height: `${h * 100}%`, opacity: lit ? 1 : 0.35, background: !lit || (!inside && !flat) ? "#434360" : x < 0.5 ? "var(--mr-y)" : "var(--mr-x)" }} />
      );
    })}
  </div>
);

const Slider = ({ from, to }) => (
  <div className="mr-slide">
    <u style={{ left: `${from * 100}%`, right: `${100 - to * 100}%` }} />
    <i data-r="min-handle" style={{ left: `${from * 100}%` }} />
    <i data-r="max-handle" style={{ left: `${to * 100}%` }} />
  </div>
);

// A fixed random walk, so every reader sees the same chart.
const CANDLES = (() => {
  let seed = 11;
  let price = 0.36;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 58 }, (_, i) => {
    const open = price;
    price = Math.min(0.84, Math.max(0.16, price + (next() - 0.485) * 0.1 + (0.5 - price) * (i / 220)));
    return { open, close: price, high: Math.max(open, price) + next() * 0.035, low: Math.min(open, price) - next() * 0.035, vol: next() };
  });
})();

const Chart = ({ children }) => (
  <div className="mr-chart" data-r="chart">
    <svg viewBox="0 0 640 300" preserveAspectRatio="none">
      {[60, 120, 180, 240].map((y) => <line key={y} x1="0" x2="584" y1={y} y2={y} stroke="#202031" strokeWidth="1" />)}
      {CANDLES.map((c, i) => {
        const x = 8 + i * 9.9;
        const y = (v) => 300 - v * 300;
        const color = c.close >= c.open ? "#24c98d" : "#f04438";
        return (
          <g key={i} fill={color}>
            <rect x={x} y={300 - c.vol * 34} width="6.4" height={c.vol * 34} opacity="0.35" />
            <rect x={x + 2.7} y={y(c.high)} width="1" height={(c.high - c.low) * 300} />
            <rect x={x} y={y(Math.max(c.open, c.close))} width="6.4" height={Math.max(1.5, Math.abs(c.close - c.open) * 300)} />
          </g>
        );
      })}
    </svg>
    {children}
  </div>
);

const Bell = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7v4l-2 3v1h18v-1l-2-3V9a7 7 0 0 0-7-7Zm0 20a3 3 0 0 0 3-3H9a3 3 0 0 0 3 3Z" /></svg>
);

const Shell = ({ page, children, toast }) => (
  <>
    <div className="mr-nav">
      <strong><span className="mr-mark" />Meteora</strong>
      {["Discover", "Exchange", "Portfolio", "Create", "Referral"].map((p) => <span key={p} className={on(p === page)} data-r={`nav-${p}`}>{p}</span>)}
      <span className="mr-search">Search by token, CA, or pool address</span>
      <span className="mr-bell" data-r="bell"><Bell /></span>
      <span className="mr-wallet">7xKp...9fQa</span>
    </div>
    {children}
    <div className="mr-status"><span>Swap</span><span>RPC: Default</span><span>Priority: Ultra</span></div>
    {toast && <div className="mr-toast" data-r="toast"><b>{toast[0]}</b><span>{toast[1]}</span></div>}
  </>
);

const POOLS = {
  dlmm: { type: "DLMM", tag: "", sub: "Fee: 0.10% • Bin Step: 10", rows: [["Bin Step", "10"], ["Base Fee", "0.1%"], ["Dynamic Fee", "0.02%"], ["Protocol Fee", "0.012%"], ["Fee Collection Token", "Base + Quote"]] },
  damm: { type: "DAMM V2", tag: "is-violet", sub: "Fee: 0.25% • Lock: 12.4%", rows: [["Base Fee", "0.25%"], ["Dynamic Fee", "0%"], ["Total Trading Fee", "0.25%"], ["Protocol Fee", "0.05%"], ["Fee Collection Token", "Quote"]] },
  pro: { type: "DLMM Pro", tag: "", sub: "Fee: 0.10% • Tick Spacing: 10", rows: [["Tick Spacing", "10"], ["Base Fee", "0.1%"], ["Dynamic Fee", "0.02%"], ["Fee Collection Token", "Base + Quote"]] },
};

const depth = (x) => 0.16 + 0.7 * Math.exp(-((x - 0.5) ** 2) * 14) + 0.06 * Math.sin(x * 40);

const Pool = ({ kind, tabs, tab, form, bottom, bottomTabs = ["Positions", "History"], bottomTab = "Positions", overlay, toast }) => {
  const p = POOLS[kind];
  return (
    <Shell toast={toast}>
      <div className="mr-pool">
        <div className="mr-col">
          <div className="mr-panel mr-stack">
            <div className="mr-left"><Pair a="SOL" b="USDC" /><div><b className="mr-h">SOL-USDC</b><div className="mr-s mr-m">{p.sub}</div></div></div>
            <div><span className={`mr-tag ${p.tag}`}>{p.type}</span></div>
          </div>
          <div className="mr-panel">
            <span className="mr-f">Current Pool Price</span><div className="mr-h mr-o">150.00 USDC/SOL</div>
            <div style={{ height: 8 }} />
            <span className="mr-f">Total Value Locked</span><div className="mr-h">$4.82M</div>
          </div>
          <div className="mr-panel" data-r="pool-stats">
            <div className="mr-h" style={{ marginBottom: 10 }}>Liquidity Distribution</div>
            <Bars flat={depth} height={96} n={40} />
          </div>
          <div className="mr-panel mr-stack" style={{ flex: 1 }}>
            <Row k="24h Volume">$6.10M</Row>
            <Row k="24h Fees">$7.32K</Row>
            <Row k="24h Fees/TVL">0.15%</Row>
            <div className="mr-sep" style={{ margin: "2px 0" }} />
            {p.rows.map(([k, v]) => <Row key={k} k={k}>{v}</Row>)}
          </div>
        </div>
        <div className="mr-col">
          <div className="mr-panel" style={{ height: 420, display: "flex", flexDirection: "column", gap: 12, paddingBottom: 0 }}>
            <div className="mr-row"><b className="mr-h">Price Chart</b><span className="mr-s mr-m">SOL Price (USD): <b style={{ color: "#f9f9fb" }}>$150.00</b> &nbsp; <span className="mr-g">+2.41%</span></span></div>
            <Chart>{overlay}</Chart>
          </div>
          <div className="mr-panel" style={{ flex: 1, display: "flex", flexDirection: "column" }} data-r="bottom">
            <div className="mr-tabs">{bottomTabs.map((t) => <span key={t} className={on(t === bottomTab)} data-r={`tab-${t}`}>{t}</span>)}</div>
            {bottom}
          </div>
        </div>
        <div className="mr-panel" style={{ minHeight: 0, overflow: "hidden" }} data-r="form">
          <div className="mr-tabs">{tabs.map((t) => <span key={t} className={on(t === tab)} data-r={`tab-${t}`}>{t}</span>)}</div>
          {form}
        </div>
      </div>
    </Shell>
  );
};

const Position = ({ title, sub, stats, actions }) => (
  <div className="mr-pos" data-r="position">
    <div><b>{title}</b><div className="mr-s mr-m">{sub}</div></div>
    {stats.map(([k, v, tone]) => <div key={k}><label>{k}</label><b className={tone || ""}>{v}</b></div>)}
    <div className="mr-left">{actions}</div>
  </div>
);

const PRICE = 150;
const priceAt = (x) => PRICE * (1 + (x - 0.5) * 0.069);

// ---------------------------------------------------------------------------------------------- Scenes

const RangeForm = ({ s, pro }) => {
  const sol = parseFloat(s.sol) || 0;
  const ready = sol > 0;
  const min = priceAt(s.from);
  const max = priceAt(s.to);
  return (
    <>
      <div className="mr-stack" data-r="amounts">
        <div className="mr-row"><b className="mr-h">Amount</b><span className="mr-left mr-s"><span className="mr-switch is-on" />Auto-Fill</span></div>
        <Amount id="sol" t="SOL" value={s.sol} worth={sol * PRICE} balance="4.20" active={s.focus === "sol"} />
        <Amount id="usdc" t="USDC" value={ready ? num(sol * PRICE) : ""} worth={sol * PRICE} balance="1,240.00" />
      </div>
      <div className="mr-sep" />
      <div data-r="range">
        <div className="mr-row" style={{ marginBottom: 8 }}><b className="mr-h">Strategy</b>{pro && <span className="mr-s mr-m">Manage</span>}</div>
        <Segment id="strategy" options={["Spot", "Curve", "Bid Ask"]} value={s.shape} />
        <div className="mr-sep" />
        <div className="mr-row" style={{ marginBottom: 8 }}><b className="mr-h">Price Range</b><span className="mr-s mr-f">USDC/SOL</span></div>
        <Bars shape={s.shape} from={s.from} to={s.to} lit={ready} height={96} />
        <Slider from={s.from} to={s.to} />
        <div className="mr-two" style={{ marginTop: 12 }}>
          <Field id="min" label="Min Price"><span>{num(min)}</span><span className="mr-f">{num((min / PRICE - 1) * 100)}%</span></Field>
          <Field id="max" label="Max Price"><span>{num(max)}</span><span className="mr-f">+{num((max / PRICE - 1) * 100)}%</span></Field>
        </div>
      </div>
      <div className="mr-sep" />
      <div className="mr-stack" data-r="submit-area">
        {!pro && <Row k="Total Bins:">{Math.round((s.to - s.from) * 69)}</Row>}
        <Row k={pro ? "Cost required to create position" : "Cost required to create 1 position:"}>0.0213 SOL</Row>
        <Row k={pro ? "Refunded upon closing position" : "Refunded upon closing positions:"}>0.0212 SOL</Row>
        <span className={`mr-btn ${ready ? "" : "is-off"}`} data-r="submit">{s.busy || (ready ? "Create Position" : "Enter an Amount")}</span>
      </div>
    </>
  );
};

const Band = ({ from, to, show }) => {
  const top = 74 - to * 48;
  return (
    <div className="mr-band" style={{ top: `${top}%`, height: `${(to - from) * 48}%`, opacity: show ? 1 : 0 }}>
      <em style={{ top: -9 }}>{num(priceAt(to))}</em><em style={{ bottom: -9 }}>{num(priceAt(from))}</em>
    </div>
  );
};

const rangeScene = (kind) => {
  const pro = kind === "pro";
  return {
    label: pro ? "Opening a position on DLMM Pro" : "Opening, managing and closing a DLMM position",
    initial: { sol: "", focus: "", shape: "Spot", from: 0.02, to: 0.98, opened: false, fees: 0, earned: 0, busy: "", toast: null, closed: false },
    steps: [
      {
        title: "Amount",
        caption: "Type the amount of one token. Auto-Fill works out the other from the pool price.",
        actions: [{ cam: "all", wait: 900 }, { cam: "amounts", wait: 700 }, { to: "sol", click: true, set: { focus: "sol" }, wait: 300 }, { type: ["sol", "1.00"], wait: 1300 }, { set: { focus: "" } }],
      },
      {
        title: "Strategy",
        caption: "Spot spreads liquidity evenly, Curve stacks it near the price and Bid Ask puts more at the edges.",
        actions: [{ cam: "range", wait: 800 }, { to: "strategy-Curve", click: true, set: { shape: "Curve" }, wait: 1400 }, { to: "strategy-Bid Ask", click: true, set: { shape: "Bid Ask" }, wait: 1400 }, { to: "strategy-Spot", click: true, set: { shape: "Spot" }, wait: 1000 }],
      },
      {
        title: "Range",
        caption: "Drag either handle, or type a price. Your liquidity earns while the price stays between the two.",
        actions: [{ cam: "range", wait: 500 }, { to: "min-handle", click: true, drag: 60, set: { from: 0.2 }, wait: 500 }, { to: "max-handle", click: true, drag: -60, set: { to: 0.8 }, wait: 500 }, { cam: "chart", wait: 1800 }],
      },
      {
        title: "Create",
        caption: "Check the rent, then sign in your wallet. Most of the rent comes back when you close the position.",
        actions: [{ cam: "submit-area", wait: 1300 }, { to: "submit", click: true, set: { busy: "Creating Position..." }, wait: 1300 }, { set: { busy: "", opened: true, sol: "", toast: ["Position created", "1.00 SOL and 150.00 USDC deposited"] } }, { cam: "position", wait: 1700 }],
      },
      pro
        ? {
            title: "Earn",
            caption: "Fees build up while the price is inside your range. Claim them whenever you like.",
            actions: [{ set: { toast: null, fees: 1.84, earned: 1.84 }, wait: 900 }, { cam: "position", wait: 500 }, { to: "claim", click: true, wait: 700 }, { set: { fees: 0, toast: ["Fees claimed", "$1.84 sent to your wallet"] }, wait: 2400 }],
          }
        : {
            title: "Claim",
            caption: "Fees build up while the price is inside your range. Claim them whenever you like.",
            actions: [{ set: { toast: null, fees: 1.84, earned: 1.84 }, wait: 900 }, { cam: "position", wait: 500 }, { to: "claim", click: true, wait: 700 }, { set: { fees: 0, toast: ["Fees claimed", "$1.84 sent to your wallet"] }, wait: 2000 }],
          },
      ...(pro
        ? []
        : [{
            title: "Zap Out",
            caption: "Zap Out closes the position and swaps everything into the one token you choose.",
            actions: [{ set: { toast: null } }, { cam: "position", wait: 700 }, { to: "zap", click: true, wait: 900 }, { set: { closed: true, toast: ["Position closed", "Withdrawn as USDC, rent refunded"] }, wait: 2600 }],
          }]),
    ],
    render: (s) => (
      <Pool
        kind={kind}
        tabs={["Create Position", "Limit Order", "Swap"]}
        tab="Create Position"
        bottomTabs={["Positions", "Limit Orders", "History"]}
        toast={s.toast}
        overlay={<Band from={s.from} to={s.to} show={parseFloat(s.sol) > 0 || (s.opened && !s.closed)} />}
        form={<RangeForm s={s} pro={pro} />}
        bottom={
          s.opened && !s.closed ? (
            <Position
              title={`${num(priceAt(s.from))} - ${num(priceAt(s.to))}`}
              sub={<span className="mr-g">In range</span>}
              stats={[["Your Liquidity", "$300.00"], ["Claimable Fees", usd(s.fees)], ["PnL", s.earned ? `+${num((s.earned / 300) * 100)}%` : "0.00%", s.earned ? "mr-g" : ""]]}
              actions={<><span className="mr-btn is-small" data-r="claim">Claim</span>{!pro && <span className="mr-btn is-small is-alt" data-r="zap">Zap Out</span>}</>}
            />
          ) : (
            <div className="mr-empty">No Open Positions</div>
          )
        }
      />
    ),
  };
};

const dammPosition = {
  label: "Depositing into a DAMM v2 pool",
  initial: { sol: "", focus: "", busy: "", opened: false, fees: 0, earned: 0, toast: null },
  steps: [
    {
      title: "Amount",
      caption: "Enter one side. The other side fills in at the pool's current ratio.",
      actions: [{ cam: "all", wait: 900 }, { cam: "amounts", wait: 700 }, { to: "sol", click: true, set: { focus: "sol" }, wait: 300 }, { type: ["sol", "2.00"], wait: 1200 }, { set: { focus: "" } }],
    },
    {
      title: "Check",
      caption: "Compare what you receive with the minimum you accept at your slippage setting.",
      actions: [{ cam: "summary", wait: 700 }, { to: "slippage", wait: 1900 }],
    },
    {
      title: "Create",
      caption: "Sign once. Your position is an NFT in your wallet, and it covers the pool's whole price range.",
      actions: [{ cam: "summary", wait: 400 }, { to: "submit", click: true, set: { busy: "Creating Position..." }, wait: 1300 }, { set: { busy: "", sol: "", opened: true, toast: ["Position created", "2.00 SOL and 300.00 USDC deposited"] } }, { cam: "position", wait: 2000 }],
    },
    {
      title: "Claim",
      caption: "Every swap in the pool pays you a share. Claim from the position row.",
      actions: [{ set: { toast: null, fees: 3.12, earned: 3.12 }, wait: 900 }, { cam: "position", wait: 400 }, { to: "claim", click: true, wait: 700 }, { set: { fees: 0, toast: ["Fees claimed", "3.12 USDC sent to your wallet"] }, wait: 2400 }],
    },
  ],
  render: (s) => {
    const sol = parseFloat(s.sol) || 0;
    return (
      <Pool
        kind="damm"
        tabs={["Create Position", "Swap"]}
        tab="Create Position"
        toast={s.toast}
        form={
          <>
            <div className="mr-stack" data-r="amounts">
              <b className="mr-h">Amount</b>
              <Amount id="sol" t="SOL" value={s.sol} worth={sol * PRICE} balance="4.20" active={s.focus === "sol"} />
              <Amount id="usdc" t="USDC" value={sol ? num(sol * PRICE) : ""} worth={sol * PRICE} balance="1,240.00" />
            </div>
            <div style={{ height: 14 }} />
            <div className="mr-stack" data-r="summary">
              <Row k="Amount To Receive">{sol ? `${num(sol)} SOL + ${num(sol * PRICE)} USDC` : "-"}</Row>
              <Row k="Minimum Received Amount">{sol ? `${num(sol * 0.995)} SOL + ${num(sol * PRICE * 0.995)} USDC` : "-"}</Row>
              <Row k="Maximum Slippage" id="slippage">0.5%</Row>
              <div className="mr-sep" style={{ margin: "4px 0" }} />
              <span className={`mr-btn ${sol ? "" : "is-off"}`} data-r="submit">{s.busy || "Create Position"}</span>
            </div>
          </>
        }
        bottom={
          s.opened ? (
            <Position
              title="SOL-USDC"
              sub="Full range"
              stats={[["Your Liquidity", "$600.00"], ["Claimable Fees", usd(s.fees)], ["PnL", s.earned ? `+${num((s.earned / 600) * 100)}%` : "0.00%", s.earned ? "mr-g" : ""]]}
              actions={<span className="mr-btn is-small" data-r="claim">Claim</span>}
            />
          ) : (
            <div className="mr-empty">No Open Positions</div>
          )
        }
      />
    );
  },
};

const swapScene = {
  label: "Swapping inside a pool",
  initial: { usdc: "", focus: "", busy: "", toast: null, tab: "Create Position" },
  steps: [
    {
      title: "Open Swap",
      caption: "Open the Swap tab on the pool page. The trade goes through this pool only.",
      actions: [{ cam: "all", wait: 1000 }, { to: "tab-Swap", click: true, set: { tab: "Swap" }, wait: 700 }, { cam: "swap", wait: 900 }],
    },
    {
      title: "Amount",
      caption: "Enter what you pay. The amount you receive updates with the pool price and its fee.",
      actions: [{ cam: "swap", wait: 300 }, { to: "usdc", click: true, set: { focus: "usdc" }, wait: 300 }, { type: ["usdc", "300"], wait: 1300 }, { set: { focus: "" } }],
    },
    {
      title: "Check",
      caption: "Look at Price Impact and Minimum Amount Received first. If either looks wrong, use a smaller amount.",
      actions: [{ cam: "swap", wait: 300 }, { to: "impact", wait: 1300 }, { to: "minimum", wait: 1600 }],
    },
    {
      title: "Swap",
      caption: "Sign in your wallet. If the price moves past your slippage limit, the swap fails and you keep your tokens.",
      actions: [{ cam: "swap", wait: 300 }, { to: "submit", click: true, set: { busy: "Swapping" }, wait: 1200 }, { set: { busy: "", usdc: "", toast: ["Swap complete", "300.00 USDC to 1.9976 SOL"] } }, { cam: "all", wait: 2600 }],
    },
  ],
  render: (s) => {
    const pay = parseFloat(s.usdc) || 0;
    const out = (pay / PRICE) * 0.9988;
    return (
      <Pool
        kind="dlmm"
        tabs={["Create Position", "Limit Order", "Swap"]}
        tab={s.tab}
        toast={s.toast}
        bottomTabs={["Positions", "Limit Orders", "History"]}
        bottom={<div className="mr-empty">No Open Positions</div>}
        form={
          s.tab === "Swap" ? (
            <div data-r="swap">
              <div className="mr-stack">
                <b className="mr-h">You Pay</b>
                <Amount id="usdc" t="USDC" value={s.usdc} worth={pay} balance="1,240.00" active={s.focus === "usdc"} />
                <b className="mr-h">You Receive</b>
                <Amount id="sol" t="SOL" value={pay ? num(out, 4) : ""} worth={out * PRICE} balance="4.20" />
              </div>
              <div className="mr-sep" />
              <div className="mr-stack">
                <b className="mr-h">Swap Information</b>
                <Row k="Exchange Rate">1 SOL = 150.00 USDC</Row>
                <Row k="Minimum Amount Received" id="minimum">{pay ? `${num(out * 0.995, 4)} SOL` : "-"}</Row>
                <Row k="Price Impact" id="impact">{pay ? <span className="mr-g">0.02%</span> : "-"}</Row>
                <Row k="Maximum Slippage">0.5%</Row>
                <div style={{ height: 4 }} />
                <span className={`mr-btn ${pay ? "" : "is-off"}`} data-r="submit">{s.busy || "Swap"}</span>
              </div>
            </div>
          ) : (
            <RangeForm s={{ sol: "", shape: "Spot", from: 0.02, to: 0.98 }} />
          )
        }
      />
    );
  },
};

const limitScene = {
  label: "Placing, tracking and withdrawing a limit order",
  initial: { usdc: "", focus: "", price: 150, mode: "Single Price", busy: "", placed: false, filled: 0, toast: null, tab: "Create Position", bottomTab: "Positions" },
  steps: [
    {
      title: "Open",
      caption: "Open the Limit Order tab and pick Single Price, or Price Range to spread the order over several bins.",
      actions: [{ cam: "all", wait: 900 }, { to: "tab-Limit Order", click: true, set: { tab: "Limit Order" }, wait: 600 }, { cam: "order", wait: 700 }, { to: "mode-Price Range", wait: 900 }, { to: "mode-Single Price", click: true, wait: 600 }],
    },
    {
      title: "Price",
      caption: "Set the price where you want the order to fill. A buy sits below the market price and a sell sits above it.",
      actions: [{ cam: "order", wait: 300 }, { to: "price-down", click: true, set: { price: 148 }, wait: 350 }, { click: true, set: { price: 146 }, wait: 350 }, { click: true, set: { price: 144 }, wait: 800 }, { cam: "chart", wait: 1700 }],
    },
    {
      title: "Amount",
      caption: "Enter how much to allocate. The form shows what you get if the whole order fills.",
      actions: [{ cam: "order", wait: 500 }, { to: "usdc", click: true, set: { focus: "usdc" }, wait: 300 }, { type: ["usdc", "432"], wait: 1300 }, { set: { focus: "" } }],
    },
    {
      title: "Place",
      caption: "Place Limit Order puts your tokens on-chain in the bin you chose. The order never expires.",
      actions: [{ cam: "order", wait: 300 }, { to: "submit", click: true, set: { busy: "Placing Limit Order..." }, wait: 1200 }, { set: { busy: "", placed: true, bottomTab: "Limit Orders", usdc: "", toast: ["Limit order placed", "Buy 3.00 SOL at 144.00 USDC"] } }, { cam: "position", wait: 1700 }],
    },
    {
      title: "Fill",
      caption: "As the price trades through your bin, the order fills and earns a share of the swap fees.",
      actions: [{ set: { toast: null } }, { cam: "position", wait: 500 }, { set: { filled: 45 }, wait: 1200 }, { set: { filled: 100 }, wait: 1300 }],
    },
    {
      title: "Withdraw",
      caption: "Withdraw the filled order to move the SOL to your wallet. Cancel does the same for an unfilled one.",
      actions: [{ cam: "position", wait: 300 }, { to: "withdraw", click: true, wait: 900 }, { set: { placed: false, toast: ["Order withdrawn", "3.00 SOL sent to your wallet"] }, wait: 2400 }],
    },
  ],
  render: (s) => {
    const pay = parseFloat(s.usdc) || 0;
    return (
      <Pool
        kind="dlmm"
        tabs={["Create Position", "Limit Order", "Swap"]}
        tab={s.tab}
        toast={s.toast}
        bottomTabs={["Positions", "Limit Orders", "History"]}
        bottomTab={s.bottomTab}
        overlay={s.tab === "Limit Order" && <div className="mr-line" style={{ top: `${50 + (PRICE - s.price) * 4}%` }}><em>{num(s.price)}</em></div>}
        form={
          s.tab === "Limit Order" ? (
            <div data-r="order">
              <Segment id="mode" options={["Single Price", "Price Range"]} value={s.mode} />
              <div className="mr-sep" />
              <div className="mr-row" style={{ marginBottom: 8 }}><b className="mr-h">Limit Order Price</b><span className="mr-s mr-f">USDC/SOL</span></div>
              <div className="mr-field" data-r="price">
                <b>{num(s.price)}</b>
                <span className="mr-left"><span className={s.price < PRICE ? "mr-r" : "mr-f"}>{num((s.price / PRICE - 1) * 100)}%</span><span className="mr-btn is-small is-alt" data-r="price-down">-</span><span className="mr-btn is-small is-alt">+</span></span>
              </div>
              <div className="mr-sep" />
              <div className="mr-stack">
                <b className="mr-h">Allocate</b>
                <Amount id="usdc" t="USDC" value={s.usdc} worth={pay} balance="1,240.00" active={s.focus === "usdc"} />
                <b className="mr-h">To Buy</b>
                <Amount id="sol" t="SOL" value={pay ? num(pay / s.price, 2) : ""} worth={(pay / s.price) * PRICE} balance="4.20" />
              </div>
              <div className="mr-sep" />
              <div className="mr-stack">
                <b className="mr-h">Summary</b>
                <Row k="Refundable Cost">0.0024 SOL</Row>
                <Row k="Expiry">Never</Row>
                <div style={{ height: 2 }} />
                <span className={`mr-btn ${pay ? "" : "is-off"}`} data-r="submit">{s.busy || "Place Limit Order"}</span>
              </div>
            </div>
          ) : (
            <RangeForm s={{ sol: "", shape: "Spot", from: 0.02, to: 0.98 }} />
          )
        }
        bottom={
          s.placed ? (
            <Position
              title="Buy SOL"
              sub={<><span className="mr-m">{s.filled}% filled</span><div className="mr-fill"><i style={{ width: `${s.filled}%` }} /></div></>}
              stats={[["Limit Price", "144.00"], ["Current Value", "$432.00"], ["PnL", `+${usd(s.filled * 0.0026)}`, "mr-g"]]}
              actions={<span className={`mr-btn is-small ${s.filled === 100 ? "" : "is-alt"}`} data-r="withdraw">{s.filled === 100 ? "Withdraw" : "Cancel"}</span>}
            />
          ) : (
            <div className="mr-empty">{s.bottomTab === "Limit Orders" ? "No Limit Orders" : "No Open Positions"}</div>
          )
        }
      />
    );
  },
};

const CreateCard = ({ id, tag, name, pills, text, active }) => (
  <div className={`mr-card ${on(active)}`} data-r={id}>
    <div className="mr-left" style={{ marginBottom: 12 }}><span className={`mr-tag ${tag}`}>{name}</span></div>
    <div className="mr-pills">{pills.map((p) => <span key={p}>{p}</span>)}</div>
    <p className="mr-m" style={{ margin: "12px 0 18px" }}>{text}</p>
    <div style={{ textAlign: "right" }} className="mr-o"><b>Create pool</b></div>
  </div>
);

const TokenField = ({ id, label, t, active }) => (
  <Field id={id} label={label} active={active}>{t ? <span className="mr-left"><Token t={t} size={20} /><b>{t}</b></span> : <span className="mr-f">Select token</span>}</Field>
);

const Review = ({ title, rows, cta, busy }) => (
  <div className="mr-modal">
    <div data-r="review">
      <b className="mr-big">{title}</b>
      <div className="mr-sep" />
      <div className="mr-stack">{rows.map(([k, v]) => <Row key={k} k={k}>{v}</Row>)}</div>
      <div className="mr-sep" />
      <span className="mr-btn" data-r="confirm">{busy || cta}</span>
    </div>
  </div>
);

const createScene = {
  label: "Creating a DLMM pool",
  width: 1200,
  initial: { page: "pick", base: "", quote: "", fee: false, price: "", amount: "", focus: "", review: false, busy: "", toast: null },
  steps: [
    {
      title: "Pick a Pool",
      caption: "Open Create and choose DLMM for ranges you control, or DAMM v2 for a pool that covers every price.",
      actions: [{ cam: "all", wait: 1300 }, { to: "card-dlmm", click: true, wait: 700 }, { set: { page: "form" }, wait: 700 }],
    },
    {
      title: "Tokens",
      caption: "Choose the base token you are listing and the quote token it trades against.",
      actions: [{ cam: "tokens", wait: 700 }, { to: "base", click: true, wait: 350 }, { set: { base: "NOVA" }, wait: 700 }, { to: "quote-SOL", click: true, set: { quote: "SOL" }, wait: 1000 }],
    },
    {
      title: "Fees",
      caption: "Bin Step sets the gap between prices, and Base Fee is what each swap pays. Volatile tokens need more of both.",
      actions: [{ cam: "config", wait: 700 }, { to: "preset", click: true, set: { fee: true }, wait: 1500 }],
    },
    {
      title: "Price",
      caption: "Set the starting price and the amounts you deposit first.",
      actions: [{ cam: "config", wait: 300 }, { to: "price", click: true, set: { focus: "price" }, wait: 250 }, { type: ["price", "0.0004"], wait: 700 }, { to: "amount", click: true, set: { focus: "amount" }, wait: 250 }, { type: ["amount", "50,000"], wait: 1000 }, { set: { focus: "" } }, { cam: "preview", wait: 1500 }],
    },
    {
      title: "Review",
      caption: "Read every line. The token pair, bin step and base fee are fixed once the pool exists.",
      actions: [{ cam: "all", wait: 500 }, { to: "submit", click: true, set: { review: true }, wait: 400 }, { cam: "review", wait: 1800 }, { to: "confirm", click: true, set: { busy: "Creating pool..." }, wait: 1200 }, { set: { review: false, busy: "", toast: ["Pool created", "NOVA-SOL is live"] } }, { cam: "all", wait: 2400 }],
    },
  ],
  render: (s) => (
    <Shell page="Create" toast={s.toast}>
      {s.page === "pick" ? (
        <div className="mr-page" style={{ padding: "44px 70px" }}>
          <div style={{ textAlign: "center", marginBottom: 34 }}><b className="mr-o" style={{ fontSize: 16 }}>Create a Liquidity Pool</b><div style={{ fontSize: 28, lineHeight: "36px", fontWeight: 600, marginTop: 12 }}>Capital efficient markets<br />your token deserves</div></div>
          <div className="mr-cards">
            <CreateCard id="card-dlmm" tag="" name="DLMM" pills={["Zero Slippage Bins", "Dynamic Fees", "Concentrated Liquidity"]} text="Place liquidity only where you want a market, and earn whenever trades pass through those prices." active />
            <CreateCard id="card-damm" tag="is-violet" name="DAMM V2" pills={["Constant Product", "Compound Liquidity", "Lock Liquidity"]} text="Cover one price range or the full market. Fees you earn stay in the position and keep working." />
          </div>
          <div style={{ margin: "34px 0 14px" }}><b className="mr-big">Launching a new token?</b><div className="mr-m">Use a launch pool to seed liquidity and control how trading opens.</div></div>
          <div className="mr-cards"><div className="mr-card"><b className="mr-h">DLMM Launch Pool</b><div className="mr-s mr-m">Shape the price curve across bins and set a trading start time.</div></div><div className="mr-card"><b className="mr-h">DAMM V2 Launch Pool</b><div className="mr-s mr-m">Anti-sniper protection with fees that start high and taper off.</div></div></div>
        </div>
      ) : (
        <div className="mr-split">
          <div className="mr-panel" style={{ overflow: "hidden" }}>
            <b className="mr-big">Create DLMM Pool</b>
            <div className="mr-sep" />
            <div className="mr-stack" data-r="tokens">
              <TokenField id="base" label="Base Token" t={s.base} />
              <TokenField id="quote" label="Quote Token" t={s.quote} />
              <div className="mr-pills"><span className={on(s.quote === "SOL")} data-r="quote-SOL">SOL</span><span>USDC</span><span>USDT</span></div>
            </div>
            <div className="mr-sep" />
            <div className="mr-stack" data-r="config">
              <div className="mr-row" data-r="preset"><b className="mr-h">Fee Preset</b><span className={`mr-tag ${s.fee ? "is-green" : ""}`}>{s.fee ? "2% / 100" : "Select"}</span></div>
              <div className="mr-two"><Field label="Base Fee">{s.fee ? "2%" : <span className="mr-f">Select</span>}</Field><Field label="Bin Step">{s.fee ? "100" : <span className="mr-f">Select</span>}</Field></div>
              <Field id="price" label="Initial Price" active={s.focus === "price"}><b>{s.price || "0.00"}</b><span className="mr-f">SOL/NOVA</span></Field>
              <Field id="amount" label="Base Token Amount" active={s.focus === "amount"}><b>{s.amount || "0.00"}</b><span className="mr-left"><Token t="NOVA" size={18} />NOVA</span></Field>
              <Field label="Quote Token Amount"><b>{s.amount.length > 5 ? "20.00" : "0.00"}</b><span className="mr-left"><Token t="SOL" size={18} />SOL</span></Field>
            </div>
            <div style={{ height: 16 }} />
            <span className={`mr-btn ${s.amount ? "" : "is-off"}`} data-r="submit">Review</span>
          </div>
          <div className="mr-panel" data-r="preview">
            <div className="mr-row"><b className="mr-h">Pool Preview</b>{s.fee && <span className="mr-s mr-m">Bin Step: <b>100</b> &nbsp; Base Fee: <b>2.00%</b></span>}</div>
            {s.amount ? <div style={{ marginTop: 160 }}><Bars shape="Spot" from={0.12} to={0.88} height={250} n={69} /><div className="mr-row mr-s mr-f" style={{ marginTop: 10 }}><span>0.000284</span><span>0.0004 SOL/NOVA</span><span>0.000562</span></div></div> : <div className="mr-empty" style={{ height: 560 }}>Complete your pool setup, and your pool preview will appear here.</div>}
          </div>
        </div>
      )}
      {s.review && <Review title="Review Pool" cta="Create Pool" busy={s.busy} rows={[["Pair", "NOVA-SOL"], ["Base Fee", "2%"], ["Bin Step", "100"], ["Fee Collection Mode", "Base + Quote"], ["Initial Price", "0.0004 SOL"], ["Base Amount", "50,000 NOVA"], ["Quote Amount", "20.00 SOL"]]} />}
    </Shell>
  ),
};

const launchScene = {
  label: "Setting up a DAMM v2 Launch Pool",
  width: 1280,
  initial: { base: "", quote: "", side: "Dual-sided", price: "", amount: "", mode: "Fixed", curve: false, start: "Now", focus: "", review: false, busy: "", toast: null },
  steps: [
    {
      title: "Tokens",
      caption: "Pick your new token and the token people pay with. The rest of the form unlocks after that.",
      actions: [{ cam: "all", wait: 1000 }, { cam: "tokens", wait: 600 }, { to: "base", click: true, set: { base: "NOVA" }, wait: 600 }, { to: "quote-SOL", click: true, set: { quote: "SOL" }, wait: 900 }],
    },
    {
      title: "Supply",
      caption: "Single-sided needs only your token. Buyers bring the SOL as they trade.",
      actions: [{ cam: "supply", wait: 600 }, { to: "price", click: true, set: { focus: "price" }, wait: 250 }, { type: ["price", "0.00004"], wait: 500 }, { to: "side-Single-sided", click: true, set: { side: "Single-sided", focus: "" }, wait: 800 }, { to: "amount", click: true, set: { focus: "amount" }, wait: 250 }, { type: ["amount", "200,000,000"], wait: 900 }, { set: { focus: "" } }],
    },
    {
      title: "Fee Schedule",
      caption: "Start the fee high and let it fall. Snipers pay the most in the first minutes and later buyers pay the normal fee.",
      actions: [{ cam: "fees", wait: 700 }, { to: "mode-Time Scheduler", click: true, set: { mode: "Time Scheduler", curve: true }, wait: 1100 }, { cam: "preview", wait: 2300 }],
    },
    {
      title: "Start Time",
      caption: "Choose when trading opens, so everyone starts at the same moment.",
      actions: [{ cam: "fees", wait: 700 }, { to: "start-Custom", click: true, set: { start: "Custom" }, wait: 1500 }],
    },
    {
      title: "Launch",
      caption: "Review the schedule and the start time, then sign. The pool opens on its own.",
      actions: [{ cam: "all", wait: 500 }, { to: "submit", click: true, set: { review: true }, wait: 400 }, { cam: "review", wait: 1900 }, { to: "confirm", click: true, set: { busy: "Creating pool..." }, wait: 1200 }, { set: { review: false, busy: "", toast: ["Launch pool created", "NOVA-SOL opens Jan 15, 14:00 UTC"] } }, { cam: "all", wait: 2500 }],
    },
  ],
  render: (s) => (
    <Shell page="Create" toast={s.toast}>
      <div className="mr-split">
        <div className="mr-panel" style={{ overflow: "hidden" }}>
          <b className="mr-big">DAMM v2 Launch Pool</b>
          <div className="mr-sep" />
          <div className="mr-two" data-r="tokens">
            <TokenField id="base" label="Base Token" t={s.base} />
            <TokenField id="quote" label="Quote Token" t={s.quote} />
            <div />
            <div className="mr-pills"><span className={on(s.quote === "SOL")} data-r="quote-SOL">SOL</span><span>USDC</span><span>USDT</span></div>
          </div>
          <div className="mr-sep" />
          <div className="mr-stack" data-r="supply" style={{ opacity: s.quote ? 1 : 0.3, transition: "opacity 300ms" }}>
            <Field id="price" label="Initial Price" active={s.focus === "price"}><b>{s.price || "0.00"}</b><span className="mr-f">SOL/NOVA</span></Field>
            <div><span className="mr-label">Liquidity Distribution</span><Segment id="side" options={["Dual-sided", "Single-sided"]} value={s.side} /></div>
            <Field id="amount" label="Base Token Amount" active={s.focus === "amount"}><b>{s.amount || "0.00"}</b><span className="mr-left"><Token t="NOVA" size={18} />NOVA</span></Field>
          </div>
          <div className="mr-sep" />
          <div className="mr-stack" data-r="fees" style={{ opacity: s.quote ? 1 : 0.3, transition: "opacity 300ms" }}>
            <div><span className="mr-label">Base Fee Mode</span><Segment id="mode" options={["Fixed", "Time Scheduler", "Market Cap Scheduler"]} value={s.mode} /></div>
            {s.curve ? (
              <>
                <div className="mr-two"><Field label="Starting Fee">50%</Field><Field label="Ending Fee">1%</Field></div>
                <div className="mr-two"><Field label="Scheduler Type">Exponential</Field><Field label="Total Duration">2 hours</Field></div>
              </>
            ) : (
              <Field label="Base Fee">1%</Field>
            )}
            <div className="mr-two">
              <div><span className="mr-label">Trading Start Time</span><Segment id="start" options={["Now", "Custom"]} value={s.start} /></div>
              {s.start === "Custom" && <Field label="Date and Time">Jan 15, 14:00 UTC</Field>}
            </div>
          </div>
          <div style={{ height: 16 }} />
          <span className={`mr-btn ${s.amount ? "" : "is-off"}`} data-r="submit">Review</span>
        </div>
        <div className="mr-panel" data-r="preview">
          <div className="mr-row"><b className="mr-h">Pool Preview</b>{s.curve && <span className="mr-s mr-m">Fee over time</span>}</div>
          {s.curve ? (
            <svg viewBox="0 0 820 520" style={{ width: "100%", marginTop: 50 }}>
              {[60, 160, 260, 360, 460].map((y, i) => <g key={y}><line x1="60" x2="800" y1={y} y2={y} stroke="#2a2a3c" /><text x="14" y={y + 5} fill="#6c6c89" fontSize="15">{["50%", "37.5%", "25%", "12.5%", "0%"][i]}</text></g>)}
              <path d={`M60 60 ${Array.from({ length: 60 }, (_, i) => `L${60 + (i + 1) * 12.33} ${460 - 400 * Math.pow(0.02, (i + 1) / 60)}`).join(" ")}`} fill="none" stroke="#f54b00" strokeWidth="4" />
              {["Start", "30 min", "1 h", "1 h 30 min", "2 h"].map((t, i) => <text key={t} x={60 + i * 175} y="495" fill="#6c6c89" fontSize="15">{t}</text>)}
            </svg>
          ) : (
            <div className="mr-empty" style={{ height: 560 }}>Complete your pool setup, and your launch pool preview will appear here.</div>
          )}
        </div>
      </div>
      {s.review && <Review title="Review DAMM V2 Launch Pool" cta="Create Pool" busy={s.busy} rows={[["Pair", "NOVA-SOL"], ["Initial price", "0.00004 SOL"], ["Liquidity Distribution", "Single-sided"], ["Base amount", "200,000,000 NOVA"], ["Base Fee Mode", "Time Scheduler"], ["Base fee", "50% to 1% over 2 hours"], ["Start time", "Jan 15, 14:00 UTC"]]} />}
    </Shell>
  ),
};

const LIST = [
  ["SOL", "USDC", "DLMM", "Fee: 0.10% • Bin Step: 10", "2y 3mo", "$4.82M", "$6.10M", "$7.32K", "0.15%"],
  ["MET", "SOL", "DLMM", "Fee: 0.20% • Bin Step: 20", "1y 2mo", "$445.6K", "$200.9K", "$362.86", "0.08%"],
  ["NOVA", "SOL", "DAMM V2", "Fee: 1.00% • Lock: 99.4%", "2d 6h", "$112.4K", "$403.7K", "$4.03K", "3.59%"],
  ["MET", "USDC", "DLMM", "Fee: 0.20% • Bin Step: 20", "1y 2mo", "$218.1K", "$52.3K", "$94.85", "0.04%"],
  ["NOVA", "USDC", "DAMM V2", "Fee: 2.00% • Lock: 80.1%", "2d 5h", "$61.8K", "$71.2K", "$1.42K", "2.30%"],
  ["SOL", "USDC", "DAMM V2", "Fee: 0.25% • Lock: 12.4%", "1y 8mo", "$1.02M", "$388.0K", "$970.00", "0.10%"],
];

const discoverScene = {
  label: "Finding a pool on Discover",
  width: 980,
  initial: { tab: "Top Performers", type: "All", time: "2H", sort: false, row: -1 },
  steps: [
    {
      title: "Browse",
      caption: "Discover lists every pool. Start with a tab such as Trending, New Tokens or Top Performers.",
      actions: [{ cam: "all", wait: 1100 }, { to: "tab-Trending", click: true, set: { tab: "Trending" }, wait: 1000 }, { to: "tab-Top Performers", click: true, set: { tab: "Top Performers" }, wait: 800 }],
    },
    {
      title: "Filter",
      caption: "Show one pool type and set the time frame that the volume and fee columns use.",
      actions: [{ cam: "list-head", wait: 700 }, { to: "type-DLMM", click: true, set: { type: "DLMM" }, wait: 1200 }, { cam: "all", wait: 500 }, { to: "time", click: true, set: { time: "24H" }, wait: 1300 }],
    },
    {
      title: "Compare",
      caption: "Fee/TVL shows how hard each dollar of liquidity works. Read it next to TVL and token age, never alone.",
      actions: [{ cam: "all", wait: 300 }, { to: "col-fee", click: true, set: { sort: true }, wait: 1900 }],
    },
    {
      title: "Open",
      caption: "Select a row to open the pool page, with its price chart, token checks and liquidity.",
      actions: [{ to: "row-0", click: true, set: { row: 0 }, wait: 800 }, { wait: 900 }],
    },
  ],
  render: (s) => {
    const rows = LIST.filter((r) => s.type === "All" || r[2] === s.type).sort((a, b) => (s.sort ? parseFloat(b[8]) - parseFloat(a[8]) : 0));
    const cols = { gridTemplateColumns: "2.6fr 0.8fr 0.8fr 0.8fr 0.8fr 0.8fr" };
    return (
      <Shell page="Discover">
        <div className="mr-page">
          <div style={{ fontSize: 32, lineHeight: "40px", fontWeight: 600 }}>We build liquidity pools</div>
          <div className="mr-m" style={{ fontSize: 15, marginBottom: 26 }}>For Liquidity Providers, Launchpads, and Launches</div>
          <div data-r="list-head">
            <div className="mr-row" style={{ marginBottom: 12 }}>
              <div className="mr-left" style={{ gap: 22, fontSize: 16, fontWeight: 600 }}>{["All", "Favorites", "Top Performers", "Trending", "New Tokens", "RWA"].map((t) => <span key={t} data-r={`tab-${t}`} className={t === s.tab ? "mr-o" : "mr-f"}>{t}</span>)}</div>
              <div className="mr-left"><span className="mr-field" style={{ width: 200, minHeight: 34, padding: "7px 12px" }}><span className="mr-f">Filter Token</span></span><span className="mr-btn is-small is-alt" data-r="time">{s.time}</span></div>
            </div>
            <div style={{ width: 300, marginBottom: 10 }}><Segment id="type" options={["All", "DLMM", "DAMM V2"]} value={s.type} /></div>
          </div>
          <div className="mr-table">
            <div className="mr-tr" style={cols}><span>Pool</span><span>Token Age</span><span>TVL</span><span>Vol</span><span>Fees</span><span data-r="col-fee" className={s.sort ? "mr-o" : ""}>Fee/TVL</span></div>
            {rows.map((r, i) => (
              <div className={`mr-tr ${on(i === s.row)}`} key={r[0] + r[1] + r[2]} style={cols} data-r={`row-${i}`}>
                <span className="mr-left"><Pair a={r[0]} b={r[1]} size={28} /><span><b className="mr-h">{r[0]}-{r[1]}</b> <span className={`mr-tag ${r[2] === "DLMM" ? "" : "is-violet"}`}>{r[2]}</span><div className="mr-s mr-m">{r[3]}</div></span></span>
                <span>{r[4]}</span><span>{r[5]}</span><span>{r[6]}</span><span>{r[7]}</span><b className="mr-g">{r[8]}</b>
              </div>
            ))}
          </div>
        </div>
      </Shell>
    );
  },
};

const DAYS = [0, 0, 12.4, 8.1, -4.2, 15.8, 6.6, 9.3, -11.5, 4.1, 18.2, 7.7, 0, 5.4, 21.6, -6.3, 13.9, 10.2, 8.8, -2.1, 16.4, 12.7, 9.9, 0, 14.2, 11.1, 0, 0];

const portfolioScene = {
  label: "Tracking positions in Portfolio",
  width: 980,
  initial: { filter: "Show All", claimed: false, view: "Line Chart", tab: "Live Positions", toast: null },
  steps: [
    {
      title: "Overview",
      caption: "Portfolio adds up every position and limit order you have across Meteora.",
      actions: [{ cam: "all", wait: 1300 }, { cam: "totals", wait: 1900 }],
    },
    {
      title: "Filter",
      caption: "Filter by product to compare your DLMM positions, limit orders and DAMM v2 positions.",
      actions: [{ cam: "live", wait: 700 }, { to: "filter-DLMM Positions", click: true, set: { filter: "DLMM Positions" }, wait: 1300 }, { to: "filter-Show All", click: true, set: { filter: "Show All" }, wait: 900 }],
    },
    {
      title: "Claim",
      caption: "Claim all fees collects the fees of every position in a pool.",
      actions: [{ cam: "live", wait: 400 }, { to: "claim-0", click: true, wait: 800 }, { set: { claimed: true, toast: ["Fees claimed", "$18.42 sent to your wallet"] }, wait: 2100 }],
    },
    {
      title: "PnL",
      caption: "Switch to Calendar to see the profit or loss you realized each day.",
      actions: [{ set: { toast: null } }, { cam: "totals", wait: 700 }, { to: "view-Calendar", click: true, set: { view: "Calendar" }, wait: 2500 }],
    },
  ],
  render: (s) => {
    const cols = { gridTemplateColumns: "2.3fr 0.9fr 1fr 1.05fr 0.7fr 1.2fr" };
    const rows = [["SOL", "USDC", "DLMM", "2 positions", "$1,840.20", "$18.42", "+4.12%"], ["MET", "SOL", "DLMM", "1 position", "$612.75", "$5.06", "+1.87%"], ["NOVA", "SOL", "DAMM V2", "1 position", "$420.10", "$22.90", "-2.35%"]].filter((r) => s.filter === "Show All" || r[2] === "DLMM");
    return (
      <Shell page="Portfolio" toast={s.toast}>
        <div className="mr-page mr-stack" style={{ gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "270px 1fr", gap: 14 }} data-r="totals">
            <div className="mr-card mr-stack">
              <span className="mr-f">Total Value</span><div style={{ fontSize: 30, lineHeight: "36px", fontWeight: 600 }}>$2,873.05</div>
              <span className="mr-g">+$96.40 (+3.47%)</span>
              <div className="mr-sep" style={{ margin: "6px 0" }} />
              <Row k="Claimable Fees">{s.claimed ? "$27.96" : "$46.38"}</Row>
              <Row k="All-time Deposit">$9,410.00</Row>
              <Row k="Win rate">71%</Row>
              <Row k="Biggest Win"><span className="mr-g">+$84.12</span></Row>
            </div>
            <div className="mr-card">
              <div className="mr-row"><b className="mr-h">Monthly PnL: <span className="mr-g">+$216.30</span></b><div style={{ width: 290 }}><Segment id="view" options={["Line Chart", "Bar Chart", "Calendar"]} value={s.view} /></div></div>
              {s.view === "Calendar" ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 1fr)", gap: 6, marginTop: 16 }}>
                  {DAYS.map((d, i) => <div key={i} style={{ height: 78, borderRadius: 6, padding: "4px 5px", fontSize: 10.5, background: d > 0 ? `rgba(36,201,141,${0.1 + d / 40})` : d < 0 ? `rgba(240,68,56,${0.12 - d / 40})` : "#202031" }}><span className="mr-f">{i + 1}</span><div style={{ marginTop: 22, fontWeight: 600 }}>{d ? `${d > 0 ? "+" : ""}${d}` : "-"}</div></div>)}
                </div>
              ) : (
                <svg viewBox="0 0 800 180" style={{ width: "100%", height: 176, marginTop: 6 }} preserveAspectRatio="none">
                  <path d={`M0 165 ${DAYS.map((_, i) => `L${(i + 1) * 28.5} ${165 - DAYS.slice(0, i + 1).reduce((a, b) => a + b, 0) * 0.66}`).join(" ")}`} fill="none" stroke="#24c98d" strokeWidth="3" />
                </svg>
              )}
            </div>
          </div>
          <div data-r="live">
            <div className="mr-left" style={{ gap: 22, fontSize: 16, fontWeight: 600, margin: "8px 0 14px" }}><span>Live Positions</span><span className="mr-f">Historical</span></div>
            <div className="mr-pills" style={{ marginBottom: 12 }}>{["Show All", "DLMM Pro", "DLMM Positions", "DLMM Limit Orders", "DAMM V2"].map((f) => <span key={f} className={on(f === s.filter)} data-r={`filter-${f}`} style={{ padding: "5px 14px", fontSize: 13 }}>{f}</span>)}</div>
            <div className="mr-table">
              <div className="mr-tr" style={cols}><span>Pool</span><span>Positions</span><span>Your Liquidity</span><span>Claimable Fees</span><span>PnL</span><span /></div>
              {rows.map((r, i) => (
                <div className="mr-tr" style={cols} key={r[0] + r[2]}>
                  <span className="mr-left"><Pair a={r[0]} b={r[1]} size={28} /><b className="mr-h">{r[0]}-{r[1]}</b><span className={`mr-tag ${r[2] === "DLMM" ? "" : "is-violet"}`}>{r[2]}</span></span>
                  <span className="mr-m">{r[3]}</span><b>{r[4]}</b><b>{i === 0 && s.claimed ? "$0.00" : r[5]}</b><b className={r[6][0] === "+" ? "mr-g" : "mr-r"}>{r[6]}</b>
                  <span className={`mr-btn is-small ${i === 0 && s.claimed ? "is-alt" : ""}`} data-r={`claim-${i}`}>Claim all fees</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Shell>
    );
  },
};

const alertScene = {
  label: "Setting an out of range alert",
  initial: { open: false, tab: "Delivery Settings", telegram: false, setup: false, kind: "In Range", boundary: "Both", saved: false, toast: null, ping: false },
  steps: [
    {
      title: "Delivery",
      caption: "Open the bell, verify your wallet and connect Telegram or email.",
      actions: [{ cam: "all", wait: 900 }, { to: "bell", click: true, set: { open: true }, wait: 700 }, { cam: "center", wait: 800 }, { to: "telegram", click: true, set: { telegram: true }, wait: 1400 }],
    },
    {
      title: "Setup",
      caption: "Select the bell on a DLMM position to set up its alerts.",
      actions: [{ set: { open: false } }, { cam: "position", wait: 800 }, { to: "set-alert", click: true, wait: 600 }, { set: { setup: true } }, { cam: "setup", wait: 900 }],
    },
    {
      title: "Trigger",
      caption: "Out Of Range tells you when a position stops earning. Watch the lower price, the upper price or both.",
      actions: [{ cam: "setup", wait: 300 }, { to: "kind-Out Of Range", click: true, set: { kind: "Out Of Range" }, wait: 900 }, { to: "boundary-Lower", click: true, set: { boundary: "Lower" }, wait: 900 }, { to: "boundary-Both", click: true, set: { boundary: "Both" }, wait: 900 }],
    },
    {
      title: "Save",
      caption: "Save the alert. The message arrives once the price has stayed outside your range for the time you set.",
      actions: [{ cam: "setup", wait: 300 }, { to: "save", click: true, wait: 700 }, { set: { setup: false, saved: true, toast: ["Alert created", "SOL-USDC, Out Of Range"] } }, { cam: "all", wait: 1900 }, { set: { toast: ["Telegram", "Your SOL-USDC position is out of range"], ping: true }, wait: 2600 }],
    },
  ],
  render: (s) => (
    <>
      <Pool
        kind="dlmm"
        tabs={["Create Position", "Limit Order", "Swap"]}
        tab="Create Position"
        bottomTabs={["Positions", "Limit Orders", "History"]}
        toast={s.toast}
        overlay={<Band from={0.05} to={0.95} show />}
        form={<RangeForm s={{ sol: "", shape: "Spot", from: 0.05, to: 0.95 }} />}
        bottom={<Position title="145.34 - 154.66" sub={s.ping ? <span className="mr-r">Out of range</span> : <span className="mr-g">In range</span>} stats={[["Your Liquidity", "$920.10"], ["Claimable Fees", "$9.21"], ["PnL", "+2.06%", "mr-g"]]} actions={<span className={`mr-bell ${on(s.saved)}`} data-r="set-alert"><Bell /></span>} />}
      />
      {s.open && (
        <div className="mr-card" data-r="center" style={{ position: "absolute", top: 52, right: 90, width: 380, zIndex: 20 }}>
          <b className="mr-big">Alert Center</b>
          <div style={{ height: 12 }} />
          <Segment id="alert-tab" options={["Inbox", "Delivery Settings"]} value={s.tab} />
          <div style={{ height: 14 }} />
          <p className="mr-m mr-s">Set up the platform that will notify you</p>
          <div style={{ height: 10 }} />
          <div className="mr-field" data-r="telegram"><b>Telegram</b>{s.telegram ? <span className="mr-tag is-green">Connected</span> : <span className="mr-o">Connect</span>}</div>
          <div style={{ height: 8 }} />
          <div className="mr-field"><b>Email</b><span className="mr-f">Enter alert email</span></div>
        </div>
      )}
      {s.setup && (
        <div className="mr-modal">
          <div data-r="setup">
            <b className="mr-big">Setup alert for SOL-USDC</b>
            <div style={{ height: 14 }} />
            <Segment id="kind" options={["In Range", "Out Of Range", "PnL"]} value={s.kind} />
            <div style={{ height: 14 }} />
            <Bars from={0.05} to={0.95} height={70} />
            <div style={{ height: 14 }} />
            <span className="mr-label">Boundary</span>
            <Segment id="boundary" options={["Lower", "Upper", "Both"]} value={s.boundary} />
            <div style={{ height: 12 }} />
            <div className="mr-two"><Field label="Out Of Range Duration">2 minutes</Field><Field label="Cooldown between alerts">10 minutes</Field></div>
            <div style={{ height: 16 }} />
            <span className="mr-btn" data-r="save">Save</span>
          </div>
        </div>
      )}
    </>
  ),
};

const SCENES = {
  "dlmm-position": rangeScene("dlmm"),
  "dlmm-pro-position": rangeScene("pro"),
  "damm-v2-position": dammPosition,
  swap: swapScene,
  "limit-order": limitScene,
  "create-pool": createScene,
  "launch-pool": launchScene,
  discover: discoverScene,
  portfolio: portfolioScene,
  alerts: alertScene,
};

// The state a step starts from, so a reader can jump to any step.
const stateBefore = (scene, step) =>
  scene.steps.slice(0, step).flatMap((s) => s.actions).reduce(
    (state, { set, type }) => ({ ...state, ...set, ...(type ? { [type[0]]: type[1] } : {}) }),
    scene.initial,
  );

// ---------------------------------------------------------------------------------------------- Player

export const AppReplica = ({ scene: name }) => {
  const scene = SCENES[name];
  const W = scene.width ?? WIDTH;
  const H = W * 0.625;
  const view = useRef(null);
  const stage = useRef(null);
  const run = useRef({ id: 0, playing: false, visible: false });
  const [state, setState] = useState(scene.initial);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(false);
  const [cam, setCam] = useState({ id: "all" });
  const [box, setBox] = useState({ k: 0.5, x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: W * 0.62, y: H * 0.7, down: false });

  // An element's place on the unscaled stage, whatever the camera is doing.
  const place = (id) => {
    const el = stage.current?.querySelector(`[data-r="${id}"]`);
    if (!el) return null;
    const outer = stage.current.getBoundingClientRect();
    const inner = el.getBoundingClientRect();
    const k = outer.width / W;
    return { x: (inner.left - outer.left) / k, y: (inner.top - outer.top) / k, w: inner.width / k, h: inner.height / k };
  };

  const inView = (target) => {
    const outer = view.current.getBoundingClientRect();
    const inner = stage.current.getBoundingClientRect();
    const k = inner.width / W;
    const x = inner.left - outer.left + (target.x + target.w / 2) * k;
    const y = inner.top - outer.top + (target.y + target.h / 2) * k;
    return x > 16 && x < outer.width - 16 && y > 16 && y < outer.height - 16;
  };

  // Zooms to fit the element, unless a zoom is given.
  const frame = ({ id, zoom }) => {
    const { clientWidth: vw, clientHeight: vh } = view.current;
    const fit = Math.max(vw / W, vh / H);
    const target = id === "all" ? null : place(id);
    const k = zoom ?? (target ? Math.max(fit, Math.min(1.3, vw / (target.w + 48), vh / (target.h + 40))) : fit);
    const center = target ? { x: target.x + target.w / 2, y: target.y + target.h / 2 } : { x: W / 2, y: H / 2 };
    const clamp = (value, size, view) => Math.min(0, Math.max(view - size * k, value));
    setBox({ k, x: clamp(vw / 2 - center.x * k, W, vw), y: clamp(vh / 2 - center.y * k, H, vh) });
  };

  useEffect(() => {
    frame(cam);
    const observer = new ResizeObserver(() => frame(cam));
    observer.observe(view.current);
    return () => observer.disconnect();
  }, [cam]);

  const play = async (from) => {
    const id = ++run.current.id;
    const alive = () => run.current.id === id;
    const sleep = async (ms) => {
      for (let left = ms; left > 0 && alive(); ) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        if (run.current.playing && run.current.visible) left -= 50;
      }
    };
    for (let i = from; alive(); i = (i + 1) % scene.steps.length) {
      setStep(i);
      setState(stateBefore(scene, i));
      await sleep(60);
      for (const action of scene.steps[i].actions) {
        if (!alive()) return;
        const target = action.to && place(action.to);
        const next = action.cam ? { id: action.cam } : target && !inView(target) && { id: action.to, zoom: stage.current.getBoundingClientRect().width / W };
        if (next) {
          setCam(next);
          frame(next);
          await sleep(950);
        }
        if (action.to) {
          if (target) setCursor({ x: target.x + target.w * 0.5, y: target.y + target.h * 0.5, down: false });
          await sleep(700);
        }
        if (action.click) {
          setCursor((c) => ({ ...c, down: true }));
          await sleep(170);
          setCursor((c) => ({ ...c, x: c.x + (action.drag ?? 0), down: Boolean(action.drag) }));
        }
        if (!alive()) return;
        if (action.set) {
          setState((s) => ({ ...s, ...action.set }));
          await sleep(action.drag ? 700 : 50);
        }
        if (action.drag) setCursor((c) => ({ ...c, down: false }));
        if (action.type) {
          const [key, text] = action.type;
          for (let n = 1; n <= text.length && alive(); n++) {
            setState((s) => ({ ...s, [key]: text.slice(0, n) }));
            await sleep(110);
          }
        }
        await sleep(action.wait ?? 0);
      }
      await sleep(900);
    }
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    setPlaying(!reduced);
    run.current.playing = !reduced;
    if (!reduced) play(0);
    const observer = new IntersectionObserver(([entry]) => (run.current.visible = entry.isIntersecting), { threshold: 0.35 });
    observer.observe(view.current);
    return () => {
      run.current.id++;
      observer.disconnect();
    };
  }, []);

  const toggle = () => {
    const next = !playing;
    run.current.playing = next;
    setPlaying(next);
    if (next && still) {
      setStill(false);
      play(step);
    }
  };

  const jump = (i) => {
    if (still) {
      // Without motion, a step shows its result.
      setStep(i);
      setState(stateBefore(scene, i + 1));
      setCam({ id: "all" });
      return;
    }
    run.current.playing = true;
    setPlaying(true);
    play(i);
  };

  return (
    <figure className={`mr not-prose ${still ? "mr-still" : ""}`} aria-label={`${scene.label}, on sample data`}>
      <div className="mr-view" ref={view} aria-hidden="true">
        <div className="mr-stage" ref={stage} style={{ width: W, height: H, transform: `translate(${box.x}px, ${box.y}px) scale(${box.k})` }}>
          {scene.render(state)}
          {!still && <span className={`mr-cursor ${cursor.down ? "is-down" : ""}`} style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.down ? 0.8 : 1})` }} />}
        </div>
      </div>
      <div className="mr-bar">
        {scene.steps.map(({ title }, i) => (
          <button key={title} type="button" className={`mr-chip ${on(i === step)}`} aria-pressed={i === step} onClick={() => jump(i)}><b>{i + 1}</b>{title}</button>
        ))}
      </div>
      <figcaption className="mr-foot">
        <span className="mr-caption">{scene.steps[step].caption}</span>
        <button type="button" className="mr-play" onClick={toggle}>{playing ? "Pause" : "Play"}</button>
      </figcaption>
    </figure>
  );
};
