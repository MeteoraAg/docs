// The Discover page and universal search.
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { NoPositions, PoolPage, PositionForm } from "/snippets/replica/dlmm.jsx";
import { App, Token, tw } from "/snippets/replica/ui.jsx";

const Bolt = ({ w = 20 }) => <svg width={w} height={w} viewBox="0 0 24 24" fill="none"><path d="M12.4952 3.85805C12.5399 3.32146 11.8214 3.10301 11.5599 3.57371L6.43416 12.8C6.24902 13.1332 6.49 13.5428 6.87124 13.5428H11.4781C11.7706 13.5428 12.0006 13.7928 11.9764 14.0843L11.5478 19.2275C11.503 19.7641 12.2216 19.9826 12.4831 19.5119L17.6088 10.2856C17.794 9.95234 17.553 9.54279 17.1717 9.54279H12.5649C12.2724 9.54279 12.0423 9.29277 12.0666 9.00126L12.4952 3.85805Z" fill="currentColor" /></svg>;
const QuickCreateIcon = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12.4219 11.6201H14.5303L11.7354 14.999H10.7197L11.6338 12.5859H9.70312L10.9736 9.20703H13.5137L12.4219 11.6201ZM7.29199 1C8.0925 1 8.84624 1.15176 9.55176 1.45605C10.2572 1.76034 10.8701 2.17344 11.3906 2.69434C11.9111 3.21521 12.3239 3.82817 12.6289 4.5332C12.9339 5.23821 13.0861 5.99125 13.085 6.79199C13.0844 7.20749 13.0418 7.61028 12.96 8H9.93457L8.23828 12.5098C7.93088 12.5591 7.61534 12.5853 7.29199 12.585C6.49086 12.5849 5.73782 12.4322 5.0332 12.1279C4.32862 11.8237 3.71556 11.4114 3.19434 10.8906C2.67305 10.3697 2.25996 9.75683 1.95605 9.05176C1.65215 8.34663 1.50039 7.59289 1.5 6.79199C1.49967 5.99125 1.65143 5.23821 1.95605 4.5332C2.26074 3.82807 2.67379 3.21527 3.19434 2.69434C3.71488 2.17341 4.32769 1.76035 5.0332 1.45605C5.7386 1.15181 6.49164 1.00005 7.29199 1ZM6.71289 6.21289H4.39648V7.37207H6.71289V9.68848H7.87207V7.37207H10.1885V6.21289H7.87207V3.89648H6.71289V6.21289Z" fill="currentColor" /></svg>;
const GearFill = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3C12.434 3 12.8503 3.17261 13.1572 3.47949C13.464 3.78635 13.6367 4.20281 13.6367 4.63672V4.70996C13.6378 4.97321 13.715 5.2307 13.8604 5.4502C14.0056 5.66958 14.2123 5.84158 14.4541 5.94531C14.7008 6.05418 14.9749 6.08711 15.2402 6.03906C15.5055 5.99096 15.7506 5.86424 15.9434 5.67578L15.9932 5.62598C16.1449 5.47414 16.3251 5.35375 16.5234 5.27148C16.7221 5.18914 16.9354 5.14649 17.1504 5.14648C17.3654 5.14648 17.5787 5.18914 17.7773 5.27148C17.9759 5.35383 18.1567 5.47392 18.3086 5.62598C18.4607 5.77787 18.5807 5.9587 18.6631 6.15723C18.7454 6.35588 18.7881 6.56914 18.7881 6.78418C18.7881 6.99919 18.7454 7.21251 18.6631 7.41113C18.5808 7.60943 18.4604 7.78963 18.3086 7.94141L18.2588 7.99121C18.0703 8.18399 17.9436 8.42906 17.8955 8.69434C17.8475 8.95965 17.8804 9.23379 17.9893 9.48047V9.5459C18.093 9.7877 18.265 9.99436 18.4844 10.1396C18.7039 10.285 18.9614 10.3622 19.2246 10.3633H19.3633C19.7972 10.3633 20.2136 10.536 20.5205 10.8428C20.8274 11.1497 21 11.566 21 12C21 12.434 20.8274 12.8503 20.5205 13.1572C20.2136 13.464 19.7972 13.6367 19.3633 13.6367H19.29C19.0268 13.6378 18.7693 13.715 18.5498 13.8604C18.3304 14.0056 18.1584 14.2123 18.0547 14.4541C17.9458 14.7008 17.9129 14.9749 17.9609 15.2402C18.009 15.5055 18.1358 15.7506 18.3242 15.9434L18.374 15.9932C18.5259 16.1449 18.6462 16.3251 18.7285 16.5234C18.8109 16.7221 18.8535 16.9354 18.8535 17.1504C18.8535 17.3654 18.8109 17.5787 18.7285 17.7773C18.6462 17.9759 18.5261 18.1567 18.374 18.3086C18.2221 18.4607 18.0413 18.5807 17.8428 18.6631C17.6441 18.7454 17.4309 18.7881 17.2158 18.7881C17.0008 18.7881 16.7875 18.7454 16.5889 18.6631C16.3906 18.5808 16.2104 18.4604 16.0586 18.3086L16.0088 18.2588C15.816 18.0703 15.5709 17.9436 15.3057 17.8955C15.0403 17.8475 14.7662 17.8804 14.5195 17.9893C14.2777 18.093 14.0711 18.265 13.9258 18.4844C13.7805 18.7039 13.7032 18.9614 13.7021 19.2246V19.3633C13.7021 19.7972 13.5294 20.2136 13.2227 20.5205C12.9158 20.8274 12.4994 21 12.0654 21C11.6314 21 11.2151 20.8274 10.9082 20.5205C10.6014 20.2136 10.4287 19.7972 10.4287 19.3633V19.29C10.4224 19.0192 10.3353 18.7565 10.1777 18.5361C10.0202 18.3159 9.79995 18.1482 9.5459 18.0547C9.29921 17.9458 9.02509 17.9129 8.75977 17.9609C8.49449 18.009 8.24942 18.1358 8.05664 18.3242L8.00684 18.374C7.85506 18.5259 7.67486 18.6462 7.47656 18.7285C7.27793 18.8109 7.06463 18.8535 6.84961 18.8535C6.63457 18.8535 6.42131 18.8109 6.22266 18.7285C6.02414 18.6462 5.8433 18.5261 5.69141 18.374C5.53935 18.2221 5.41926 18.0413 5.33691 17.8428C5.25457 17.6441 5.21191 17.4309 5.21191 17.2158C5.21193 17.0008 5.25458 16.7875 5.33691 16.5889C5.41918 16.3906 5.53957 16.2104 5.69141 16.0586L5.74121 16.0088C5.92967 15.816 6.05639 15.5709 6.10449 15.3057C6.15253 15.0403 6.11961 14.7662 6.01074 14.5195C5.90701 14.2777 5.735 14.0711 5.51562 13.9258C5.29614 13.7805 5.03863 13.7032 4.77539 13.7021H4.63672C4.20281 13.7021 3.78635 13.5294 3.47949 13.2227C3.17261 12.9158 3 12.4994 3 12.0654C3.00001 11.6314 3.17262 11.2151 3.47949 10.9082C3.78635 10.6014 4.20282 10.4287 4.63672 10.4287H4.70996C4.98075 10.4224 5.24355 10.3353 5.46387 10.1777C5.68407 10.0202 5.85178 9.79995 5.94531 9.5459C6.05418 9.29921 6.08711 9.02509 6.03906 8.75977C5.99096 8.49449 5.86424 8.24942 5.67578 8.05664L5.62598 8.00684C5.47414 7.85506 5.35375 7.67486 5.27148 7.47656C5.18914 7.27793 5.14649 7.06463 5.14648 6.84961C5.14648 6.63457 5.18914 6.42131 5.27148 6.22266C5.35383 6.02414 5.47392 5.8433 5.62598 5.69141C5.77787 5.53935 5.9587 5.41926 6.15723 5.33691C6.35588 5.25457 6.56914 5.21191 6.78418 5.21191C6.99919 5.21193 7.21251 5.25458 7.41113 5.33691C7.60943 5.41918 7.78963 5.53957 7.94141 5.69141L7.99121 5.74121C8.18399 5.92967 8.42906 6.05639 8.69434 6.10449C8.95965 6.15253 9.23379 6.11961 9.48047 6.01074H9.5459C9.7877 5.90701 9.99436 5.735 10.1396 5.51562C10.285 5.29614 10.3622 5.03863 10.3633 4.77539V4.63672C10.3633 4.20281 10.536 3.78635 10.8428 3.47949C11.1497 3.17261 11.566 3 12 3ZM12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9Z" fill="currentColor" /></svg>;
const Lucide = ({ w = 16, children }) => <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
const Close = ({ w = 13 }) => <svg width={w} height={w} viewBox="0 0 14 14" fill="none"><path d="M1 13L13 1M1 1L13 13" stroke="currentColor" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const SortIcon = ({ on }) => (
  <span className={tw("inline-flex h-4 w-4 shrink-0 items-center justify-center")}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path className={tw("text-v2-text-tertiary/60")} d="M4.5 6.33333L6.70196 4.13137C7.09798 3.73535 7.29599 3.53735 7.52432 3.46316C7.72516 3.3979 7.94151 3.3979 8.14235 3.46316C8.37068 3.53735 8.56869 3.73535 8.9647 4.13137L11.1667 6.33333" fill="currentColor" />
      <path className={tw(on ? "text-v2-accent-500" : "text-v2-text-tertiary/60")} d="M4.5 9.33331L6.70196 11.5353C7.09798 11.9313 7.29599 12.1293 7.52432 12.2035C7.72516 12.2687 7.94151 12.2687 8.14235 12.2035C8.37068 12.1293 8.56869 11.9313 8.9647 11.5353L11.1667 9.33331" fill="currentColor" />
    </svg>
  </span>
);

