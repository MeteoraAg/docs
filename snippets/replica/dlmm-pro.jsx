// The DLMM Pro pool page.
import { PoolDepth, PriceLine, PRICE } from "/snippets/replica/chart.jsx";
import { NoPositions, PoolPage } from "/snippets/replica/dlmm.jsx";
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { AmountField, Button, Divider, Hint, Pair, Toggle, Token, num, tw, usd } from "/snippets/replica/ui.jsx";

const USDC = "#06AED4";
const SOL = "#5C3AD4";
const COLUMNS = 32;
const WIDTH = 371;
const PITCH = (WIDTH + 1) / COLUMNS;
// The widest price window the pool chart shows: the pool price plus and minus 10%.
const VIEW = [PRICE * 0.9, PRICE * 1.1];

const Info = ({ label, hint, children }) => (
  <div className={tw("flex h-6 items-center justify-between text-xs text-v2-text-tertiary")}>
    {hint ? <Hint>{label}</Hint> : <span>{label}</span>}
    <span className={tw("flex items-center gap-1.5 text-v2-text-primary")}>{children}</span>
  </div>
);
const Card = ({ className = "", children }) => <div className={tw(`shrink-0 bg-v2-base-0 px-4 py-3 ${className}`)}>{children}</div>;
const Stat = ({ label, children }) => (
  <div className={tw("flex flex-col gap-0.5")}><span className={tw("text-xsm text-v2-text-tertiary")}>{label}</span><span className={tw("flex items-center gap-1 text-xsm font-semibold text-v2-text-primary")}>{children}</span></div>
);

const Details = () => (
  <div className={tw("flex h-full w-[280px] shrink-0 flex-col gap-[2px] overflow-hidden")}>
    <div className={tw("flex h-14 shrink-0 items-center justify-between rounded-t-lg bg-v2-base-0 pl-4 pr-3")}>
      <div className={tw("flex items-center gap-3")}>
        <Pair a="SOL" b="USDC" size={20} />
        <div className={tw("flex flex-col gap-1")}>
          <div className={tw("flex items-center gap-1.5 text-[15px] font-semibold leading-5 text-v2-text-primary")}><span className={tw("text-v2-text-tertiary")}><Icon n="star" w={16} /></span>SOL-USDC</div>
          <div className={tw("text-xxs leading-3 text-v2-text-secondary")}>Fee: 0.10% &nbsp;•&nbsp; Tick Spacing: 10</div>
        </div>
      </div>
      <span className={tw("text-v2-text-secondary")}><Icon n="chevronDown" w={24} /></span>
    </div>
    <div className={tw("flex shrink-0 items-center gap-2 bg-v2-base-0 px-4 py-3")}>
      <img src="/assets/replica/dlmm-pro-label.png" alt="" style={{ width: 91, height: 20 }} />
      <img src="/assets/replica/quote.svg" alt="" style={{ width: 18, height: 18 }} />
    </div>
    <Card className="flex flex-col gap-3">
      <Stat label={<Hint>Current Pool Price</Hint>}>{num(PRICE)}<span className={tw("text-v2-text-tertiary")}>USDC/SOL</span><span className={tw("text-v2-text-tertiary")}><Icon n="swap" /></span></Stat>
      <Stat label="Total Value Locked">$412.6K</Stat>
    </Card>
    <Card className="flex flex-col gap-5">
      {[["SOL", "So11...1112", "3.44K", "99"], ["USDC", "EPjF...Dt1v", "206.45K", "100"]].map(([t, mint, amount, score]) => (
        <div key={t} className={tw("flex flex-col gap-1")}>
          <div className={tw("flex items-center justify-between gap-3")}>
            <div className={tw("flex items-center gap-x-3")}>
              <div className={tw("flex items-center gap-2")}><Token t={t} size={16} /><span className={tw("text-sm font-medium text-v2-text-primary")}>{t}</span></div>
              <div className={tw("flex items-center gap-0.5 rounded-[4px] bg-v2-base-1 px-1 py-[2px] text-xxs text-v2-text-secondary")}>{mint}<Icon n="link" w={12} /></div>
            </div>
            <span className={tw("text-sm font-medium text-v2-text-primary")}>{amount}</span>
          </div>
          <div className={tw("flex h-5 items-center gap-1 text-xxs font-medium text-v2-success-primary")}><Icon n="organic" w={14} />{score}</div>
        </div>
      ))}
    </Card>
    <Card className="flex flex-col gap-2">
      <span className={tw("text-sm font-medium text-v2-text-primary")}>Liquidity Distribution</span>
      <PoolDepth />
    </Card>
    <Card className="flex flex-col gap-1">
      <Info label="24h Volume">$1.21M</Info>
      <Info label="24h Fees">$1.21K</Info>
      <Info label="24h Fees/TVL">0.29%</Info>
    </Card>
    <Card className="flex flex-col gap-1">
      <Info label="Tick Spacing">10</Info>
      <Info label="Base Fee" hint>0.1%</Info>
      <Info label="Dynamic Fee" hint>0.0001%</Info>
      <Info label="Total Trading Fee" hint>0.1001%</Info>
      <Info label="Fee Collection Token"><Token t="USDC" size={14} />Quote</Info>
    </Card>
  </div>
);

