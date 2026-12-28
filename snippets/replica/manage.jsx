// Managing an open DLMM position and setting alerts on it.
import { DEPTH, PRICE, priceAt } from "/snippets/replica/chart.jsx";
import { NoPositions, PoolPage, PositionForm, PositionsTable } from "/snippets/replica/dlmm.jsx";
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { AmountField, Button, Divider, Hint, Segmented, StrategyIcon, Toggle, Token, num, tw, usd } from "/snippets/replica/ui.jsx";

const X = "#5C3AD4";
const Y = "#06AED4";

// Line icons that only these screens use.
const PATHS = {
  close: "M18 6 6 18M6 6l12 12",
  copy: "M7.5 3h7.1c2.24 0 3.36 0 4.216.436a4 4 0 0 1 1.748 1.748C21 6.04 21 7.16 21 9.4v7.1M6.2 21h8.1c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874c.218-.428.218-.988.218-2.108V9.7c0-1.12 0-1.68-.218-2.108a2 2 0 0 0-.874-.874C15.98 6.5 15.42 6.5 14.3 6.5H6.2c-1.12 0-1.68 0-2.108.218a2 2 0 0 0-.874.874C3 8.02 3 8.58 3 9.7v8.1c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874C4.52 21 5.08 21 6.2 21z",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  down: "m6 9 6 6 6-6",
  right: "m9 18 6-6-6-6",
  arrow: "M5 12h14M12 5l7 7-7 7",
  inbox: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
  sliders: "M14 17H5M19 7h-9M20 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M10 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-4M12 8h.01",
  bell: "M10.268 21a2 2 0 0 0 3.464 0M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
  shield: "M12 9v1.258M16 3v5.46M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5zM3 15h7M3 9h12.142M8 15v6M8 3v6",
};
const Glyph = ({ n, w = 16, className = "" }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={tw(`shrink-0 ${className}`)}><path d={PATHS[n]} /></svg>
);

const Triangle = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" fill="#f79009" stroke="#f79009" />
    <path d="M12 9v4M12 17h.01" fill="none" stroke="#000" />
  </svg>
);

const Spin = ({ color = "#f76727" }) => <span className={tw("size-4 shrink-0 animate-spin rounded-full border-2 border-[rgba(248,130,78,0.25)]")} style={{ borderTopColor: color }} />;

/* The management panel */

const binRange = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

// The app's bin chart. "share" colors part of each bin, the rest is what stays in the position.
// "held" is what a bin holds and "added" is a new deposit, drawn lighter on top of it.
const Bins = ({ from, to, window: kept, share = 1, height = 130, dashed, held = () => 1, added = () => 0 }) => {
  const bins = binRange(from, to);
  const pitch = 363 / bins.length;
  const width = pitch * 0.72;
  const floor = height - 32;
  const unit = floor / 1.8 / Math.max(...bins.map((bin) => held(bin) + added(bin)));
  const poolInView = from <= 0 && to >= 0;
  const x = (0.5 - from) * pitch;
  return (
    <svg width="363" height={height} viewBox={`0 0 363 ${height}`} fontFamily="Inter, sans-serif">
      {bins.map((bin, i) => {
        const selected = !kept || (bin >= kept[0] && bin <= kept[1]);
        const full = held(bin) * unit;
        const extra = added(bin) * unit;
        const part = selected ? full * share : 0;
        const left = i * pitch + (pitch - width) / 2;
        return (
          <g key={bin}>
            {part < full && <rect x={left} y={floor - full + part} width={width} height={full - part} rx={Math.min(5, width / 2)} fill="#30314F" />}
            {part > 0 && <rect className="replica-move" x={left} y={floor - full} width={width} height={part} rx={Math.min(5, width / 2)} fill={bin > 0 ? X : Y} />}
            {extra > 0 && <rect x={left} y={floor - full - extra} width={width} height={extra} rx={Math.min(5, width / 2)} fill={bin > 0 ? "rgba(111, 97, 192, 0.2)" : "rgba(6, 174, 212, 0.2)"} />}
          </g>
        );
      })}
      <rect y={floor} width="363" height="1" fill="#565676" />
      {[0, 1, 2, 3, 4].map((i) => <text key={i} x={[0, 91, 181.5, 272, 363][i]} y={floor + 21} textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} fontSize="12" fill="#6c6c89">{num(priceAt(from + ((to - from) * i) / 4))}</text>)}
      {poolInView && (
        <>
          <line x1={x} x2={x} y1="4" y2={floor} stroke="#fff" strokeWidth="2" strokeDasharray={dashed ? "6 2" : undefined} />
          <rect x={x - 45} y="1" width="90" height="34" rx="6" fill="#2a2a3c" />
          <text x={x} y="15" textAnchor="middle" fontSize="10" fontWeight="500" fill="#f9f9fb">Pool Price</text>
          <text x={x} y="29" textAnchor="middle" fontSize="10" fontWeight="500" fill="#f9f9fb">{num(PRICE)} USDC/SOL</text>
        </>
      )}
    </svg>
  );
};

// The slider under the bins. "at" holds the two handle positions from 0 to 1.
const Slider = ({ at }) => (
  <div className={tw("relative flex h-4 w-full items-center")}>
    <div className={tw("relative h-1 grow rounded-full bg-[#30314F]")}>
      <div className={`${tw("absolute h-full rounded-full bg-v2-gray-700")} replica-move`} style={{ left: `${at[0] * 100}%`, right: `${(1 - at[1]) * 100}%` }} />
    </div>
    {at.map((p, i) => <span key={i} className={`${tw("absolute block h-5 w-5 rounded-full border-[2px] border-v2-base-1 bg-v2-gray-700 shadow-[0_2px_10px]")} replica-move`} style={{ left: `calc(${p * 100}% - ${p * 20}px)` }} />)}
  </div>
);

const GraphLegend = () => (
  <div className={tw("mb-2 ml-[1px] flex min-w-0 items-center justify-between gap-4 text-[11px] text-v2-text-tertiary")}>
    <div className={tw("flex min-w-0 items-center gap-4")}>
      {[["SOL", X], ["USDC", Y]].map(([t, color]) => <div key={t} className={tw("flex min-w-0 items-center gap-1.5")}><div className={tw("h-2.5 w-2.5 shrink-0 rounded-full")} style={{ backgroundColor: color }} />{t}</div>)}
    </div>
    <span className={tw("flex min-w-0 items-center gap-1 text-xs text-v2-text-tertiary")}>USDC/SOL<Icon n="swap" w={14} /></span>
  </div>
);