// "warn" is the number of token warnings.
const POOLS = {
  nova: { a: "NOVA", type: "DLMM", fee: "5%", extra: ["Bin Step:", "125"], warn: 2, icons: ["quote"], age: "3h 30m", mc: [185440, -43.33], price: ["0.0000033 SOL", -39.91], tvl: [14210, 0], active: [13210, 58.18], fees: [5800, 522], volume: [97720, 622], volumeDelta: 1240, swaps: [1010, 271], trend: [24, 36, 14, 40, 12, 38, 40] },
  orbt: { a: "ORBT", type: "DAMM V2", fee: "2%", extra: ["Lock:", "100%"], warn: 1, icons: ["base-quote", "compound"], age: "2d 7h", mc: [108250, -3.17], price: ["0.0000018 SOL", -3.95], tvl: [29770, 116], active: [29870, 97.85], fees: [389.82, -39.78], volume: [18240, -55.68], volumeDelta: 42.64, swaps: [403, -45.69], trend: [42, 10, 8, 32, 34, 24, 22] },
  luma: { a: "LUMA", type: "DLMM", fee: "2%", extra: ["Bin Step:", "100"], warn: 2, icons: ["base-quote"], age: "19h 43m", mc: [1070000, 62.52], price: ["0.000019 SOL", 64.46], tvl: [73710, 211], active: [67440, 116], fees: [986.84, 24.82], volume: [37560, 17.95], volumeDelta: 90.15, swaps: [369, 23.41], trend: [40, 34, 32, 14, 26, 20, 6] },
  kite: { a: "KITE", type: "DAMM V2", fee: "1%", extra: ["Lock:", "100%"], warn: 1, icons: ["base-quote"], age: "1mo 9d", mc: [116810, 12.16], price: ["0.0000016 SOL", 12.86], tvl: [23470, 102], active: [24790, 112], fees: [51.82, 158], volume: [5320, 96.4], volumeDelta: 38.2, swaps: [96, 41.2], trend: [30, 28, 34, 38, 30, 12, 22] },
  met: { a: "MET", b: "USDC", type: "DLMM", fee: "0.2%", extra: ["Bin Step:", "20"], icons: ["quote"], age: "1y 3mo", mc: [92760000, 1.7], price: ["0.16167 USDC", 1.61], tvl: [218460, 101], active: [186110, 101], fees: [186.91, 60.13], volume: [93450, 34.1], volumeDelta: 21.7, swaps: [512, 18.4], trend: [42, 18, 12, 12, 13, 7, 6] },
  sol: { a: "SOL", b: "USDC", type: "DLMM", fee: "0.1%", extra: ["Bin Step:", "10"], icons: ["base-quote"], age: "2y 5mo", mc: [35750000000, 0.84], price: ["59.93 USDC", 0.84], tvl: [1970000, 2.1], active: [1240000, 4.6], fees: [2840, -39.96], volume: [3090000, -38.2], volumeDelta: -41.3, swaps: [4120, -12.6], trend: [30, 34, 26, 28, 20, 24, 18] },
};