// Each strategy as the seven bars of its icon, out of 12.
const ICONS = { Spot: [12, 12, 12, 12, 12, 12, 12], Curve: [5, 8, 10, 12, 10, 8, 5], "Bid-Ask": [12, 8, 5, 3, 5, 8, 12], Wave: [12, 8.3, 6.56, 6.56, 6.56, 8.3, 12] };
const ShapeIcon = ({ shape, on }) => (
  <svg width="24" height="12" viewBox="0 0 24 12">
    {ICONS[shape].map((h, i) => <rect key={i} x={i * 3.6133} y={12 - h} width="2.3175" height={h} rx="1.15875" fill={!on ? "#434562" : i < 4 ? USDC : SOL} />)}
  </svg>
);

// How many of the eight squares each column of the new position fills.
const rowsOf = (shape, i) => {
  const d = Math.abs(i - 15.5) / 15.5;
  if (shape === "Curve") return Math.round(2 + 6 * (1 - d));
  if (shape === "Bid-Ask") return Math.round(1 + 7 * d);
  if (shape === "Wave") return d > 0.86 ? 8 : d > 0.7 ? 6 : 4;
  return 8;
};
const boundsOf = (s) => [PRICE * (1 - s.lo / 100), PRICE * (1 + s.hi / 100)];
const percentOf = (price) => `${price > PRICE ? "+" : ""}${num((price / PRICE - 1) * 100)}%`;

const Grid = ({ shape, empty }) => (
  <svg width={WIDTH} height="84" viewBox={`0 0 ${WIDTH} 84`}>
    {Array.from({ length: COLUMNS }, (_, c) => Array.from({ length: empty ? 3 : rowsOf(shape, c) }, (_, r) => <rect key={`${c}-${r}`} x={c * PITCH} y={74.375 - r * 10.625} width={PITCH - 1} height="9.625" rx="3" fill={c < 16 ? USDC : SOL} />))}
  </svg>
);

const Legend = () => (
  <div className={tw("flex items-center gap-3 text-xxs text-v2-text-tertiary")}>
    {[["SOL", SOL], ["USDC", USDC]].map(([t, color]) => <span key={t} className={tw("flex items-center gap-1.5")}><span className={tw("h-2 w-2 rounded-full")} style={{ backgroundColor: color }} />{t}</span>)}
  </div>
);

const Axis = ({ from, to }) => (
  <div className={tw("flex h-4 items-center justify-between text-xs text-v2-text-tertiary")}>
    {[0, 1, 2, 3, 4].map((i) => <span key={i}>{num(from + ((to - from) * i) / 4)}</span>)}
  </div>
);

const PriceLineMark = () => (
  <span className={tw("absolute top-0 bottom-0 w-px")} style={{ left: WIDTH / 2, backgroundImage: "repeating-linear-gradient(to bottom, #FFFFFF 0 2px, transparent 2px 5px)" }} />
);