const Holding = ({ t, amount, worth, className = "text-v2-text-secondary" }) => (
  <div className={tw("flex items-center gap-1.5")}>
    <Token t={t} size={16} />
    <div className={tw("flex items-center gap-1")}>
      <span className={tw(`text-xs font-medium ${className}`)}>{amount}</span>
      {worth > 0 && <span className={tw("whitespace-pre text-xs text-v2-text-tertiary")}>({usd(worth)})</span>}
    </div>
  </div>
);

const Summary = ({ p }) => {
  const total = p.sol * PRICE + p.usdc;
  const out = p.to < 0 || p.from > 0;
  return (
    <div data-r="summary" className={tw("rounded-t-lg pt-3 pb-3 px-4 flex flex-col gap-1")} style={{ background: "linear-gradient(180deg, #332660 0%, #1A1333 41.02%)" }}>
      <div className={tw("flex items-center justify-between")}>
        <div className={tw("flex items-center gap-2")}>
          <span className={tw("text-[17px] font-semibold text-v2-text-primary")}>{num(priceAt(p.from))} - {num(priceAt(p.to))}</span>
          {out && <span className={tw("inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-warning/10 text-warning")}><Triangle /><span className={tw("text-xxs font-medium")}>Out Of Range</span></span>}
          <span className={tw("text-v2-text-tertiary")}><Icon n="external" w={14} /></span>
        </div>
        <span className={tw("text-v2-text-tertiary")}><Glyph n="close" /></span>
      </div>
      <div className={tw("flex min-w-0 items-center gap-1.5")}>
        <span className={tw("text-xxs text-v2-text-tertiary")}>USDC/SOL</span>
        <span className={tw("text-xxs text-v2-text-tertiary")}>•</span>
        <span className={tw("text-xs text-v2-text-tertiary underline decoration-dashed underline-offset-[2px]")}>2 days ago</span>
      </div>
      <div className={tw("flex items-center gap-3")}>
        <span className={tw("shrink-0 text-xs text-v2-text-tertiary")}>PnL</span>
        <div className={tw("flex items-center gap-1")}>
          <span className={tw("border-b border-dashed border-v2-success-primary/30 text-xs font-medium leading-4 text-v2-success-primary")}>+{usd(p.pnl)}</span>
          <span className={tw("text-xs font-normal leading-4 text-v2-success-primary")}>(+{num((p.pnl / total) * 100)}%)</span>
        </div>
      </div>
      <div className={tw("h-px bg-[#2B214C] my-2")} />
      <div className={tw("flex flex-wrap gap-4")}>
        <div className={tw("flex flex-col gap-1 flex-1 min-w-[140px]")}>
          <div className={tw("text-xs text-v2-text-secondary")}>Your Liquidity</div>
          <div className={tw("text-sm font-medium text-v2-text-primary")}>{usd(total)}</div>
          <Holding t="SOL" amount={p.sol ? num(p.sol, 3) : "0"} worth={p.sol * PRICE} />
          <Holding t="USDC" amount={num(p.usdc)} worth={p.usdc} />
        </div>
        <div className={tw("flex flex-col gap-1 flex-1 min-w-[140px]")}>
          <div className={tw("text-xs text-v2-text-secondary")}>Claimable Fees</div>
          <div className={tw("text-sm font-medium text-v2-text-primary")}>{usd(p.fees)}</div>
          <Holding t="SOL" amount={p.fees ? "0.015" : "0"} worth={p.fees / 2} />
          <Holding t="USDC" amount={p.fees ? num(p.fees / 2) : "0"} worth={p.fees / 2} />
        </div>
      </div>
    </div>
  );
};

const TABS = [["add-liquidity", "Add"], ["rebalance", "Rebalance"], ["withdraw", "Withdraw"]];