const ORDER = { "Top Performers": ["nova", "orbt", "luma", "kite", "sol", "met"], Trending: ["met", "luma", "sol", "nova", "kite", "orbt"] };

const compact = (n) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(n);
const percent = (n) => `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n)}%`;

const Spark = ({ points }) => {
  const up = points[points.length - 1] <= points[0];
  const color = up ? "#24c98d" : "#f04438";
  const line = points.map((y, i) => (i ? `C ${(i - 0.5) * 16.6} ${points[i - 1]}, ${(i - 0.5) * 16.6} ${y}, ${i * 16.6} ${y}` : `M 0 ${y}`)).join(" ");
  return (
    <svg width="100" height="50" viewBox="0 0 100 50" fill="none">
      <path d={`${line} L 99.6 50 L 0 50 Z`} fill={color} fillOpacity="0.12" />
      <path d={line} stroke={color} strokeWidth="1.5" />
    </svg>
  );
};

const Value = ({ text, delta }) => (
  <div className={tw("flex flex-col items-end")}>
    <span>{text}</span>
    <span className={tw(`text-[11px] ${delta > 0 ? "text-v2-success-primary" : delta < 0 ? "text-v2-danger-primary" : "text-v2-text-secondary"}`)}>{delta > 0 ? "+" : ""}{percent(delta)}</span>
  </div>
);

const COLUMNS = [
  ["Price Trend", 130, "", (p) => <Spark points={p.trend} />],
  ["Token Age", 130, "sort", (p) => p.age],
  ["Market Cap", 130, "hint sort", (p) => <Value text={`$${compact(p.mc[0])}`} delta={p.mc[1]} />],
  ["Pool Price", 170, "sort", (p) => <Value text={p.price[0]} delta={p.price[1]} />],
  ["TVL", 130, "hint sort", (p) => <Value text={`$${compact(p.tvl[0])}`} delta={p.tvl[1]} />],
  ["Active TVL", 130, "hint sort", (p) => <Value text={`$${compact(p.active[0])}`} delta={p.active[1]} />],
  ["Fees", 130, "sort", (p, k) => <Value text={`$${compact(p.fees[0] * k)}`} delta={p.fees[1]} />],
  ["Fees/Active TVL", 134, "hint sort", (p, k) => <Value text={percent((p.fees[0] * k * 100) / p.active[0])} delta={p.fees[1]} />],
  ["Volume", 130, "sort", (p, k) => <Value text={`$${compact(p.volume[0] * k)}`} delta={p.volume[1]} />],
  ["Volume/Active TVL", 151, "hint sort", (p, k) => <Value text={percent((p.volume[0] * k * 100) / p.active[0])} delta={p.volumeDelta} />],
  ["Swaps", 130, "sort", (p, k) => <Value text={compact(Math.round(p.swaps[0] * k))} delta={p.swaps[1]} />],
];

const TH = "flex h-[41px] shrink-0 items-center gap-1 whitespace-nowrap border-b border-v2-border-tertiary px-1.5 py-1.5 text-xsm font-medium text-v2-text-tertiary";
const TD = "flex shrink-0 items-center px-3 py-4 text-sm text-v2-text-primary";