const Shape = ({ s, empty, min, max }) => (
  <div className={tw("relative")}>
    <div className={tw("flex h-10 items-start justify-center pt-1")}>
      {!empty && <span className={tw("flex gap-1 rounded-md bg-v2-base-2 px-1.5 py-1 text-[10px] font-medium text-v2-text-primary")}>Pool Price<span>{num(PRICE)} USDC/SOL</span></span>}
    </div>
    <div className={tw(`relative ${empty ? "blur-[6px]" : ""}`)}>
      <Grid shape={s.shape} empty={empty} />
      {!empty && <PriceLineMark />}
      <div className={tw("relative h-4")}>{!empty && <span className={tw("absolute flex h-4 w-[22px] items-center justify-center rounded bg-v2-gray-300 text-v2-text-primary")} style={{ left: WIDTH / 2 - 11 }}><Icon n="swap" w={12} /></span>}</div>
      <Axis from={min} to={max} />
    </div>
    {empty && (
      <div className={tw("absolute inset-0 flex flex-col items-center justify-center gap-1 text-center")}>
        <span className={tw("text-sm font-medium text-v2-text-primary")}>No Liquidity Selected</span>
        <span className={tw("text-xs text-v2-text-secondary")}>Enter an amount and select a price range</span>
      </div>
    )}
  </div>
);

// The pool's own liquidity, with a thumb at each end of the range.
const PoolBars = ({ min, max }) => {
  const x = (price) => ((price - VIEW[0]) / (VIEW[1] - VIEW[0])) * WIDTH;
  const thumb = (price) => Math.min(Math.max(x(price) - 11, 0), WIDTH - 22);
  return (
    <div className={tw("mt-2 flex flex-col")}>
      <div className={tw("relative")}>
        <svg width={WIDTH} height="44" viewBox={`0 0 ${WIDTH} 44`}>
          {Array.from({ length: COLUMNS }, (_, c) => {
            const h = 10 + 30 * Math.exp(-(((c - 15.5) / 9) ** 2)) + ((c * 7) % 5);
            const mid = c * PITCH + PITCH / 2;
            return <rect key={c} x={c * PITCH} y={44 - h} width={PITCH - 1} height={h} rx="2" fill={c < 16 ? USDC : SOL} opacity={mid >= x(min) - 1 && mid <= x(max) + 1 ? 0.7 : 0.2} />;
          })}
        </svg>
        <PriceLineMark />
      </div>
      <div className={tw("relative h-5")}>
        <span className={tw("absolute inset-x-0 h-0.5 bg-v2-border-secondary")} style={{ top: 2 }} />
        {[["min-thumb", min], ["max-thumb", max]].map(([id, price]) => (
          <span key={id} data-r={id} className={`${tw("absolute flex h-4 w-[22px] items-center justify-center gap-[2px] rounded bg-v2-accent-500")} replica-move`} style={{ top: 2, left: thumb(price) }}>
            {[0, 1].map((i) => <span key={i} className={tw("h-2 w-px bg-white")} />)}
          </span>
        ))}
      </div>
      <Axis from={VIEW[0]} to={VIEW[1]} />
    </div>
  );
};

const PriceInput = ({ label, price }) => (
  <div className={tw("flex flex-1 flex-col space-y-1.5")}>
    <span className={tw("ml-0.5 text-xs font-medium text-v2-text-secondary")}>{label}</span>
    <div className={tw("flex h-10 items-stretch overflow-hidden rounded-lg border border-v2-border-secondary bg-v2-base-1 text-xsm font-medium text-v2-text-primary")}>
      <div className={tw("flex flex-1 items-center px-2")}>{num(price)}</div>
      <div className={tw("w-px bg-v2-border-secondary")} />
      <div className={tw("flex items-center px-2")}>{percentOf(price)}</div>
      <div className={tw("flex flex-col border-l border-v2-border-secondary text-sm leading-none text-v2-text-secondary")}>
        <span className={tw("flex flex-1 items-center border-b border-v2-border-secondary px-2")}>+</span>
        <span className={tw("flex flex-1 items-center px-2")}>–</span>
      </div>
    </div>
  </div>
);