const PanelTabs = ({ value }) => (
  <div className={tw("flex flex-col border-b border-v2-border-secondary bg-v2-base-0 rounded-t-lg")}>
    <div className={tw("flex items-start justify-between px-4 pt-2")}>
      <div className={tw("relative flex w-full justify-start gap-6")}>
        {TABS.map(([id, label]) => (
          <span key={id} data-r={`panel-${id}`} className={tw(`relative pb-2 text-sm font-semibold leading-6 ${id === value ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>
            {label}
            {id === value && <span className={tw("absolute inset-x-0 bottom-0 h-0.5 bg-v2-accent-500")} />}
          </span>
        ))}
      </div>
      <span className={tw("flex items-center rounded-full bg-v2-border-secondary p-[4px] text-highlight")} style={{ fill: "currentColor" }}><Icon n="refresh" w={12} /></span>
    </div>
  </div>
);

// The pool's liquidity over the position's range, with the bin at the pool price after it.
const PoolLiquidity = ({ from, to }) => {
  const bins = [...binRange(from, to), 0];
  const pitch = 363 / bins.length;
  return (
    <svg width="363" height="80" viewBox="0 0 363 80" fontFamily="Inter, sans-serif">
      {bins.map((bin, i) => {
        const h = (DEPTH[bin + 47] ?? DEPTH[0]) * 1.3;
        return <rect key={bin} x={(i + 0.14) * pitch} y={49 - h} width={pitch * 0.72} height={h} fill={bin ? "#434360" : "#2A2A3C"} />;
      })}
      {[0, 1, 2, 3, 4].map((i) => <text key={i} x={[0, 91, 181.5, 272, 363][i]} y="71" textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} fontSize="12" fill="#8585A1">{num(priceAt(bins[Math.round(((bins.length - 1) * i) / 4)]))}</text>)}
    </svg>
  );
};

// A price of the position's range, which can't be changed.
const RangeField = ({ label, bin }) => (
  <div className={tw("flex flex-col space-y-1.5")}>
    <div className={tw("ml-0.5 flex items-center gap-1")}>
      <span className={tw("text-xs font-medium text-v2-text-secondary")}>{label}</span>
      <span className={tw("p-0.5 text-v2-text-secondary")}><Glyph n="copy" w={12} /></span>
    </div>
    <div className={tw("flex h-10 flex-row items-stretch overflow-hidden rounded-lg border border-v2-border-secondary text-xsm font-medium text-v2-text-primary")}>
      <div className={tw("flex flex-1 items-center bg-v2-base-1 px-3 opacity-50")}>{num(priceAt(bin))}</div>
      <div className={tw("w-px bg-v2-border-secondary")} />
      <div className={tw("flex flex-[0.6] min-w-[60px] items-center bg-v2-base-1 px-3 opacity-50")}>{num((1.001 ** bin - 1) * 100)}%</div>
    </div>
  </div>
);

// The USDC that a deposit puts in one bin of the position's range. Curve puts more in the bins closer to the pool price.
const deposit = (amount, shape, bin) => (shape === "Curve" ? (amount * (bin + 53)) / 861 : amount / 41);

const AddTab = ({ s, p, wallet }) => {
  const amount = parseFloat(s.add) || 0;
  return (
    <div className={tw("flex flex-col")}>
      <div data-r="add-graph" className={tw("flex flex-col space-y-3")}>
        <div>
          <GraphLegend />
          <Bins from={p.from} to={p.to} height={142} dashed held={p.held} added={(bin) => deposit(amount, s.addShape, bin)} />
        </div>
        <PoolLiquidity from={p.from} to={p.to} />
      </div>
      <div className={tw("mt-3 flex flex-col gap-3 pt-1")}>
        <div className={tw("flex flex-col gap-2.5")}>
          <RangeField label="Min Price" bin={p.from} />
          <RangeField label="Max Price" bin={p.to} />
        </div>
        <span className={tw("flex items-center gap-1 text-xs font-medium text-v2-text-primary")}><Hint offset="underline-offset-2" className="ml-0.5 font-normal text-v2-text-secondary">Total Bins:</Hint>{p.to - p.from + 1}</span>
      </div>
      <Divider />
      <div data-r="add-form" className={tw("flex flex-col")}>
        <div className={tw("flex flex-col gap-2")}>
          <div className={tw("flex items-center justify-between")}>
            <span className={tw("text-sm font-medium text-v2-text-primary")}>Amount</span>
            <span className={tw("flex items-center gap-1.5 text-xs font-medium text-v2-text-secondary opacity-50")}><Toggle />Auto-Fill</span>
          </div>
          <div className={tw("opacity-60")}><AmountField id="add-sol" t="SOL" value="" balance={wallet[0]} /></div>
          <div className={tw(s.busy ? "opacity-60" : "")}><AmountField id="add-usdc" t="USDC" value={s.add} worth={amount} balance={wallet[1]} active={s.focus === "usdc"} /></div>
        </div>
        <Divider className="mt-4 mb-3" />
        <div className={tw("flex flex-col gap-2")}>
          <Hint offset="underline-offset-2" className="self-start text-sm font-medium text-v2-text-primary decoration-v2-text-secondary">Strategy</Hint>
          <Segmented id="add-strategy" options={["Spot", "Curve", "Bid Ask"]} value={s.addShape} icons={(o, on) => <StrategyIcon shape={o} on={on} />} />
        </div>
        <Divider />
        <Button id="add-liquidity" variant={amount && !s.busy ? "primary" : "disabled"} className="mt-4 mb-1 w-full">{s.busy ? <><Spin />{s.busy}</> : "Add Liquidity"}</Button>
      </div>
    </div>
  );
};

const Row = ({ label, children }) => (
  <div className={tw("flex justify-between flex-row gap-1")}>
    <span className={tw("text-v2-text-secondary font-medium text-sm")}>{label}</span>
    <div className={tw("flex items-center flex-wrap justify-end gap-x-1 text-v2-text-primary")}>{children}</div>
  </div>
);

const RebalanceTab = ({ s, p }) => (
  <div className={tw("flex flex-col")}>
    <div data-r="graph">
      <GraphLegend />
      <Bins from={p.from} to={p.to} held={p.held} />
    </div>
    <div className={tw("flex flex-col space-y-1")}>
      <p className={tw("m-0 text-xs text-v2-text-secondary leading-relaxed")}>Adjusts liquidity and claims fees, centering the Active Bin (Current Price) within the new price range</p>
      <div className={tw("flex items-center justify-end pb-1")}>
        <span className={tw("text-v2-text-secondary text-xs pr-1.5 font-medium")}>Price Impact</span>
        <span className={tw("flex items-center rounded-full border border-v2-border-tertiary bg-v2-base-1 px-2 py-1 text-xs text-highlight")}><Glyph n="sliders" w={14} className="mr-1.5" />1.5%</span>
      </div>
    </div>
    <div data-r="new-range" className={tw("bg-v2-base--1 p-3 rounded-lg mb-3")}>
      <div className={tw("flex flex-col mb-2")}>
        <div className={tw("flex items-start justify-between")}>
          <span className={tw("text-sm font-semibold text-title/90 mb-2")}>New Range</span>
          <div className={tw("flex items-start space-x-6 text-xs font-medium")}>
            {[["SOL", "#6267AB"], ["USDC", Y]].map(([t, color]) => <div key={t} className={tw("flex items-center space-x-1.5")}><div className={tw("w-3 h-3 rounded-full")} style={{ backgroundColor: color }} /><span className={tw("text-v2-text-primary")}>{t}</span></div>)}
          </div>
        </div>
        <div className={tw("flex flex-wrap items-center gap-x-2 gap-y-1 text-xs")}>
          {[["SOL", "1.996", "119.62"], ["USDC", "119.98", "119.98"]].map(([t, amount, worth], i) => (
            <div key={t} className={tw("flex items-center gap-x-2")}>
              {i > 0 && <span className={tw("text-v2-text-primary")}>+</span>}
              <div className={tw("flex items-center")}><Token t={t} size={16} /><span className={tw("text-v2-text-primary px-1")}>{amount} {t}</span><span className={tw("text-v2-text-secondary")}>(${worth})</span></div>
            </div>
          ))}
        </div>
      </div>
      <div className={tw("overflow-hidden")} style={{ marginLeft: -6, marginRight: -6 }}><Bins from={-20} to={20} dashed /></div>
    </div>
    <div data-r="new-strategy" className={tw("flex flex-col space-y-2 mb-5 pt-2")}>
      <span className={tw("text-sm font-semibold text-title/90")}>Select New Strategy</span>
      <Segmented id="rebalance-strategy" options={["Spot", "Curve", "Bid Ask"]} value={s.shape} icons={(o, on) => <StrategyIcon shape={o} on={on} />} />
    </div>
    <div data-r="breakdown" className={tw("flex flex-col space-y-3 pb-5 text-sm")}>
      <Row label="Current Position">{p.sol ? "1.996" : "0"} SOL <span>+</span> {num(p.usdc)} USDC <span className={tw("text-v2-text-secondary")}>({usd(p.sol * PRICE + p.usdc)})</span></Row>
      <Row label="Rebalanced Position">1.996 SOL <span>+</span> 119.98 USDC <span className={tw("text-v2-text-secondary")}>($239.60)</span></Row>
      <Row label="Swaps Required">
        {p.sol ? <span className={tw("text-v2-text-secondary")}>No swap</span> : <>120.02 USDC<Glyph n="arrow" />1.996 SOL <span className={tw("text-v2-text-secondary text-sm")}>(via Jupiter)</span></>}
      </Row>
      <Row label="Fees Claimed upon Rebalance">
        {p.fees ? <>0.015 SOL <span>+</span> 0.92 USDC <span className={tw("text-v2-text-secondary")}>($1.84)</span></> : <span className={tw("text-v2-text-secondary")}>No fees or rewards to claim</span>}
      </Row>
      <div className={tw("flex bg-[#272943] p-3 rounded-lg items-center")}>
        <svg width="16" height="16" viewBox="0 0 20 20" className={tw("text-v2-text-secondary mr-3 shrink-0")}><path fillRule="evenodd" clipRule="evenodd" d="M20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10ZM9.92241 12.7161C9.33883 12.7166 8.86044 12.2546 8.83983 11.6715L8.5861 4.52054C8.57553 4.22663 8.68548 3.94172 8.88952 3.73028C9.09356 3.51884 9.37477 3.3999 9.66868 3.3999H10.1761C10.47 3.3999 10.7513 3.51884 10.9553 3.73028C11.1593 3.94172 11.2693 4.22664 11.2587 4.52054L11.005 11.6715C10.9844 12.2546 10.506 12.7166 9.92241 12.7161ZM9.92228 16.772C10.7633 16.772 11.4447 16.0906 11.4447 15.2496C11.4447 14.4086 10.7633 13.7272 9.92228 13.7272C9.08128 13.7272 8.3999 14.4086 8.3999 15.2496C8.3999 16.0906 9.08128 16.772 9.92228 16.772Z" fill="currentColor" /></svg>
        <span className={tw("text-v2-text-secondary text-xs")}>Rebalancing may cause any impermanent loss to be realized. Please review carefully before proceeding.</span>
      </div>
    </div>
    <div data-r="rebalance" className={tw("inline-flex items-center justify-center rounded-lg bg-v2-accent-400-base px-4 py-[0.625rem] text-sm font-medium text-v2-primary-950 shadow-xs")}>{s.busy || "Rebalance"}</div>
  </div>
);

const SIDES = { quote: { window: [-20, -1], at: [0, 0.475], range: [-20, -1] }, base: { window: [1, 20], at: [0.525, 1], range: [1, 20] } };

const ZapOut = ({ s }) => (
  <div data-r="zap" className={`${tw("flex flex-col gap-1.5 pt-3")} replica-in`}>
    <div className={tw("flex items-center justify-between gap-3")}>
      <span className={tw("ml-0.5 text-xs font-medium text-v2-text-secondary")}>You Receive</span>
      <div className={tw("flex items-center gap-1 rounded-full bg-v2-base--1 px-1.5 py-0.5")}>
        <img src="/assets/replica/jupiter.svg" alt="" style={{ width: 10, height: 10 }} />
        <span className={tw("text-xxs font-semibold text-v2-text-secondary")}>Swap via Jupiter</span>
      </div>
    </div>
    <div className={tw("flex items-center justify-between gap-2 rounded-md border border-v2-border-secondary bg-v2-base-1 px-3 py-2")}>
      <div className={tw("grid w-max shrink-0 grid-cols-2 gap-1")}>
        {["USDC", "SOL"].map((t) => (
          <span key={t} className={tw(`inline-flex h-7 items-center justify-center gap-1 rounded-lg border px-2 text-xxs font-semibold ${t === "USDC" ? "border-v2-accent-500 bg-v2-accent-500/10 text-v2-text-primary" : "border-v2-border-secondary text-v2-text-secondary"}`)}><Token t={t} size={14} />{t}</span>
        ))}
      </div>
      <div className={tw("flex shrink-0 items-center gap-1")}>
        <span className={tw("whitespace-nowrap text-sm font-semibold text-v2-text-primary")}>119.8</span>
        <span className={tw("whitespace-nowrap text-xs text-v2-text-tertiary")}>(~$119.80)</span>
      </div>
    </div>
    <div className={tw("mt-0.5 flex flex-col gap-2")}>
      <p className={tw("m-0 text-xs leading-5 text-v2-text-secondary")}><span className={tw("font-medium text-v2-text-primary")}>0.998 SOL</span> will be swapped into <span className={tw("font-medium text-v2-text-primary")}>59.81 USDC</span>.</p>
      <div className={tw("flex w-full items-center gap-3 text-v2-text-secondary")}>
        <span className={tw("h-px flex-1 bg-v2-border-secondary")} />
        <span className={tw("flex items-center gap-1 text-xs font-medium")}>View more<Glyph n="down" w={14} /></span>
        <span className={tw("h-px flex-1 bg-v2-border-secondary")} />
      </div>
    </div>
    <Button id="zap-close" className="mt-1.5 w-full">{s.busy ? <><Spin />{s.busy}</> : "Zap Out & Close Position"}</Button>
  </div>
);

const WithdrawTab = ({ s, p }) => {
  const side = SIDES[s.side];
  const share = s.pct / 100;
  // Each side holds 20 of the 20.5 bins' worth of its token; the price bin keeps the rest.
  const sol = s.side === "quote" ? 0 : p.sol * share * (side ? 20 / 20.5 : 1);
  const usdc = s.side === "base" ? 0 : p.usdc * share * (side ? 20 / 20.5 : 1);
  const [from, to] = side ? side.range : [-20, 20];
  const full = !side && s.pct === 100;
  const amount = (n) => (n ? String(+n.toFixed(n < 1 ? 6 : 3)) : "0");
  return (
    <div className={tw("flex flex-col")}>
      <div data-r="withdraw-controls">
      <div>
        <GraphLegend />
        <div className={tw("relative")}>
          <Bins from={-20} to={20} window={side?.window} share={share} />
          <div className={tw("absolute bottom-6 w-full")}><Slider at={side ? side.at : [0, 1]} /></div>
        </div>
      </div>
      <div data-r="sides" className={tw("mt-3 flex w-full items-center gap-2")}>
        {[["quote", "USDC"], ["base", "SOL"]].map(([id, t]) => (
          <div key={id} data-r={`side-${t}`} className={tw(`flex h-8 min-w-0 flex-1 items-center justify-center gap-1 rounded-lg border px-2 text-xxs font-semibold ${s.side === id ? "border-v2-accent-500 bg-v2-accent-500/10 text-v2-text-primary" : "border-v2-border-secondary text-v2-text-secondary"}`)}>
            <Token t={t} size={14} />{t} only
          </div>
        ))}
      </div>
      <div className={tw("mt-2 flex items-center justify-between gap-2")}>
        <div className={tw("flex flex-wrap items-center gap-1")}>
          {[25, 50, 75, 100].map((n) => <span key={n} data-r={`pct-${n}`} className={tw(`rounded-lg px-2 py-0.5 text-xxs font-semibold ${s.pct === n ? "bg-v2-base-2 text-v2-text-primary" : "bg-v2-base-1 text-v2-text-secondary"}`)}>{n}%</span>)}
        </div>
        <div className={tw("flex h-7 w-[6.5rem] shrink-0 items-center rounded-lg border border-v2-border-secondary bg-v2-base--1")}>
          <span className={tw("min-w-0 flex-1 pl-3 text-right text-sm text-v2-text-primary")}>{s.pct}</span>
          <span className={tw("pl-1 pr-3 text-sm text-v2-text-secondary")}>%</span>
        </div>
      </div>
      </div>
      <div data-r="you-withdraw" className={tw("mt-3 flex flex-col gap-3")}>
        <div className={tw("ml-1 text-xsm text-v2-text-primary")}>Withdrawing bins <span className={tw("text-v2-text-secondary")}>{num(priceAt(from))} to {num(priceAt(to))}</span></div>
        <div className={tw("flex items-center justify-between gap-3")}>
          <span className={tw("ml-0.5 text-xs font-medium text-v2-text-secondary")}>You Withdraw</span>
          <span data-r="zap-toggle" className={tw("flex items-center space-x-1.5")}>
            <Toggle on={s.zap} />
            <span className={tw(`border-b border-dashed border-current text-xs font-medium ${s.zap ? "text-v2-text-primary" : "text-v2-text-secondary"}`)}>Zap Out</span>
          </span>
        </div>
        <div className={tw("flex flex-col")}>
          <div className={tw("flex flex-row items-center justify-between rounded-md border border-v2-border-secondary bg-v2-base-1 px-3 py-2 text-xsm")}>
            <div className={tw("flex items-center gap-x-2.5")}>
              <span className={tw("flex items-center space-x-1.5 text-v2-text-primary")}><Token t="SOL" size={16} /><span>{amount(sol)}</span></span>
              <span className={tw("text-v2-text-primary")}>+</span>
              <span className={tw("flex items-center space-x-1.5 text-v2-text-primary")}><Token t="USDC" size={16} /><span>{amount(usdc)}</span></span>
            </div>
            <span className={tw("text-v2-text-secondary")}>~${+(sol * PRICE + usdc).toFixed(2)}</span>
          </div>
        </div>
      </div>
      {s.zap ? <ZapOut s={s} /> : (
        <div data-r="actions" className={tw("mt-4 flex flex-col gap-2")}>
          <Button id="withdraw" className="w-full">{s.busy ? <><Spin />{s.busy}</> : "Withdraw Liquidity"}</Button>
          <Button id="close-position" variant={full ? "secondary" : "disabled"} className="w-full">Close Position</Button>
        </div>
      )}
    </div>
  );
};

// Height of the summary, after which the tab bar sticks to the top of the panel.
const SUMMARY = 196;

const Panel = ({ s, p, wallet }) => (
  <div data-r="panel" className={`${tw("absolute inset-y-0 right-2 h-full z-10 rounded-lg overflow-hidden w-[calc(100%-6px)] left-1.5")} replica-slide`} style={{ background: "linear-gradient(180deg, rgba(134, 100, 255, 0.8) 0%, rgba(80, 60, 153, 0.35) 55%, rgb(51 38 96) 100%)", padding: 1 }}>
    <div className={tw("w-full h-full bg-v2-base-0 rounded-lg shadow-2xl overflow-hidden")}>
      <div className="replica-move" style={{ transform: `translateY(-${s.scroll}px)` }}>
        <Summary p={p} />
        <div className={`${tw("relative z-20")} replica-move`} style={{ transform: `translateY(${Math.max(0, s.scroll - SUMMARY)}px)` }}><PanelTabs value={s.tab} /></div>
        <div className={tw("py-3 px-4")}>
          {s.tab === "add-liquidity" && <AddTab s={s} p={p} wallet={wallet} />}
          {s.tab === "rebalance" && <RebalanceTab s={s} p={p} />}
          {s.tab === "withdraw" && <WithdrawTab s={s} p={p} />}
        </div>
      </div>
    </div>
  </div>
);

const EMPTY_FORM = { sol: "", focus: "", shape: "Spot", from: -34, to: 34, wallet: ["22.14", "1,120.14"] };
const BEFORE_ADD = ["22.14", "1,220.14"];
const HALF_OUT = ["23.14", "1,180.13"];
const ALL_OUT = ["23.16", "1,299.93"];

const position = (s) =>
  !s.rebalanced ? { from: -52, to: -12, sol: 0, usdc: s.added ? 240 : 140, fees: 1.84, pnl: 1.84, out: true, held: (bin) => deposit(140, "Spot", bin) + (s.added ? deposit(100, "Curve", bin) : 0) }
    : { from: -20, to: 20, sol: s.half ? 0.998 : 1.996, usdc: s.half ? 59.99 : 119.98, fees: 0, pnl: 1.44 };

export const dlmmManageScene = {
  label: "Adding to, rebalancing, withdrawing from and closing a DLMM position",
  initial: { panel: false, tab: "add-liquidity", scroll: 0, add: "", addShape: "Spot", focus: "", added: false, rebalanced: false, shape: "Spot", side: "", pct: 100, zap: false, half: false, closed: false, busy: "", toast: null },
  steps: [
    {
      title: "Open Position",
      caption: "Select a position to open its panel. This one is out of range, so it earns no fees until the price returns.",
      actions: [{ cam: "all", wait: 600 }, { cam: "bottom", wait: 700 }, { to: "position", click: true, set: { panel: true }, wait: 700 }, { cam: "summary", wait: 2600 }],
    },
    {
      title: "Add Liquidity",
      caption: "Enter an amount and choose a strategy for it. Your range stays as it is. This one is below the pool price, so it takes only USDC.",
      actions: [
        { set: { scroll: 300 }, wait: 600 }, { cam: "add-form" },
        { to: "add-usdc", click: true, set: { focus: "usdc" }, type: ["add", "100"], wait: 300 },
        { to: "add-strategy-Curve", click: true, set: { focus: "", addShape: "Curve" }, wait: 400 },
        { set: { scroll: 196 }, wait: 300 }, { cam: "add-graph", wait: 1600 },
        { set: { scroll: 300 }, wait: 300 }, { cam: "add-form" },
        { to: "add-liquidity", click: true, set: { busy: "Adding Liquidity..." }, wait: 600 },
        { set: { busy: "", add: "", added: true, scroll: 0, toast: ["Added Liquidity into position", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] } }, { cam: "summary", wait: 600 },
      ],
    },
    {
      title: "Rebalance Position",
      caption: "Rebalance centers the range on the pool price and claims your fees. Check the new position before you confirm.",
      actions: [
        { set: { toast: null }, wait: 300 }, { to: "panel-rebalance", click: true, set: { tab: "rebalance" }, wait: 300 },
        { set: { scroll: 230 }, wait: 600 }, { cam: "new-range", wait: 500 },
        { set: { scroll: 520 }, wait: 600 }, { cam: "breakdown", wait: 500 },
        { to: "rebalance", click: true, set: { busy: "Rebalancing..." }, wait: 600 },
        { set: { busy: "", rebalanced: true, scroll: 0, toast: ["Position rebalanced successfully", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] } }, { cam: "summary", wait: 600 },
      ],
    },
    {
      title: "Withdraw Liquidity",
      caption: "Pick how much to take out. USDC only and SOL only limit the withdrawal to one side of the pool price.",
      actions: [
        { set: { toast: null, tab: "withdraw", scroll: 200 }, wait: 600 }, { cam: "withdraw-controls" },
        { to: "side-USDC", click: true, set: { side: "quote" }, wait: 400 }, { to: "side-SOL", click: true, set: { side: "base" }, wait: 400 },
        { to: "side-SOL", click: true, set: { side: "" }, wait: 100 }, { to: "pct-50", click: true, set: { pct: 50 }, wait: 300 },
        { to: "withdraw", click: true, set: { busy: "Withdrawing" }, wait: 300 },
        { set: { busy: "", half: true, scroll: 0, toast: ["Liquidity Removed", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] } }, { cam: "summary", wait: 600 },
      ],
    },
    {
      title: "Close Position",
      caption: "At 100%, turn on Zap Out to receive one token. The position closes and its rent comes back to you.",
      actions: [
        { set: { toast: null, scroll: 200 }, wait: 600 }, { cam: "withdraw-controls" },
        { to: "pct-100", click: true, set: { pct: 100 }, wait: 100 }, { to: "zap-toggle", click: true, set: { zap: true }, wait: 200 },
        { cam: "zap", wait: 900 },
        { to: "zap-close", click: true, set: { busy: "Zapping Out" }, wait: 600 },
        { set: { busy: "", panel: false, closed: true, toast: ["Position Zapped Out and Closed", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] }, wait: 200 }, { cam: "all", wait: 800 },
      ],
    },
  ],
  render: (s) => {
    const p = position(s);
    const wallet = s.closed ? ALL_OUT : s.half ? HALF_OUT : s.added ? EMPTY_FORM.wallet : BEFORE_ADD;
    return (
      <PoolPage
        toast={s.toast}
        balance={wallet[0]}
        tab="Create Position"
        form={<PositionForm s={{ ...EMPTY_FORM, wallet }} />}
        panel={s.panel && <Panel s={s} p={p} wallet={wallet} />}
        bottom={s.closed ? <NoPositions /> : <PositionsTable positions={[{ ...p, age: "2 days ago", shape: "Spot" }]} fees={p.fees} selected={s.panel} />}
      />
    );
  },
};

export const DlmmManage = () => <Replica scene={dlmmManageScene} />;

/* Alerts */

// The app's dialog shell.
const Modal = ({ id, width, height, children }) => (
  <div className={`${tw("absolute inset-0 z-40 flex items-center justify-center bg-black/80")} replica-in`}>
    <div data-r={id} className={tw("flex flex-col overflow-hidden rounded-lg border border-v2-gray-300 bg-v2-base-0 shadow-lg")} style={{ width, height }}>{children}</div>
  </div>
);

const Close = ({ id }) => <span data-r={id} className={tw("text-v2-text-tertiary")}><Glyph n="close" w={24} /></span>;

const Field = ({ id, label, action, children }) => (
  <div className={tw("flex flex-col gap-2")}>
    <span className={tw("text-xsm font-medium text-v2-text-primary")}>{label}</span>
    <div data-r={id} className={tw("flex h-11 w-full items-center overflow-hidden rounded-lg border border-v2-border-secondary bg-v2-base-2")}>
      <span className={tw("min-w-0 flex-1 truncate px-4 text-sm leading-none")}>{children}</span>
      <span className={tw("inline-flex shrink-0 items-center gap-0.5 px-3 text-sm font-medium leading-none text-v2-accent-400-base")}>{action}</span>
    </div>
  </div>
);

const Settings = ({ telegram }) => (
  <div className={tw("flex flex-col gap-4 p-4")}>
    <div data-r="telegram-area" className={tw("flex flex-col gap-1")}>
      {telegram === "connected" ? (
        <Field id="telegram" label="Telegram" action="Disconnect"><span className={tw("text-v2-text-primary")}>@your_telegram</span></Field>
      ) : (
        <Field id="telegram" label="Telegram" action={<>{telegram === "link" ? "Open Telegram" : "Connect"}<Glyph n="right" w={14} /></>}>
          <span className={tw("text-v2-text-secondary")}>{telegram === "link" ? "Tap to finish linking in Telegram" : "Tap to connect Telegram"}</span>
        </Field>
      )}
      {telegram === "link" && <p className={tw("m-0 px-1 text-xs text-v2-text-secondary")}>Didn’t open? Copy the link</p>}
    </div>
    <Field label="Email" action={<span className={tw("opacity-50")}>Connect</span>}><span className={tw("text-v2-text-secondary")}>Enter alert email</span></Field>
  </div>
);

const Empty = ({ icon, title, text, children }) => (
  <div className={tw("flex flex-1 flex-col items-center justify-center px-4 text-center")}>
    {icon}
    <span className={tw("mb-0.5 text-sm font-medium text-v2-text-secondary")}>{title}</span>
    <span className={tw("mb-3 text-xs text-v2-text-disabled")}>{text}</span>
    {children}
  </div>
);

const NavItem = ({ id, icon, label, on }) => (
  <div data-r={id} className={tw(`flex w-full items-center gap-[11px] rounded p-2 ${on ? "bg-v2-base-0 text-v2-accent-400-base" : "text-v2-text-tertiary"}`)}>{icon}<span className={tw("text-sm font-semibold")}>{label}</span></div>
);

const AlertCenter = ({ s }) => (
  <Modal id="center" width={760} height={600}>
    <div className={tw("flex items-center justify-between border-b border-v2-border-secondary px-4 py-3")}>
      <span className={tw("text-lg font-medium leading-7 text-v2-text-primary")}>Alert Center</span>
      <Close id="center-close" />
    </div>
    {!s.verified ? (
      <Empty icon={<Glyph n="shield" w={24} className="mb-2 text-v2-text-tertiary" />} title="Verify Your Wallet" text="Verify your wallet to manage alerts">
        <div className={tw("flex flex-wrap items-center justify-center gap-2.5")}>
          <div className={tw("flex items-center space-x-1.5 rounded-lg border border-v2-border-secondary px-3 py-2")}><Toggle /><span className={tw("text-xs font-medium text-v2-text-secondary")}>Using Ledger?</span></div>
          <Button id="verify" size="sm">Verify Wallet</Button>
        </div>
      </Empty>
    ) : (
      <div className={tw("flex min-h-0 flex-1")}>
        <div className={tw("flex h-full w-[226px] flex-col items-stretch justify-between bg-v2-base--1 p-3")}>
          <NavItem id="nav-inbox" icon={<Glyph n="inbox" w={20} />} label="Inbox" on={s.pane === "inbox"} />
          <NavItem id="nav-delivery" icon={<Icon n="gear" w={20} />} label="Delivery Settings" on={s.pane === "settings"} />
        </div>
        <div className={tw("flex min-h-0 min-w-0 flex-1 flex-col")}>
          {s.pane === "inbox" ? (
            <div className={tw("flex flex-1 flex-col items-center justify-center gap-2 px-4 text-center")}>
              <div className={tw("mb-1 flex size-14 items-center justify-center rounded-2xl bg-v2-base-2 text-v2-text-tertiary")}><Glyph n="bell" w={28} /></div>
              <span className={tw("text-base font-semibold text-v2-text-primary")}>No alerts have been triggered yet</span>
              <span className={tw("text-xs text-v2-text-secondary")}>Go to your liquidity position in Portfolio to set up and manage alerts.</span>
              <Button size="sm" className="mt-2">Open Portfolio<Glyph n="arrow" /></Button>
            </div>
          ) : (
            <>
              <div className={tw("bg-v2-base-1 px-4 py-2")}>
                <p className={tw("m-0 text-base font-semibold text-v2-text-primary")}>Delivery Settings</p>
                <p className={tw("m-0 text-xsm text-v2-text-secondary")}>Set up the platform that will notify you</p>
              </div>
              <Settings telegram={s.telegram} />
            </>
          )}
        </div>
      </div>
    )}
  </Modal>
);

const Choice = ({ id, options, value }) => {
  const n = options.length;
  const inset = n === 2 ? 2 : 1.25;
  return (
    <div className={tw("bg-v2-base-3 p-1 whitespace-nowrap leading-4 rounded-lg text-xsm font-medium")}>
      <div className={tw("relative flex w-full items-center")}>
        <div className={`${tw("absolute inset-y-0 bg-v2-gray-300")} replica-move`} style={{ width: `calc(${100 / n}% - ${inset * 2}px)`, left: `calc(${(100 / n) * options.indexOf(value)}% + ${inset}px)`, borderRadius: 4 }} />
        {options.map((o) => <span key={o} data-r={`${id}-${o}`} className={tw(`relative z-10 flex h-8 flex-[1_0_0] items-center justify-center px-3 ${o === value ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{o}</span>)}
      </div>
    </div>
  );
};

const Labelled = ({ label, children }) => (
  <div className={tw("flex flex-col gap-2")}>
    <span className={tw("text-sm font-medium text-v2-text-secondary")}>{label}</span>
    {children}
  </div>
);

const Em = ({ children }) => <span className={tw("font-medium text-v2-text-primary")}>{children}</span>;

const EDGE = { Lower: "the lower edge", Upper: "the upper edge", Both: "either edge" };

const Setup = ({ s }) => (
  <Modal id="setup" width={560} height={800}>
    <div data-r="alert-head" className={tw("flex items-center gap-3 border-b border-v2-border-secondary bg-v2-base-1 px-4 py-3")}>
      <span className={tw("whitespace-nowrap text-base font-semibold leading-6 text-v2-text-primary")}>Setup alert for</span>
      <div className={tw("flex min-w-0 flex-1 items-center gap-2")}>
        <span className={tw("flex items-center gap-0.5")}><Token t="SOL" /><Token t="USDC" /></span>
        <div className={tw("flex min-w-0 flex-col gap-0.5")}>
          <span className={tw("text-xs font-semibold leading-none text-v2-text-primary")}>SOL-USDC</span>
          <div className={tw("flex items-center gap-1 whitespace-nowrap text-[10px] font-medium leading-none text-v2-text-tertiary")}><span>Bin Step: <span className={tw("text-v2-text-primary")}>10</span></span><span>·</span><span>Fee: <span className={tw("text-v2-text-primary")}>0.1%</span></span></div>
        </div>
      </div>
      <Close id="setup-close" />
    </div>
    <div className={tw("flex min-h-0 flex-1 flex-col")}>
      <div className={tw("flex min-h-full flex-col gap-3 px-4 pt-2")}>
        <div data-r="alert-top" className={tw("flex flex-col gap-3")}>
          <div className={tw("flex w-full border-b border-v2-border-secondary")}>
            {["Out Of Range", "In Range", "PnL"].map((t, i) => (
              <span key={t} className={tw(`relative flex flex-1 items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium ${i === 0 ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>
                {t}
                {i === 0 && s.saved && <span className={tw("size-1.5 rounded-full bg-v2-success-primary")} />}
                {i === 0 && <span className={tw("absolute inset-x-0 bottom-0 h-0.5 bg-primary")} />}
              </span>
            ))}
          </div>
          <div className={tw("flex items-center justify-between gap-4 py-2")}>
            <span className={tw("text-sm font-medium text-v2-text-secondary")}>Alert On</span>
            <span data-r="alert-on" className={tw(`relative flex h-[18px] w-10 items-center rounded-full ${s.enabled ? "bg-primary" : "bg-gray-300"}`)}>
              <span className={`${tw("absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white shadow-md")} replica-move`} style={{ left: s.enabled ? 24 : 2 }} />
            </span>
          </div>
          <div className={tw(`flex items-start gap-2.5 rounded-lg border border-v2-primary-500/25 bg-v2-primary-tint-200 p-3 ${s.enabled ? "" : "opacity-35"}`)}>
            <Glyph n="info" className="mt-0.5 text-v2-primary-500" />
            <p className={tw("m-0 text-xsm leading-5 text-v2-text-secondary")}>Alert me when the price <Em>moves more than {s.distance}% past {EDGE[s.boundary]}</Em> of your range and stays <Em>out for 2 min</Em>.</p>
          </div>
        </div>
        <div data-r="alert-fields" className={tw(`flex flex-col gap-5 ${s.enabled ? "" : "opacity-35"}`)} style={{ marginTop: 8 }}>
          <div className={tw("flex items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4 py-2.5")}>
            <span className={tw("text-sm font-medium text-v2-text-secondary")}>Preview</span>
            <Glyph n="down" className="text-v2-text-tertiary" />
          </div>
          <Labelled label="Boundary"><Choice id="boundary" options={["Lower", "Upper", "Both"]} value={s.boundary} /></Labelled>
          <Labelled label="Distance Threshold">
            <div className={tw("flex items-stretch gap-2")}>
              {[1, 2, 5, 10].map((n) => <span key={n} data-r={`distance-${n}`} className={tw(`rounded-md border px-3 py-2.5 text-sm font-medium ${s.distance === n ? "border-v2-accent-500 bg-v2-accent-tint-100 text-v2-text-primary" : "border-v2-border-secondary bg-v2-base-1 text-v2-text-secondary"}`)}>{n}%</span>)}
              <div className={tw("flex min-w-0 flex-1 items-stretch overflow-hidden rounded-lg border border-v2-border-secondary bg-v2-base-1")}>
                <span className={tw("flex min-w-0 flex-1 items-center pl-4 pr-3 text-sm font-medium text-v2-text-primary")}>{s.distance}%</span>
                <div className={tw("flex w-7 flex-col border-l border-v2-border-secondary text-v2-text-secondary")}>
                  <span className={tw("flex flex-1 items-center justify-center border-b border-v2-border-secondary")}><Glyph n="plus" w={12} /></span>
                  <span className={tw("flex flex-1 items-center justify-center")}><Glyph n="minus" w={12} /></span>
                </div>
              </div>
            </div>
          </Labelled>
          <Labelled label="Out Of Range Duration">
            <div className={tw("flex h-12 items-center overflow-hidden rounded-lg border border-v2-border-secondary bg-v2-base-1")}>
              <div className={tw("flex h-full min-w-0 flex-1 items-center border-r border-v2-border-secondary px-3")}>
                <div className={tw("relative h-2.5 w-full rounded bg-v2-base-0")}>
                  <div className={tw("absolute h-full rounded bg-v2-primary-300")} style={{ width: "20%" }} />
                  <span className={tw("absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-v2-text-primary")} style={{ left: "calc(20% - 3px)" }} />
                </div>
              </div>
              <div className={tw("flex h-full w-[112px] shrink-0 flex-col items-center justify-center gap-0.5 px-3 py-2")}>
                <span className={tw("text-sm leading-none tracking-wider text-v2-text-primary tabular-nums")}>02 : 00</span>
                <span className={tw("text-[11px] font-medium leading-none tracking-wider text-v2-text-tertiary")}>mins : secs</span>
              </div>
            </div>
          </Labelled>
          <Labelled label="Repeat"><Choice id="repeat" options={["Yes", "No"]} value="No" /></Labelled>
        </div>
        <div data-r="alert-foot" className={tw("-mx-4 mt-auto flex flex-col gap-2 border-t border-v2-border-secondary bg-v2-base-0 px-4 pt-4 pb-[16px]")}>
          <div data-r="create" className={tw(`inline-flex items-center justify-center rounded-lg px-4 py-3 text-base font-medium ${s.enabled && !s.saved ? "bg-v2-accent-400-base text-v2-primary-950" : "bg-v2-accent-tint-100 text-v2-accent-tint-300"}`)}>{s.saved ? "Save" : "Create alert"}</div>
        </div>
      </div>
    </div>
  </Modal>
);

export const alertsScene = {
  label: "Connecting Telegram and setting an alert on a DLMM position",
  initial: { view: "", verified: false, pane: "inbox", telegram: "idle", enabled: false, boundary: "Both", distance: 0, saved: false, toast: null },
  steps: [
    {
      title: "Connect Telegram and Email",
      caption: "Open the bell in the header and verify your wallet. Then connect Telegram or email under Delivery Settings.",
      actions: [
        { to: "bell", click: true, set: { view: "center" }, wait: 100 }, { cam: "center", wait: 200 },
        { to: "verify", click: true, set: { verified: true }, wait: 300 }, { to: "nav-delivery", click: true, set: { pane: "settings" }, wait: 300 },
        { to: "telegram", click: true, set: { telegram: "link" }, wait: 500 },
        { to: "telegram", click: true, set: { telegram: "connected", toast: ["Telegram connected", "Alerts will be sent to @your_telegram."] }, wait: 1200 },
      ],
    },
    {
      title: "Set Up Alert",
      caption: "Select the bell on a position. Turn Alert On to start a new alert.",
      actions: [
        { set: { toast: null }, wait: 100 }, { to: "center-close", click: true, set: { view: "" }, wait: 300 },
        { cam: "bottom", wait: 600 }, { to: "set-alert", click: true, set: { view: "setup" }, wait: 400 },
        { cam: "alert-top", wait: 1400 }, { to: "alert-on", click: true, set: { enabled: true }, wait: 1500 },
      ],
    },
    {
      title: "Configure Trigger",
      caption: "Out Of Range warns you when the price leaves your range. Choose the edge, how far past it and for how long.",
      actions: [
        { cam: "alert-fields", wait: 500 }, { to: "boundary-Lower", click: true, set: { boundary: "Lower" }, wait: 600 },
        { to: "boundary-Both", click: true, set: { boundary: "Both" }, wait: 300 }, { to: "distance-2", click: true, set: { distance: 2 }, wait: 600 },
        { cam: "alert-top", wait: 1600 },
      ],
    },
    {
      title: "Save Alert Settings",
      caption: "Create the alert. The bell on your position stays lit while an alert is set.",
      actions: [
        { cam: "setup", wait: 600 }, { to: "create", click: true, set: { saved: true, toast: ["Alert created", "You'll be notified when it triggers."] }, wait: 1600 },
        { to: "setup-close", click: true, set: { view: "" }, wait: 300 }, { set: { toast: null } }, { cam: "bottom", wait: 2200 },
      ],
    },
  ],
  render: (s) => (
    <PoolPage
      toast={s.toast}
      balance={EMPTY_FORM.wallet[0]}
      tab="Create Position"
      form={<PositionForm s={EMPTY_FORM} />}
      dialog={s.view === "center" ? <AlertCenter s={s} /> : s.view === "setup" && <Setup s={s} />}
      bottom={<PositionsTable positions={[{ from: -20, to: 20, sol: 1.996, usdc: 119.98, age: "2 days ago", pnl: 1.44, shape: "Spot" }]} fees={0.62} alert={s.saved} />}
    />
  ),
};

export const Alerts = () => <Replica scene={alertsScene} />;