const PoolCell = ({ p, rank }) => (
  <div className={tw("flex w-[304px] shrink-0 items-center gap-2 px-4")}>
    <div className={tw("flex items-center gap-2.5")}>
      <div className={tw("flex flex-col items-center justify-center gap-1")}>
        <span className={tw("text-xsm font-medium text-v2-text-secondary")}>#{rank}</span>
        <span className={tw("text-v2-text-tertiary")}><Icon n="star" w={16} /></span>
      </div>
      <div className={tw("flex w-[91px] shrink-0 flex-col items-start gap-1.5")}>
        <div className={tw("flex items-center space-x-1 p-1")}><Token t={p.a} size={24} /><Token t={p.b ?? "SOL"} size={24} /></div>
        {p.type === "DLMM" ? <img src="/assets/replica/dlmm-label.png" alt="" style={{ width: 42, height: 18 }} /> : <img src="/assets/replica/dammv2-label.png" alt="" style={{ width: 57, height: 18 }} />}
      </div>
    </div>
    <div className={tw("flex min-w-0 flex-col gap-1.5 leading-tight")}>
      <div className={tw("flex items-center gap-1")}>
        <span className={tw("text-sm font-medium text-v2-text-primary")}>{p.a}-{p.b ?? "SOL"}</span>
        {p.warn && <span className={tw("inline-flex h-5 items-center gap-0.5 text-v2-warning-primary [&_svg]:fill-v2-warning-primary")}><Icon n="shield" w={14} /><span className={tw("text-xs leading-5")}>{p.warn}</span></span>}
      </div>
      <div className={tw("flex")}>
        <span className={tw("whitespace-nowrap text-xxs text-v2-text-secondary")}>Fee: <span className={tw("text-v2-text-primary")}>{p.fee}</span></span>
        <span className={tw("whitespace-nowrap text-xxs text-v2-text-secondary before:content-['•'] before:mx-0.5")}>{p.extra[0]} <span className={tw("text-v2-text-primary")}>{p.extra[1]}</span></span>
      </div>
      <div className={tw("mt-0.5 flex items-center gap-1.5")}>{p.icons.map((i) => <img key={i} src={`/assets/replica/${i}.svg`} alt="" className={tw("h-5 w-5 shrink-0")} />)}</div>
    </div>
  </div>
);

const rows = (s) => {
  const list = ORDER[s.tab].map((id) => ({ id, ...POOLS[id] })).filter((p) => s.type === "All" || p.type === s.type).map((p, i) => ({ ...p, rank: i + 1 }));
  return s.sort ? [...list].sort((a, b) => b.fees[0] / b.active[0] - a.fees[0] / a.active[0]) : list;
};