const RangeHeader = () => (
  <div className={tw("flex items-center justify-between gap-2")}>
    <div className={tw("flex items-center gap-2")}><span className={tw("text-sm font-medium text-v2-text-primary")}>Price Range</span><span className={tw("text-v2-text-secondary")}><Icon n="reset" w={13} /></span></div>
    <span className={tw("flex items-center gap-1 text-xs text-v2-text-tertiary")}>USDC/SOL<Icon n="swap" w={14} /></span>
  </div>
);

const SlidersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const CreateForm = ({ s }) => {
  const sol = parseFloat(s.sol) || 0;
  const usdc = (sol * PRICE * s.lo) / s.hi;
  const ready = sol > 0;
  const [min, max] = boundsOf(s);
  return (
    <>
      <div data-r="amounts" className={tw("flex flex-col gap-2")}>
        <div className={tw("flex items-center justify-between")}>
          <span className={tw("text-sm font-medium text-v2-text-primary")}>Amount</span>
          <span className={tw("flex items-center gap-1.5 text-xs font-medium text-v2-text-primary")}><Toggle on />Auto-Fill</span>
        </div>
        <AmountField id="sol" t="SOL" value={s.sol} worth={sol * PRICE} balance="24.16" active={s.focus === "sol"} />
        <AmountField id="usdc" t="USDC" value={ready ? num(usdc) : ""} worth={usdc} balance="1,240.00" />
      </div>
      <Divider className="my-3" />
      <div data-r="strategy" className={tw("flex flex-col gap-2")}>
        <div className={tw("flex items-center justify-between")}>
          <span className={tw("text-sm font-medium text-v2-text-primary")}>Strategy</span>
          <span data-r="manage" className={tw("flex items-center gap-1 text-xsm font-medium text-v2-text-secondary")}><SlidersIcon />Manage</span>
        </div>
        <div className={tw("flex gap-2")}>
          {Object.keys(ICONS).map((shape) => (
            <div key={shape} data-r={`strategy-${shape}`} className={tw(`flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xsm font-medium ${shape === s.shape ? "border-v2-accent-500 bg-v2-accent-500/10 text-v2-text-primary" : "border-v2-border-secondary bg-v2-base-1 text-v2-text-tertiary"}`)}>
              <ShapeIcon shape={shape} on={shape === s.shape} />{shape}
            </div>
          ))}
        </div>
      </div>
      <Divider className="my-3" />
      <div data-r="range" className={tw("flex flex-col gap-3")}>
        <div className={tw("flex flex-col gap-1")}><RangeHeader /><Legend /></div>
        <div data-r="shape"><Shape s={s} empty={!ready} min={min} max={max} /></div>
        <PoolBars min={min} max={max} />
        <div className={tw("mt-1 flex gap-2.5")}><PriceInput label="Min Price" price={min} /><PriceInput label="Max Price" price={max} /></div>
      </div>
      <div data-r="submit-area" className={tw("flex flex-col")}>
        <div className={tw("mt-3 flex flex-col gap-1")}>
          {[["Cost required to create position", true], ["Refunded upon closing position"]].map(([label, hint]) => (
            <div key={label} className={tw("flex items-center justify-between gap-2 text-xs")}>
              {hint ? <Hint className="text-v2-text-tertiary">{label}</Hint> : <span className={tw("text-v2-text-tertiary")}>{label}</span>}
              <span className={tw("text-v2-text-primary")}>0.0213 SOL</span>
            </div>
          ))}
        </div>
        <Divider />
        <Button id="submit" variant={ready && !s.busy ? "primary" : "disabled"} className="w-full">{s.busy || (ready ? "Create Position" : "Enter an Amount")}</Button>
      </div>
    </>
  );
};

const PANEL = "absolute inset-0 z-10 flex flex-col overflow-hidden rounded-lg bg-v2-base-0";

const StrategiesPanel = () => (
  <div className={`${tw(PANEL)} replica-in`}>
    <div className={tw("flex h-9 items-center gap-2 border-b border-v2-border-tertiary px-3")}>
      <span data-r="back" className={tw("text-v2-text-secondary")}><Icon n="chevronLeft" w={16} /></span>
      <span className={tw("flex-1 text-sm font-semibold text-v2-text-primary")}>Manage Strategies</span>
      <span className={tw("text-v2-text-secondary")}><Icon n="x" w={16} /></span>
    </div>
    <div data-r="strategies" className={tw("flex flex-col gap-3 px-4 py-3")}>
      <div className={tw("flex flex-col gap-1.5")}>
        <div className={tw("flex items-center justify-between")}>
          <span className={tw("text-xsm font-medium text-v2-text-primary")}>Favorites</span>
          <span className={tw("flex items-center gap-2 text-xs text-v2-text-tertiary")}><span className={tw("font-medium text-v2-accent-500 opacity-40")}>Reset</span>4/6</span>
        </div>
        {Object.keys(ICONS).map((shape) => (
          <div key={shape} className={tw("flex items-center gap-2 rounded-lg border border-v2-border-secondary bg-v2-base-1 py-2 pl-3 pr-2")}>
            <span className={tw("p-1 text-v2-warning-primary")}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" /></svg>
            </span>
            <ShapeIcon shape={shape} on />
            <span className={tw("flex-1 text-xsm font-medium text-v2-text-primary")}>{shape}</span>
            <span className={tw("p-1 text-v2-text-tertiary")}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">{[5, 12, 19].flatMap((y) => [9, 15].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}</svg>
            </span>
          </div>
        ))}
      </div>
      <div className={tw("flex flex-col gap-1.5")}>
        <span className={tw("text-xsm font-medium text-v2-text-primary")}>Library</span>
        <div data-r="new-strategy" className={tw("mt-1 flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-v2-text-tertiary py-2 text-xsm font-medium text-v2-text-tertiary")}>+ New Strategy</div>
      </div>
    </div>
  </div>
);

const Coin = ({ t, amount, worth }) => (
  <div className={tw("flex items-center gap-1.5 text-xxs font-medium text-v2-text-secondary")}><Token t={t} size={16} />{num(amount, amount && amount < 1 ? 4 : 2)}<span className={tw("font-normal text-v2-text-tertiary")}>({usd(worth)})</span></div>
);

const Withdraw = ({ s }) => {
  const [min, max] = boundsOf(s);
  return (
    <div data-r="withdraw" className={tw("flex flex-col gap-3 px-4 py-3")}>
      <RangeHeader />
      <div><Legend /><Shape s={s} min={min} max={max} /></div>
      <div className={tw("flex items-center gap-1")}>
        {["USDC", "SOL"].map((t) => <span key={t} className={tw("flex h-7 items-center gap-1 rounded-lg border border-v2-border-secondary px-2 text-xxs font-semibold text-v2-text-secondary")}><Token t={t} size={14} />{t}</span>)}
        <span className={tw("flex-1")} />
        {["25%", "50%", "75%", "100%"].map((p) => <span key={p} className={tw(`flex h-7 items-center rounded-lg border px-2 text-xxs font-semibold ${p === "100%" ? "border-v2-accent-500 bg-v2-accent-500/10 text-v2-text-primary" : "border-v2-border-secondary text-v2-text-secondary"}`)}>{p}</span>)}
      </div>
      <div className={tw("flex items-center justify-between text-xs font-medium text-v2-text-secondary")}>You Receive<span className={tw("flex items-center gap-1.5")}><Toggle />Zap Out</span></div>
      <div className={tw("flex flex-col gap-2 rounded-lg border border-v2-border-secondary bg-v2-base-1 px-3 py-2.5 text-xs text-v2-text-tertiary")}>
        <div className={tw("flex justify-between")}>Range<span className={tw("text-v2-text-primary")}>{num(min)} - {num(max)}</span></div>
        <div className={tw("flex justify-between")}>Liquidity<span className={tw("flex gap-3")}><Coin t="SOL" amount={2} worth={2 * PRICE} /><Coin t="USDC" amount={2 * PRICE} worth={2 * PRICE} /></span></div>
        <div className={tw("flex justify-between")}>Total<span className={tw("font-medium text-v2-text-primary")}>{usd(4 * PRICE)}</span></div>
      </div>
      <Button variant="primary" className="mt-1 w-full">Withdraw Liquidity</Button>
      <Button id="close-position" variant="secondary" className="w-full">Close Position</Button>
    </div>
  );
};