const Table = ({ s }) => {
  const k = s.time === "24H" ? 9.4 : 1;
  const strip = { transform: `translateX(-${s.scroll}px)` };
  return (
    <div className={tw("relative mt-2 min-h-0 flex-1 overflow-hidden rounded-t-lg")}>
      <div data-r="compare" className={tw("absolute left-[536px] top-0 h-[344px] w-[640px]")} />
      <div className={tw("flex bg-v2-base-0")}>
        <div className={tw(`${TH} w-[304px] !pl-1.5`)}>
          <div className={tw("flex w-[212px] rounded-md bg-v2-base-3 p-1 text-xs font-medium")}>
            {["All", "DLMM", "DAMM V2"].map((t) => <span key={t} data-r={`type-${t}`} className={tw(`flex h-5 flex-1 items-center justify-center rounded ${s.type === t ? "bg-v2-gray-300 text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{t}</span>)}
          </div>
        </div>
        <div className={tw("h-[41px] w-[973px] shrink-0 overflow-hidden")}>
          <div className={`${tw("flex")} replica-move`} style={strip}>
            {COLUMNS.map(([label, width, flags]) => (
              <div key={label} data-r={`sort-${label}`} className={tw(`${TH} ${label === "Price Trend" ? "justify-center" : "justify-end"} ${s.sort && label === "Fees/Active TVL" ? "bg-v2-base-1 text-v2-text-primary" : ""}`)} style={{ width }}>
                <span className={tw(flags.includes("hint") ? "underline decoration-dashed underline-offset-2" : "")}>{label}</span>
                {flags.includes("sort") && <SortIcon on={s.sort && label === "Fees/Active TVL"} />}
              </div>
            ))}
          </div>
        </div>
        <div className={tw(`${TH} w-[115px] justify-center border-l`)}><span className={tw("underline decoration-dashed underline-offset-2")}>Ape In</span></div>
      </div>
      {rows(s).map((p) => (
        <div key={p.id} data-r={`row-${p.id}`} className={`${tw("flex h-[101px] border-b border-v2-border-tertiary bg-v2-base--1")} replica-in`}>
          <PoolCell p={p} rank={p.rank} />
          <div className={tw("w-[973px] shrink-0 overflow-hidden")}>
            <div className={`${tw("flex h-full")} replica-move`} style={strip}>
              {COLUMNS.map(([label, width, , cell]) => <div key={label} className={tw(`${TD} ${label === "Price Trend" ? "justify-center" : "justify-end"}`)} style={{ width }}>{cell(p, k)}</div>)}
            </div>
          </div>
          <div className={tw("flex w-[115px] shrink-0 items-center justify-center border-l border-v2-border-tertiary")}>
            <span className={tw("flex size-8 items-center justify-center rounded-md bg-v2-primary-tint-200 text-v2-primary-500")}><Bolt w={16} /></span>
          </div>
        </div>
      ))}
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div className={tw("flex flex-col items-end gap-1")}>
    <p className={tw("whitespace-nowrap text-base font-medium text-v2-text-tertiary")}>{label}</p>
    <span className={tw("whitespace-nowrap text-lg font-medium uppercase text-v2-text-primary")}>{value}</span>
  </div>
);

const Rule = () => <div className={tw("mx-7 h-16 w-px bg-v2-border-secondary")} />;

const Hero = () => (
  <div className={tw("flex shrink-0 items-start justify-between gap-4")}>
    <div className={tw("flex flex-col items-start gap-2")}>
      <span className={tw("text-[36px] font-medium leading-[44px] tracking-[-0.8px] text-v2-text-primary")}>We build liquidity pools</span>
      <span className={tw("text-base text-v2-text-primary-alt")}>For Liquidity Providers, Launchpads, and Launches</span>
      <div className={tw("mt-2 flex items-center gap-3")}>
        <div className={tw("relative flex h-11 w-[220px] items-center gap-1 overflow-hidden rounded-lg px-3 font-medium text-v2-text-primary")} style={{ backgroundImage: "linear-gradient(251.72deg, rgb(245, 189, 0) 17.68%, rgb(245, 75, 0) 35.87%, rgb(110, 69, 255) 129.07%)" }}>
          <span className={tw("relative z-[1] flex items-center gap-1.5")}><Icon n="book" w={16} /><span className={tw("whitespace-nowrap text-sm")}>New? Start Here!</span></span>
          <img src="/assets/replica/metboi-pool.png" alt="" className={tw("absolute -right-1.5 -top-2 object-contain")} style={{ width: 80, height: 88 }} />
        </div>
        <div className={tw("relative flex h-11 w-[220px] items-center gap-1.5 overflow-hidden rounded-lg bg-v2-gray-300 px-3 font-medium text-v2-text-secondary")}>
          <span className={tw("relative z-[1] flex items-center gap-1.5")}><Icon n="army" w={16} /><span className={tw("whitespace-nowrap text-sm")}>Join the LP Army</span></span>
          <img src="/assets/replica/metboi-army.png" alt="" className={tw("absolute bottom-0 right-3 object-contain")} style={{ width: 40, height: 44 }} />
        </div>
      </div>
    </div>
    <div className={tw("mt-1 flex items-center")}>
      <Stat label="Total Value Locked" value="$201.80M" />
      <Rule />
      <Stat label="Swap Volume" value="$373.32B" />
      <Rule />
      <Stat label="Fees Generated" value="$2.04B" />
    </div>
  </div>
);

const SQUARE = "relative flex h-9 shrink-0 items-center justify-center rounded-md bg-v2-gray-200 text-v2-text-secondary";

const Toolbar = ({ s }) => (
  <div className={tw("flex shrink-0 items-center justify-between")}>
    <div className={tw("flex items-end gap-6 pt-0.5")}>
      {["All", "Favorites", "Top Performers", "Trending", "New Tokens", "RWA"].map((t) => <span key={t} data-r={`tab-${t}`} className={tw(`text-[17px] font-semibold ${s.tab === t ? "text-v2-accent-500" : "text-v2-text-secondary opacity-60"}`)}>{t}</span>)}
    </div>
    <div data-r="controls" className={tw("flex items-center gap-2 pb-0 pr-2")}>
      <div className={tw("flex h-9 min-w-[266px] items-center gap-2 overflow-hidden rounded-md bg-v2-base-1 pl-3 pr-2 text-v2-text-secondary shadow-sm")}><Icon n="tokenFilter" w={14} /><span className={tw("text-sm font-medium")}>Filter Token</span></div>
      <div className={tw("inline-flex h-9 shrink-0 items-center overflow-hidden rounded-md border border-v2-border-secondary bg-v2-base-0 text-sm")}>
        <div className={tw("flex items-center gap-1 px-1.5 py-1.5 text-v2-primary-500")}><Bolt /><span className={tw("whitespace-nowrap pr-1.5 font-medium text-v2-text-primary")}>Ape In</span></div>
        <div className={tw("flex items-center gap-2 bg-v2-base--2 px-3 py-1.5")}><span className={tw("font-semibold text-v2-text-primary")}>0.1</span><span className={tw("flex h-5 w-5 items-center justify-center")}><img src="/assets/replica/sol.svg" alt="" style={{ width: 14, height: 14 }} /></span></div>
      </div>
      <div data-r="time" className={tw("flex h-9 items-center gap-2 rounded-md bg-v2-base-1 px-3 py-1.5 text-sm font-semibold text-v2-text-secondary")}><span>{s.time}</span><Icon n={s.menu ? "collapse" : "chevronDown"} w={16} /></div>
      <div className={tw(`${SQUARE} w-9`)}><Icon n="columns" /></div>
      <div data-r="filter" className={tw(`${SQUARE} w-10`)}>
        <Icon n="filter" />
        <span className={tw("absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-v2-accent-500 bg-v2-accent-400-base text-xxs font-semibold text-v2-text-primary")}>5</span>
      </div>
    </div>
  </div>
);

const TimeMenu = ({ value }) => (
  <div data-r="time-menu" className={`${tw("absolute left-[1253px] top-[274px] z-40 min-w-[160px] rounded-lg border border-v2-border-secondary bg-v2-base-1 p-2 shadow-xl")} replica-in`}>
    {["5m", "30m", "1H", "2H", "4H", "12H", "24H"].map((t) => (
      <div key={t} data-r={`time-${t}`} className={tw(`flex items-center gap-3 px-2 py-2 ${t === value ? "text-v2-text-primary" : "text-v2-text-secondary"}`)}>
        <span className={tw(`flex size-4 items-center justify-center rounded-full border ${t === value ? "border-v2-accent-400-base" : "border-v2-border-primary"}`)}>{t === value && <span className={tw("size-2 rounded-full bg-v2-accent-400-base")} />}</span>
        <span className={tw("text-sm font-medium")}>{t}</span>
      </div>
    ))}
  </div>
);

const INPUT = "w-full min-w-0 px-3 py-2 rounded-md border text-sm";

const Range = ({ label, strong, value, min = "Min", max = "Max" }) => (
  <div className={tw("flex flex-col gap-2")}>
    <span className={tw(`ml-[1px] text-xsm text-v2-text-primary ${strong ? "font-medium" : ""}`)}>{label}</span>
    <div className={tw("flex items-center gap-2")}>
      <div className={tw("relative flex-1")}>
        <div className={tw(`${INPUT} ${value ? "border-v2-accent-400-base bg-v2-accent-400-base/16 text-v2-text-primary" : "border-v2-border-secondary bg-v2-base-0 text-v2-text-tertiary"}`)}>{value ?? min}</div>
        {value && <span className={tw("absolute right-2 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center text-v2-text-tertiary")}><Close w={10} /></span>}
      </div>
      <span className={tw("text-v2-text-tertiary")}>-</span>
      <div className={tw("flex-1")}><div className={tw(`${INPUT} border-v2-border-secondary bg-v2-base-0 text-v2-text-tertiary`)}>{max}</div></div>
    </div>
  </div>
);

const Check = ({ label }) => (
  <div className={tw("flex items-center gap-3 py-1.5")}><span className={tw("h-5 w-5 shrink-0 rounded-[5px] border border-v2-border-primary")} /><span className={tw("text-xsm text-v2-text-secondary")}>{label}</span></div>
);

const Caps = ({ children }) => <span className={tw("text-xs font-medium uppercase text-v2-text-tertiary")}>{children}</span>;

const FilterSheet = () => (
  <div className={`${tw("absolute bottom-0 right-0 top-0 z-50 flex w-[410px] flex-col bg-v2-base-1 shadow-xl")} replica-slide`}>
    <div className={tw("flex h-[49px] shrink-0 items-center justify-between border-b border-v2-border-secondary p-3")}>
      <span className={tw("text-sm font-semibold text-v2-text-primary")}>Filter by</span>
      <div className={tw("flex items-center gap-2")}>
        <span className={tw("mr-2 text-sm font-medium text-v2-accent-500")}>Clear all</span>
        <span data-r="filter-close" className={tw("text-v2-text-secondary")}><Close /></span>
      </div>
    </div>
    <div className={tw("flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-4")}>
      <div data-r="filter-top" className={tw("flex flex-col gap-3")}>
        <div className={tw("flex flex-col gap-2")}>
          <div className={tw("flex min-h-6 items-center gap-2")}><span className={tw("text-sm font-semibold text-v2-text-primary")}>Presets</span><span className={tw("text-xsm font-medium text-v2-text-tertiary")}>1/5</span></div>
          <div className={tw("flex items-center gap-[5px]")}>
            <div className={tw("rounded-lg border border-v2-accent-500 bg-v2-accent-400-base/16 px-3 py-2 text-sm text-v2-text-primary")}>Default</div>
            <div className={tw("flex items-center justify-center rounded-lg border border-v2-border-primary p-2 text-v2-text-secondary")}><Lucide w={20}><path d="M5 12h14" /><path d="M12 5v14" /></Lucide></div>
          </div>
        </div>
        <div className={tw("border-t border-v2-border-secondary")} />
        <div className={tw("flex flex-col gap-3")}>
          <span className={tw("text-sm font-semibold text-v2-text-primary")}>Token Details</span>
          <div className={tw("flex flex-col gap-1")}>
            <Caps>Both</Caps>
            <Check label="Verified" />
            <Check label="JupShield Safeguard" />
            <div className={tw("mt-0.5")}><Range label="Jupiter Organic Score" /></div>
          </div>
          <div className={tw("flex flex-col gap-1")}>
            <Caps>Base</Caps>
            <div className={tw("flex flex-col")}>{["New Listing", "No High Supply Concentration", "No High Single Ownership"].map((l) => <Check key={l} label={l} />)}</div>
          </div>
        </div>
      </div>
      <div data-r="filter-ranges" className={tw("flex flex-col gap-3")}>
        <Range label="Market Cap" value="70,000" min="Min $" max="Max $" />
        <Range label="Token Age (Hours)" />
        <Range label="Holders" value="15" />
        <Range label="Top 10 Holders" min="Min %" max="Max %" />
        <Range label="Dev Balance" min="Min %" max="Max %" />
      </div>
    </div>
  </div>
);

const RESULTS = [
  { b: "USDC", a: "SOL", fee: "0.04%", step: 4, mc: "$35.75B", tvl: "$2.29M", volume: "$8.14M", fees: "$3.20K" },
  { a: "NOVA", b: "SOL", fee: "0.01%", step: 100, mc: "$500.81K", tvl: "$412.30K", volume: "$5.07M", fees: "$253.85" },
  { a: "SOL", b: "USDC", fee: "0.01%", step: 1, mc: "$35.75B", tvl: "$135.76K", volume: "$4.63M", fees: "$609.70" },
  { a: "SOL", b: "USDC", fee: "0.10%", step: 10, mc: "$35.75B", tvl: "$1.97M", volume: "$3.09M", fees: "$2.84K", id: "result" },
  { a: "SOL", b: "MET", fee: "0.04%", step: 4, mc: "$35.75B", tvl: "$547.01K", volume: "$2.37M", fees: "$881.48" },
];

const TOKENS = [
  ["SOL", "Wrapped SOL", "So11...1112", "99", "$35.76B", "$689.26M", "$2.60B", "$275.62M"],
  ["JupSOL", "Jupiter Sta...", "jupS...x93v", "75", "$290.85M", "$290.85M", "$2.33M", "$32.11K"],
  ["JitoSOL", "Jito Staked...", "J1to...GCPn", "86", "$583.95M", "$583.95M", "$1.92M", "$96.84K"],
];

const Metrics = ({ items, className = "" }) => (
  <div className={tw(`grid shrink-0 grid-cols-[repeat(2,minmax(96px,auto))] gap-x-4 gap-y-[7px] text-xs leading-4 ${className}`)}>
    {items.map(([label, value]) => <div key={label} className={tw("flex min-w-[71px] items-center justify-end gap-1")}><span className={tw("text-v2-text-secondary")}>{label}</span><span className={tw("whitespace-nowrap text-v2-text-primary")}>{value}</span></div>)}
  </div>
);

const Dot = () => <span className={tw("size-[3px] shrink-0 rounded-full bg-v2-text-tertiary")} />;
const Hair = ({ className = "mx-5 w-[calc(100%-2.5rem)]" }) => <div className={tw(`h-[0.5px] shrink-0 bg-v2-border-secondary ${className}`)} />;
const HEADBUTTON = "flex items-center gap-1 rounded-lg bg-v2-base-2 px-2 py-1.5 text-[13px] font-medium leading-4 text-v2-text-secondary";

const Palette = ({ q }) => (
  <div className={`${tw("absolute inset-0 z-50 bg-black/80")} replica-in`}>
    <div className={tw("absolute left-[320px] top-4 flex h-[814px] w-[800px] flex-col overflow-hidden rounded-lg border border-v2-gray-300 bg-v2-base-0 shadow-lg")}>
      <div className={tw("flex shrink-0 items-center gap-2 border-b border-v2-border-secondary bg-v2-base--1 px-4 py-2")}>
        <span className={tw("text-v2-text-tertiary")}><Icon n="search" w={20} /></span>
        <span className={tw(`flex h-10 flex-1 items-center text-sm font-medium ${q ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{q || "Search by token, CA, or pool address"}</span>
        <div className={tw("flex shrink-0 items-center gap-2")}>
          {q && <><span className={tw("text-v2-text-secondary")}><Lucide><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></Lucide></span><span className={tw("h-5 w-px bg-v2-border-secondary")} /></>}
          <span className={tw(HEADBUTTON)}><Lucide><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /></Lucide>Paste</span>
          <span className={tw(HEADBUTTON)}>Esc</span>
        </div>
      </div>
      <div data-r="search-pools" className={tw("shrink-0")}>
        <div className={tw("flex flex-col gap-2 px-5 pt-2.5 pb-2.5")}>
          <p className={tw("text-sm font-medium leading-5 text-v2-text-primary")}>Pools</p>
          <div className={tw("flex items-center justify-between")}>
            <div className={tw("flex items-center gap-1")}>
              {["All", "DLMM", "DAMM V2"].map((t, i) => <span key={t} className={tw(`rounded-md border px-2.5 py-1 text-[13px] font-medium leading-5 ${i ? "border-transparent bg-v2-base-1 text-v2-text-secondary" : "border-v2-accent-500 bg-v2-accent-tint-100 text-v2-text-primary"}`)}>{t}</span>)}
            </div>
            <div className={tw("flex items-stretch gap-px text-v2-accent-500")}>
              <span className={tw("flex items-center gap-1 rounded-l-md bg-v2-accent-tint-100 py-1.5 pl-2 pr-1.5 text-xsm")}><QuickCreateIcon />Quick Create</span>
              <span className={tw("flex items-center rounded-r-md bg-v2-accent-tint-100 py-1.5 pl-1.5 pr-2")}><GearFill /></span>
            </div>
          </div>
        </div>
        {RESULTS.map((p, i) => (
          <div key={i}>
            <div data-r={p.id} className={tw(`flex items-center justify-between gap-3 px-5 py-2.5 ${i === 0 ? "bg-v2-base-2" : ""}`)}>
              <div className={tw("flex min-w-0 flex-1 items-center gap-3")}>
                <div className={tw("flex w-[73px] shrink-0 flex-col items-start gap-1")}>
                  <div className={tw("flex items-center space-x-1")}><Token t={p.a} size={20} /><Token t={p.b} size={20} /></div>
                  <img src="/assets/replica/dlmm-label.png" alt="" style={{ width: 37, height: 16 }} />
                </div>
                <div className={tw("flex min-w-0 flex-1 flex-col gap-0.5")}>
                  <span className={tw("text-sm leading-5 text-white")}>{p.a}-{p.b}</span>
                  <div className={tw("flex items-center gap-1.5 text-xs leading-4 text-v2-text-secondary")}><span>Fee: <span className={tw("text-v2-text-primary")}>{p.fee}</span></span><Dot /><span>Bin step: <span className={tw("text-v2-text-primary")}>{p.step}</span></span></div>
                </div>
              </div>
              <Metrics items={[["MC", p.mc], ["TVL", p.tvl], ["Volume", p.volume], ["Fees", p.fees]]} />
            </div>
            {i < RESULTS.length - 1 && <Hair />}
          </div>
        ))}
        <div className={tw("flex items-center gap-3 px-5 py-2.5 text-v2-text-secondary")}><span className={tw("h-[0.5px] flex-1 bg-v2-border-secondary")} /><span className={tw("flex items-center gap-1 text-sm")}>Show more<Icon n="chevronDown" /></span><span className={tw("h-[0.5px] flex-1 bg-v2-border-secondary")} /></div>
      </div>
      <div className={tw("mt-3 flex flex-col")}>
        <Hair className="w-full" />
        <p className={tw("px-5 py-2.5 text-sm font-medium leading-5 text-v2-text-primary")}>Tokens</p>
        {TOKENS.map(([t, name, mint, score, mc, tvl, volume, fees], i) => (
          <div key={t}>
            <div className={tw("flex items-center gap-3 px-5 py-2.5")}>
              <div className={tw("flex min-w-0 flex-1 items-center gap-3")}>
                <Token t={t} size={28} />
                <div className={tw("flex min-w-0 flex-col")}>
                  <div className={tw("flex items-center gap-1.5")}>
                    <p className={tw("text-sm font-medium leading-5 text-white")}>{t}</p>
                    <img src="/assets/replica/verified.svg" alt="" className={tw("size-4 shrink-0")} />
                    <span className={tw("flex items-center gap-1 text-v2-success-primary")}><Icon n="organic" w={14} /><span className={tw("text-xxs font-medium")}>{score}</span></span>
                  </div>
                  <div className={tw("flex items-center gap-1.5 text-xs leading-4 text-v2-text-secondary")}><span>{name}</span><Dot /><span className={tw("text-v2-text-tertiary")}>{mint}</span></div>
                </div>
              </div>
              <Metrics items={[["MC", mc], ["TVL", tvl], ["Volume", volume], ["Fees", fees]]} />
              <span className={tw("flex size-7 items-center justify-center rounded-md bg-v2-accent-tint-100 text-v2-accent-500")}><QuickCreateIcon /></span>
            </div>
            {i < TOKENS.length - 1 && <Hair />}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Home = ({ s }) => (
  <div className={tw("relative h-full")}>
    <App page="Discover">
      <div className={tw("flex h-full flex-col overflow-hidden px-6 pt-5")}>
        <Hero />
        <div className={tw("mt-7 flex min-h-0 flex-1 flex-col")}>
          <Toolbar s={s} />
          <Table s={s} />
        </div>
      </div>
    </App>
    {s.menu && <TimeMenu value={s.time} />}
    {s.sheet && <FilterSheet />}
    {s.search && <Palette q={s.q} />}
  </div>
);

export const discoverScene = {
  label: "Finding a pool on the Discover page",
  initial: { tab: "Top Performers", type: "All", time: "2H", menu: false, sheet: false, scroll: 0, sort: false, search: false, q: "", pool: false },
  steps: [
    {
      title: "Browse Pools",
      caption: "Top Performers is the default list. Switch to Trending or New Tokens to see other pools.",
      actions: [{ cam: "all", wait: 1100 }, { cam: "tab-Top Performers", wait: 700 }, { to: "tab-Trending", click: true, set: { tab: "Trending" }, wait: 1600 }, { to: "tab-Top Performers", click: true, set: { tab: "Top Performers" }, wait: 900 }],
    },
    {
      title: "Filter Pools",
      caption: "Pick DLMM or DAMM V2, or open the filter panel to set limits on market cap, holders and more.",
      actions: [{ cam: "type-DLMM", wait: 500 }, { to: "type-DLMM", click: true, set: { type: "DLMM" }, wait: 500 }, { to: "type-All", click: true, set: { type: "All" } }, { to: "filter", click: true, set: { sheet: true }, wait: 300 }, { cam: "filter-top", wait: 300 }, { cam: "filter-ranges", wait: 300 }, { to: "filter-close", click: true, set: { sheet: false } }],
    },
    {
      title: "Choose Timeframe",
      caption: "Change the timeframe to measure fees, volume and swaps over a longer or shorter window.",
      actions: [{ cam: "controls", wait: 500 }, { to: "time", click: true, set: { menu: true }, wait: 1100 }, { to: "time-24H", click: true, set: { time: "24H", menu: false }, wait: 600 }, { cam: "compare", wait: 1700 }],
    },
    {
      title: "Sort Pools",
      caption: "Scroll the table sideways for more columns. Sort by Fees/Active TVL to find the hardest working liquidity.",
      actions: [{ cam: "compare", wait: 600 }, { set: { scroll: 390 }, wait: 1300 }, { to: "sort-Fees/Active TVL", click: true, set: { sort: true }, wait: 2400 }],
    },
    {
      title: "Search",
      caption: "Press / anywhere to search. Type a token, a mint address or a pool address.",
      actions: [{ set: { scroll: 0 } }, { cam: "all", wait: 500 }, { to: "search", wait: 500 }, { set: { search: true }, wait: 700 }, { type: ["q", "SOL"], wait: 700 }, { cam: "search-pools", wait: 2000 }],
    },
    {
      title: "Open Pool Page",
      caption: "Select a pool to open its page, where you can add liquidity or swap.",
      actions: [{ cam: "search-pools", wait: 700 }, { to: "result", click: true, wait: 500 }, { set: { search: false, q: "", pool: true } }, { cam: "all", wait: 2600 }],
    },
  ],
  render: (s) =>
    s.pool ? (
      <PoolPage tab="Create Position" form={<PositionForm s={{ sol: "", focus: "", shape: "Spot", from: -34, to: 34, busy: "" }} />} bottom={<NoPositions />} />
    ) : (
      <Home s={s} />
    ),
};

export const Discover = () => <Replica scene={discoverScene} />;