const Manage = ({ s }) => {
  const [min, max] = boundsOf(s);
  return (
    <div data-r="panel" className={`${tw(PANEL)} replica-in`}>
      <div data-r="summary" className={tw("flex shrink-0 flex-col gap-1 rounded-t-lg px-4 py-3")} style={{ background: "linear-gradient(180deg, #332660 0%, #1A1333 41.02%)" }}>
        <div className={tw("flex items-center justify-between")}>
          <span className={tw("flex items-center gap-2 text-[17px] font-semibold text-v2-text-primary")}>{num(min)} - {num(max)}<span className={tw("text-v2-text-tertiary")}><Icon n="external" w={14} /></span></span>
          <span className={tw("text-v2-text-tertiary")}><Icon n="x" w={16} /></span>
        </div>
        <div className={tw("text-xxs text-v2-text-tertiary")}>USDC/SOL • Just Now</div>
        <div className={tw("flex items-center gap-3 text-xs text-v2-text-tertiary")}>PnL<span className={tw(`font-medium ${s.pnl ? "text-v2-success-primary" : "text-v2-text-primary"}`)}>{s.pnl ? "+" : ""}{usd(s.pnl)} ({num((s.pnl / (4 * PRICE)) * 100)}%)</span></div>
        <div className={tw("my-2 h-px bg-[#2B214C]")} />
        <div className={tw("flex gap-4")}>
          {[["Your Liquidity", 4 * PRICE, 2, 2 * PRICE], ["Claimable Fees", s.fees, 0, s.fees]].map(([label, total, sol, usdc]) => (
            <div key={label} className={tw("flex flex-1 flex-col gap-1")}>
              <span className={tw("text-xs text-v2-text-tertiary")}>{label}</span>
              <span className={tw("text-sm font-medium text-v2-text-primary")}>{usd(total)}</span>
              <Coin t="SOL" amount={sol} worth={sol * PRICE} />
              <Coin t="USDC" amount={usdc} worth={usdc} />
            </div>
          ))}
        </div>
      </div>
      <div className={tw("flex items-start justify-between border-b border-v2-border-secondary px-4 pt-2")}>
        <div className={tw("flex gap-6")}>
          {["Add", "Withdraw"].map((t) => <span key={t} data-r={`side-${t}`} className={tw(`relative pb-2 text-sm font-semibold leading-6 ${t === s.side ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{t}{t === s.side && <span className={tw("absolute inset-x-0 bottom-0 h-0.5 bg-v2-accent-500")} />}</span>)}
        </div>
        <span className={tw("p-1 text-v2-text-tertiary")}><Icon n="refresh" w={12} /></span>
      </div>
      <div className={tw("min-h-0 flex-1 overflow-hidden")}>
        {s.side === "Withdraw" ? <Withdraw s={s} /> : (
          <div className={tw("flex flex-col gap-2 px-4 py-3")}>
            <span className={tw("text-sm font-medium text-v2-text-primary")}>Amount</span>
            <AmountField id="add-sol" t="SOL" value="" balance="22.14" />
            <AmountField id="add-usdc" t="USDC" value="" balance="1,120.14" />
            <Button variant="disabled" className="mt-2 w-full">Enter an Amount</Button>
          </div>
        )}
      </div>
    </div>
  );
};

const HEAD = "bg-v2-base--1 px-2 py-2.5 text-left text-[12px] font-normal text-v2-text-secondary";

const Positions = ({ s }) => {
  const [min, max] = boundsOf(s);
  const rows = Array.from({ length: 16 }, (_, i) => rowsOf(s.shape, i * 2));
  return (
    <>
      <div className={tw("flex shrink-0 items-center gap-2 bg-v2-base-0 py-2 pl-3 pr-2.5")}>
        <div className={tw("flex gap-0.5 rounded-[4px] bg-v2-base--1 p-1")}>
          {["sol", "currency"].map((i) => <span key={i} className={tw("flex min-h-[20px] w-[24px] items-center justify-center")}><img src={`/assets/replica/${i}.svg`} alt="" className={tw(i === "sol" ? "opacity-70" : "")} style={{ width: 14, height: 14 }} /></span>)}
        </div>
        <span className={tw("flex gap-1.5 text-xsm font-medium text-v2-text-secondary")}>Total Liquidity:<span className={tw("text-v2-text-primary")}>{usd(4 * PRICE)}</span></span>
        <span className={tw("h-4 w-px bg-v2-border-secondary")} />
        <span className={tw("flex gap-1.5 text-xsm font-medium text-v2-text-secondary")}>Claimable Fees:<span className={tw("text-v2-text-primary")}>{usd(s.fees)}</span></span>
      </div>
      <table className={tw("w-full")}>
        <thead><tr className={tw("border-b border-v2-border-tertiary")}>{["Price Range", "Your Liquidity", "Claimable Fees", "PnL", "Actions"].map((h, i) => <th key={h} className={tw(`${HEAD} ${i === 0 ? "!pl-4" : ""}`)} style={i === 4 ? { textAlign: "right", paddingRight: 16 } : undefined}>{h}</th>)}</tr></thead>
        <tbody>
          <tr data-r="position" className={`${tw(`border-b border-v2-border-tertiary ${s.panel === "manage" ? "bg-v2-primary-tint-100" : ""}`)} replica-in`}>
            <td className={tw("min-w-[205px] py-2 pl-4 pr-2")}>
              <div className={tw("mb-0.5 flex items-center gap-2 text-xsm font-semibold text-v2-text-primary")}>{num(min)} - {num(max)}<span className={tw("text-v2-text-tertiary")}><Icon n="external" w={14} /></span></div>
              <div className={tw("text-xxs text-v2-text-tertiary")}>USDC/SOL • <Hint>Just Now</Hint></div>
              <svg width="128" height="20" viewBox="0 0 128 20">
                {rows.map((r, i) => <rect key={i} x={i * 8} y={18 - r * 1.6} width="7" height={r * 1.6} rx="1" fill={i < 8 ? USDC : SOL} />)}
                <rect x="63" y="3" width="2" height="15" rx="1" fill="#24c98d" />
              </svg>
            </td>
            <td className={tw("min-w-[140px] px-2 py-2.5")}>
              <div className={tw("flex flex-col gap-1")}><span className={tw("text-xs font-medium text-v2-text-primary")}>{usd(4 * PRICE)}</span><Coin t="SOL" amount={2} worth={2 * PRICE} /><Coin t="USDC" amount={2 * PRICE} worth={2 * PRICE} /></div>
            </td>
            <td data-r="fees-cell" className={tw("min-w-[140px] px-2 py-2.5")}>
              <div className={tw("flex flex-col gap-1")}><span className={tw("text-xs font-medium text-v2-text-primary")}>{usd(s.fees)}</span><Coin t="SOL" amount={0} worth={0} /><Coin t="USDC" amount={s.fees} worth={s.fees} /></div>
            </td>
            <td className={tw("min-w-[75px] px-2 py-2.5")}><span className={tw(`text-[12px] font-medium ${s.pnl ? "text-v2-success-primary" : "text-v2-text-primary"}`)}>{s.pnl ? "+" : ""}{usd(s.pnl)}</span></td>
            <td className={tw("py-2.5 pr-4")}>
              <div className={tw("flex items-center justify-end gap-1")}>
                {s.fees > 0 && <Button id="claim" size="icon" variant="success"><Icon n="claim" /></Button>}
                <Button size="icon" variant="purple"><Icon n="ape" /></Button>
                <Button size="icon" variant="neutral"><Icon n="closePosition" /></Button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export const dlmmProPositionScene = {
  label: "Opening and managing a DLMM Pro position",
  initial: { sol: "", focus: "", shape: "Spot", lo: 10, hi: 10, scroll: 0, busy: "", panel: "", side: "Add", open: false, fees: 0, pnl: 0, toast: null },
  steps: [
    {
      title: "Enter Amount",
      caption: "Type the amount of one token. Auto-Fill works out the other from the pool price.",
      actions: [{ cam: "amounts", wait: 700 }, { to: "sol", click: true, set: { focus: "sol" }, wait: 300 }, { type: ["sol", "2.00"], wait: 1700 }, { set: { focus: "" } }],
    },
    {
      title: "Choose Strategy",
      caption: "Pick the shape of your liquidity: Spot, Curve, Bid-Ask or Wave.",
      actions: [{ cam: "form", set: { scroll: 150 }, wait: 700 }, { to: "strategy-Curve", click: true, set: { shape: "Curve" }, wait: 1000 }, { to: "strategy-Bid-Ask", click: true, set: { shape: "Bid-Ask" }, wait: 1000 }, { to: "strategy-Wave", click: true, set: { shape: "Wave" }, wait: 1000 }, { to: "strategy-Spot", click: true, set: { shape: "Spot" }, wait: 600 }],
    },
    {
      title: "Manage Strategies",
      caption: "Manage lets you choose which strategies the form shows and build your own.",
      actions: [{ cam: "form", wait: 500 }, { to: "manage", click: true, set: { panel: "strategies" }, wait: 1800 }, { cam: "strategies", wait: 1600 }, { to: "back", click: true, set: { panel: "" }, wait: 500 }],
    },
    {
      title: "Set Position Range",
      caption: "Drag either handle to set your price range. The position earns fees while the price stays inside it.",
      actions: [{ set: { scroll: 290 }, cam: "range", wait: 700 }, { to: "min-thumb", click: true, drag: 82, set: { lo: 5 }, wait: 600 }, { to: "max-thumb", click: true, drag: -82, set: { hi: 5 }, wait: 1400 }],
    },
    {
      title: "Create Position",
      caption: "Check the cost, then sign in your wallet. Your new position opens on the right.",
      actions: [{ cam: "form", set: { scroll: 470 }, wait: 1100 }, { to: "submit", click: true, set: { busy: "Creating Position..." }, wait: 1200 }, { set: { busy: "", open: true, panel: "manage", sol: "", scroll: 0, toast: ["Position Created", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] } }, { cam: "all", wait: 1900 }],
    },
    {
      title: "Claim Fees",
      caption: "Fees build up while the price is inside your range. Claim them from the position row.",
      actions: [{ set: { toast: null, fees: 1.84, pnl: 1.84 }, cam: "bottom", wait: 1400 }, { to: "claim", click: true, wait: 700 }, { set: { fees: 0, toast: ["Fees Claimed", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] }, wait: 2000 }],
    },
    {
      title: "Manage Position",
      caption: "Add more to the position from its panel, or withdraw part or all of it and close it.",
      actions: [{ set: { toast: null }, cam: "panel", wait: 1400 }, { to: "side-Withdraw", click: true, set: { side: "Withdraw" }, wait: 1500 }, { cam: "withdraw", wait: 2200 }],
    },
  ],
  render: (s) => {
    const [min, max] = boundsOf(s);
    return (
      <PoolPage
        toast={s.toast}
        balance={s.open ? "22.14" : undefined}
        details={<Details />}
        tabs={["Create Position", "Swap"]}
        tab="Create Position"
        scroll={s.scroll}
        form={<CreateForm s={s} />}
        panel={s.panel === "strategies" ? <StrategiesPanel /> : s.panel === "manage" ? <Manage s={s} /> : null}
        overlay={<><PriceLine price={min} label="Min Price" /><PriceLine price={max} label="Max Price" /></>}
        bottomTabs={["Positions", "History"]}
        bottom={s.open ? <Positions s={s} /> : <NoPositions />}
      />
    );
  },
};

export const DlmmProPosition = () => <Replica scene={dlmmProPositionScene} />;
