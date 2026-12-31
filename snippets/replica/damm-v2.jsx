// The DAMM v2 pool page.
import { PriceChart, PRICE } from "/snippets/replica/chart.jsx";
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { AmountField, App, Button, Hint, Pair, Segmented, Tabs, Token, num, tw, usd } from "/snippets/replica/ui.jsx";

// A full-range pool holds equal value of both tokens. Liquidity per SOL is the square root of the price.
const RATIO = PRICE;
const PER_SOL = Math.sqrt(PRICE);

const Svg = ({ box, size, className = "", children }) => (
  <svg width={size} height={size} viewBox={box} fill="none" className={tw(`shrink-0 ${className}`)}>{children}</svg>
);
const LockIcon = ({ size = 12, className }) => <Svg box="0 0 10 10" size={size} className={className}><path d="M7.5 4.5V3C7.5 1.61929 6.38071 0.5 5 0.5C3.61929 0.5 2.5 1.61929 2.5 3V4.5M3.4 9.5H6.6C7.44008 9.5 7.86012 9.5 8.18099 9.33651C8.46323 9.1927 8.6927 8.96323 8.83651 8.68099C9 8.36012 9 7.94008 9 7.1V6.9C9 6.05992 9 5.63988 8.83651 5.31901C8.6927 5.03677 8.46323 4.8073 8.18099 4.66349C7.86012 4.5 7.44008 4.5 6.6 4.5H3.4C2.55992 4.5 2.13988 4.5 1.81901 4.66349C1.53677 4.8073 1.3073 5.03677 1.16349 5.31901C1 5.63988 1 6.05992 1 6.9V7.1C1 7.94008 1 8.36012 1.16349 8.68099C1.3073 8.96323 1.53677 9.1927 1.81901 9.33651C2.13988 9.5 2.55992 9.5 3.4 9.5Z" stroke="currentColor" strokeOpacity="0.75" strokeLinecap="round" strokeLinejoin="round" /></Svg>;
const PermanentLockIcon = ({ className }) => <Svg box="0 0 14 14" size={14} className={className}><path d="M9.85352 7.08301C9.99795 7.08301 10.1285 7.11788 10.2451 7.1875C10.3149 7.22901 10.3796 7.28318 10.4395 7.34961L11.8223 8.89258C12.035 9.14077 12.204 9.41124 12.3281 9.7041C12.4521 9.99685 12.5136 10.3202 12.5137 10.6738C12.5137 11.4184 12.2573 12.0484 11.7432 12.5625C11.229 13.0766 10.5991 13.333 9.85449 13.333C9.1101 13.333 8.48084 13.0764 7.9668 12.5625C7.45267 12.0484 7.19531 11.4184 7.19531 10.6738C7.19534 10.3194 7.25779 9.99592 7.38184 9.70312C7.50591 9.41031 7.67404 9.14003 7.88672 8.89258L8.77637 7.89844C8.77531 7.8989 8.7745 7.89993 8.77344 7.90039L9.26855 7.34863C9.42806 7.17148 9.62316 7.08304 9.85352 7.08301ZM5.8623 0.0839844C6.66872 0.0836721 7.35652 0.368243 7.92578 0.9375C8.49509 1.50683 8.7791 2.19483 8.77832 3.00098V4.16699H9.3623C9.683 4.16707 9.95793 4.28215 10.1865 4.51074C10.415 4.73934 10.5287 5.01371 10.5283 5.33398V5.89551C10.3168 5.8231 10.0908 5.7832 9.85352 5.7832C9.24024 5.78324 8.69902 6.03923 8.30273 6.47949L8.30078 6.48145L6.91797 8.02344L6.90918 8.0332L6.90039 8.04395C6.6025 8.39049 6.36143 8.77474 6.18359 9.19434C5.98414 9.66506 5.89456 10.1641 5.89453 10.6729C5.89453 11.2665 6.01192 11.8246 6.24414 12.334H2.3623C2.04147 12.334 1.76636 12.2195 1.53809 11.9912C1.31 11.763 1.1957 11.4881 1.19531 11.167V5.33398C1.19531 5.0133 1.30964 4.73896 1.53809 4.51074C1.76675 4.28246 2.04186 4.16738 2.3623 4.16699H2.94531V3.00098C2.94531 2.19403 3.22988 1.50606 3.79883 0.9375C4.36777 0.368945 5.05575 0.0843733 5.8623 0.0839844ZM5.8623 1.25098C5.37619 1.25098 4.96235 1.42046 4.62207 1.76074C4.28179 2.10102 4.1123 2.51487 4.1123 3.00098V4.16699H7.6123V3.00098C7.6123 2.51487 7.44184 2.10102 7.10156 1.76074C6.76139 1.42065 6.3482 1.25105 5.8623 1.25098Z" fill="currentColor" /></Svg>;
const SettingIcon = () => <Svg box="0 0 24 24" size={14}><path d="M12 3C12.434 3 12.8503 3.17261 13.1572 3.47949C13.464 3.78635 13.6367 4.20281 13.6367 4.63672V4.70996C13.6378 4.97321 13.715 5.2307 13.8604 5.4502C14.0056 5.66958 14.2123 5.84158 14.4541 5.94531C14.7008 6.05418 14.9749 6.08711 15.2402 6.03906C15.5055 5.99096 15.7506 5.86424 15.9434 5.67578L15.9932 5.62598C16.1449 5.47414 16.3251 5.35375 16.5234 5.27148C16.7221 5.18914 16.9354 5.14649 17.1504 5.14648C17.3654 5.14648 17.5787 5.18914 17.7773 5.27148C17.9759 5.35383 18.1567 5.47392 18.3086 5.62598C18.4607 5.77787 18.5807 5.9587 18.6631 6.15723C18.7454 6.35588 18.7881 6.56914 18.7881 6.78418C18.7881 6.99919 18.7454 7.21251 18.6631 7.41113C18.5808 7.60943 18.4604 7.78963 18.3086 7.94141L18.2588 7.99121C18.0703 8.18399 17.9436 8.42906 17.8955 8.69434C17.8475 8.95965 17.8804 9.23379 17.9893 9.48047V9.5459C18.093 9.7877 18.265 9.99436 18.4844 10.1396C18.7039 10.285 18.9614 10.3622 19.2246 10.3633H19.3633C19.7972 10.3633 20.2136 10.536 20.5205 10.8428C20.8274 11.1497 21 11.566 21 12C21 12.434 20.8274 12.8503 20.5205 13.1572C20.2136 13.464 19.7972 13.6367 19.3633 13.6367H19.29C19.0268 13.6378 18.7693 13.715 18.5498 13.8604C18.3304 14.0056 18.1584 14.2123 18.0547 14.4541C17.9458 14.7008 17.9129 14.9749 17.9609 15.2402C18.009 15.5055 18.1358 15.7506 18.3242 15.9434L18.374 15.9932C18.5259 16.1449 18.6462 16.3251 18.7285 16.5234C18.8109 16.7221 18.8535 16.9354 18.8535 17.1504C18.8535 17.3654 18.8109 17.5787 18.7285 17.7773C18.6462 17.9759 18.5261 18.1567 18.374 18.3086C18.2221 18.4607 18.0413 18.5807 17.8428 18.6631C17.6441 18.7454 17.4309 18.7881 17.2158 18.7881C17.0008 18.7881 16.7875 18.7454 16.5889 18.6631C16.3906 18.5808 16.2104 18.4604 16.0586 18.3086L16.0088 18.2588C15.816 18.0703 15.5709 17.9436 15.3057 17.8955C15.0403 17.8475 14.7662 17.8804 14.5195 17.9893C14.2777 18.093 14.0711 18.265 13.9258 18.4844C13.7805 18.7039 13.7032 18.9614 13.7021 19.2246V19.3633C13.7021 19.7972 13.5294 20.2136 13.2227 20.5205C12.9158 20.8274 12.4994 21 12.0654 21C11.6314 21 11.2151 20.8274 10.9082 20.5205C10.6014 20.2136 10.4287 19.7972 10.4287 19.3633V19.29C10.4224 19.0192 10.3353 18.7565 10.1777 18.5361C10.0202 18.3159 9.79995 18.1482 9.5459 18.0547C9.29921 17.9458 9.02509 17.9129 8.75977 17.9609C8.49449 18.009 8.24942 18.1358 8.05664 18.3242L8.00684 18.374C7.85506 18.5259 7.67486 18.6462 7.47656 18.7285C7.27793 18.8109 7.06463 18.8535 6.84961 18.8535C6.63457 18.8535 6.42131 18.8109 6.22266 18.7285C6.02414 18.6462 5.8433 18.5261 5.69141 18.374C5.53935 18.2221 5.41926 18.0413 5.33691 17.8428C5.25457 17.6441 5.21191 17.4309 5.21191 17.2158C5.21193 17.0008 5.25458 16.7875 5.33691 16.5889C5.41918 16.3906 5.53957 16.2104 5.69141 16.0586L5.74121 16.0088C5.92967 15.816 6.05639 15.5709 6.10449 15.3057C6.15253 15.0403 6.11961 14.7662 6.01074 14.5195C5.90701 14.2777 5.735 14.0711 5.51562 13.9258C5.29614 13.7805 5.03863 13.7032 4.77539 13.7021H4.63672C4.20281 13.7021 3.78635 13.5294 3.47949 13.2227C3.17261 12.9158 3 12.4994 3 12.0654C3.00001 11.6314 3.17262 11.2151 3.47949 10.9082C3.78635 10.6014 4.20282 10.4287 4.63672 10.4287H4.70996C4.98075 10.4224 5.24355 10.3353 5.46387 10.1777C5.68407 10.0202 5.85178 9.79995 5.94531 9.5459C6.05418 9.29921 6.08711 9.02509 6.03906 8.75977C5.99096 8.49449 5.86424 8.24942 5.67578 8.05664L5.62598 8.00684C5.47414 7.85506 5.35375 7.67486 5.27148 7.47656C5.18914 7.27793 5.14649 7.06463 5.14648 6.84961C5.14648 6.63457 5.18914 6.42131 5.27148 6.22266C5.35383 6.02414 5.47392 5.8433 5.62598 5.69141C5.77787 5.53935 5.9587 5.41926 6.15723 5.33691C6.35588 5.25457 6.56914 5.21191 6.78418 5.21191C6.99919 5.21193 7.21251 5.25458 7.41113 5.33691C7.60943 5.41918 7.78963 5.53957 7.94141 5.69141L7.99121 5.74121C8.18399 5.92967 8.42906 6.05639 8.69434 6.10449C8.95965 6.15253 9.23379 6.11961 9.48047 6.01074H9.5459C9.7877 5.90701 9.99436 5.735 10.1396 5.51562C10.285 5.29614 10.3622 5.03863 10.3633 4.77539V4.63672C10.3633 4.20281 10.536 3.78635 10.8428 3.47949C11.1497 3.17261 11.566 3 12 3ZM12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9Z" fill="currentColor" /></Svg>;
const NoLiquidity = () => <Svg box="0 0 24 24" size={24} className="mb-2 text-v2-text-tertiary"><path d="M5.5712 11.251C5.38032 11.6962 5.23416 12.1618 5.13858 12.6416C4.86816 13.9994 5.00653 15.4073 5.53605 16.6865C6.06568 17.9657 6.96309 19.0597 8.11418 19.8291C9.26533 20.5984 10.6193 21.0087 12.0038 21.0088C13.2038 21.0088 14.38 20.6991 15.4218 20.1162L16.9726 21.5117C15.4993 22.4874 13.7715 23.0088 12.0038 23.0088C10.2237 23.0087 8.48293 22.4813 7.00285 21.4922C5.52286 20.5031 4.36938 19.0968 3.68839 17.4521C3.00741 15.8073 2.82992 13.9969 3.17764 12.251C3.34478 11.4119 3.63084 10.6063 4.02139 9.85547L5.5712 11.251ZM1.25674 3.33105C1.62621 2.92064 2.25837 2.88741 2.66885 3.25684L22.6689 21.2568C23.0792 21.6263 23.1125 22.2585 22.7431 22.6689C22.3737 23.0794 21.7415 23.1125 21.331 22.7432L18.5214 20.2148L17.0331 18.876V18.875L6.63468 9.5166V9.51758L5.14737 8.17871V8.17773L1.33096 4.74316C0.9205 4.3737 0.887297 3.74155 1.25674 3.33105ZM11.998 1.69043C12.2632 1.69034 12.5184 1.79586 12.706 1.9834L18.3661 7.64355C19.6251 8.90184 20.4823 10.5053 20.83 12.251C21.1253 13.7337 21.0407 15.2625 20.5917 16.6973L18.9042 15.1787C19.0461 14.342 19.0365 13.4824 18.8691 12.6416C18.6155 11.3685 18.0131 10.1926 17.1318 9.24414L16.9521 9.05762L11.9989 4.10449L9.44328 6.66406L7.955 5.3252L11.2909 1.98438C11.4783 1.79676 11.7329 1.69073 11.998 1.69043Z" fill="currentColor" /></Svg>;
const CalendarIcon = () => <Svg box="0 0 24 24" size={16}><path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></Svg>;
const WarningIcon = () => <Svg box="0 0 16 16" size={14} className="mt-[1px]"><path d="M8.00049 6.00015V8.66682M8.00049 11.3335H8.00715M7.07737 2.59464L1.59411 12.0657C1.28997 12.591 1.1379 12.8537 1.16038 13.0693C1.17998 13.2573 1.2785 13.4282 1.4314 13.5394C1.60671 13.6668 1.91022 13.6668 2.51723 13.6668H13.4837C14.0908 13.6668 14.3943 13.6668 14.5696 13.5394C14.7225 13.4282 14.821 13.2573 14.8406 13.0693C14.8631 12.8537 14.711 12.591 14.4069 12.0657L8.92361 2.59463C8.62056 2.07119 8.46904 1.80947 8.27135 1.72157C8.09892 1.64489 7.90206 1.64489 7.72962 1.72157C7.53194 1.80947 7.38041 2.07119 7.07737 2.59464Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></Svg>;
const WarningFill = ({ size, className }) => <Svg box="0 0 256 256" size={size} className={`text-v2-warning-primary ${className}`}><path d="M236.8 188.09 149.35 36.22a24.76 24.76 0 0 0-42.7 0L19.2 188.09a23.51 23.51 0 0 0 0 23.72A24.35 24.35 0 0 0 40.55 224h174.9a24.35 24.35 0 0 0 21.33-12.19 23.51 23.51 0 0 0 .02-23.72Z" fill="currentColor" /><path d="M120 104a8 8 0 0 1 16 0v40a8 8 0 0 1-16 0Zm8 88a12 12 0 1 1 12-12 12 12 0 0 1-12 12Z" fill="#181825" /></Svg>;
const PasteIcon = () => <Svg box="0 0 24 24" size={16}><path d="M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></Svg>;
const Spinner = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={tw("mr-1 animate-spin")}><circle cx="7" cy="7" r="5.5" stroke="rgba(248,130,78,0.25)" strokeWidth="2" /><path d="M7 1.5a5.5 5.5 0 0 1 5.5 5.5" stroke="#f76727" strokeWidth="2" strokeLinecap="round" /></svg>;

const Row = ({ label, children, className = "" }) => (
  <div className={tw(`flex items-center justify-between gap-2.5 ${className}`)}>
    <div className={tw("flex h-6 items-center text-xs text-v2-text-tertiary")}>{label}</div>
    <div className={tw("flex items-center justify-end gap-1 text-right text-xs text-v2-text-primary")}>{children}</div>
  </div>
);
const Change = ({ up, children }) => <span className={tw(`text-xs ${up ? "text-v2-success-primary" : "text-v2-danger-primary"}`)}>({children})</span>;
const Card = ({ className = "", children }) => <div className={tw(`shrink-0 bg-v2-base-0 px-4 py-3 ${className}`)}>{children}</div>;

const PoolDetails = () => (
  <div className={tw("flex h-full w-[280px] shrink-0 flex-col gap-[2px] overflow-hidden")}>
    <div className={tw("flex h-14 shrink-0 items-center rounded-t-lg bg-v2-base-0 pr-4")}>
      <div className={tw("flex min-w-0 flex-1 items-center gap-2 pl-3")}>
        <div className={tw("flex items-center p-1")}><Pair a="SOL" b="USDC" size={20} /></div>
        <div className={tw("flex flex-col gap-1")}>
          <div className={tw("flex items-center gap-1.5 text-[15px] font-semibold leading-5 text-v2-text-primary")}><span className={tw("text-v2-text-tertiary")}><Icon n="star" w={16} /></span>SOL-USDC</div>
          <div className={tw("flex items-center text-xxs leading-3 text-v2-text-secondary")}>Fee: <span className={tw("ml-0.5 text-v2-text-primary")}>0.25%</span><span className={tw("mx-1")}>•</span>Lock: <span className={tw("ml-0.5 text-v2-text-primary")}>1.44%</span></div>
        </div>
      </div>
      <span className={tw("text-v2-text-secondary")}><Icon n="chevronDown" w={24} /></span>
    </div>
    <div className={tw("flex shrink-0 items-center gap-2 bg-v2-base-0 px-4 py-3")}>
      <img src="/assets/replica/dammv2-label.png" alt="" style={{ width: 57, height: 18 }} />
      <div className={tw("flex items-center gap-1")}>{["dynamic-fee", "quote", "full-range"].map((i) => <img key={i} src={`/assets/replica/${i}.svg`} alt="" style={{ width: 18, height: 18 }} />)}</div>
    </div>
    <Card>
      <div className={tw("flex flex-col gap-0.5")}>
        <span className={tw("text-xsm text-v2-text-tertiary")}><Hint className="decoration-v2-text-tertiary">Current Pool Price</Hint></span>
        <div className={tw("flex items-center gap-1 text-xsm font-semibold text-v2-text-primary")}>{num(PRICE)}<span className={tw("text-v2-text-tertiary")}>USDC/SOL</span><span className={tw("text-v2-text-tertiary")}><Icon n="swap" /></span></div>
      </div>
    </Card>
    <Card>
      <div className={tw("flex flex-col gap-3")}>
        <div className={tw("flex flex-col gap-0.5")}><span className={tw("text-xsm text-v2-text-tertiary")}>Total Value Locked</span><span className={tw("text-sm font-semibold text-v2-text-primary")}>$291.7K</span></div>
        <div className={tw("flex items-center justify-between gap-2")}>
          <div className={tw("flex items-center gap-1.5")}><PermanentLockIcon className="text-v2-primary-600" /><span className={tw("text-xs text-v2-text-tertiary")}>Permanently Locked</span></div>
          <span className={tw("text-xs font-medium text-v2-text-primary")}>1.4407%</span>
        </div>
      </div>
    </Card>
    <Card className="flex flex-col gap-5">
      {[["SOL", "So11...1112", "2.43K", "99"], ["USDC", "EPjF...Dt1v", "145.9K", "100"]].map(([t, mint, amount, score]) => (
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
    <Card className="flex flex-col gap-1">
      <Row label="24h Volume">$41.8K<Change>-11.29%</Change></Row>
      <Row label="24h Fees">$104.5<Change>-11.3%</Change></Row>
      <Row label="24h Fees/TVL">0.04%<Change up>+9.27%</Change></Row>
      {[["Base Fee", "0.25%"], ["Dynamic Fee", "0%"], ["Total Trading Fee", "0.25%"], ["Protocol Fee", "0.05%"]].map(([label, v]) => <Row key={label} label={<Hint>{label}</Hint>}>{v}</Row>)}
      <Row label={<Hint>Fee Collection Token</Hint>}><span className={tw("flex items-center gap-1.5 font-medium")}><Token t="USDC" size={14} />Quote</span></Row>
    </Card>
    <Card className="flex-1 !py-[9px]">
      <span className={tw("text-sm font-medium text-v2-text-tertiary")}>Volume</span>
      <div className={tw("mt-0.5 text-base font-semibold text-v2-text-primary")}>$41,802.55</div>
    </Card>
  </div>
);

const Tool = ({ children }) => <div className={tw("flex items-center justify-center gap-1 px-1.5 py-1.5 text-v2-xsm font-medium leading-5 text-v2-text-secondary")}>{children}</div>;

const Chart = () => (
  <>
    <div className={tw("mb-[6px] flex h-10 w-full shrink-0 items-center justify-between gap-2 rounded-lg bg-v2-base-0 pl-4 pr-2")}>
      <span className={tw("text-sm font-semibold text-v2-text-primary underline decoration-dashed decoration-v2-text-tertiary underline-offset-4")}>Price Chart</span>
      <div className={tw("flex items-center gap-2")}>
        <div className={tw("flex items-stretch gap-px")}>
          <div className={tw("flex items-center gap-0.5 rounded-l-md bg-v2-primary-tint-300 py-1 pl-2 pr-1.5 text-xsm text-v2-text-primary")}><Icon n="ape" /><span className={tw("mx-0.5")}>Ape In</span><span className={tw("mr-0.5")}>0.1</span><Token t="SOL" size={16} /></div>
          <div className={tw("flex items-center rounded-r-md bg-v2-primary-tint-300 py-1 pl-1.5 pr-2 text-v2-primary-600")}><Icon n="gear" w={16} /></div>
        </div>
        <span className={tw("p-1 text-v2-text-tertiary")}><Icon n="collapse" w={18} /></span>
      </div>
    </div>
    <div className={tw("shrink-0 rounded-lg bg-v2-base--1")}>
      <div className={tw("flex h-[37px] items-center gap-4 border-b border-v2-border-tertiary pl-4 text-xsm font-medium text-v2-text-secondary")}>
        <span className={tw("flex gap-1.5")}>SOL Price (USD):<span className={tw("text-v2-text-primary")}>$59.91</span><span className={tw("text-v2-danger-primary")}>-3.70%</span></span>
        <span className={tw("flex gap-1.5")}>Market Cap:<span className={tw("text-v2-text-primary")}>$35.74B</span></span>
        <span className={tw("flex gap-1.5")}>24h Vol:<span className={tw("text-v2-text-primary")}>$2.6B</span></span>
      </div>
      <div className={tw("flex h-8 items-center gap-[5px] pl-2.5")}>
        <Tool>1h<Icon n="caret" w={14} /></Tool>
        <Tool><Icon n="fx" w={20} /></Tool>
        <Tool><Icon n="candles" w={20} /></Tool>
        <Tool><Icon n="flip" w={13} /><span className={tw("w-[38px]")}>Price</span></Tool>
        <Tool><Icon n="usd" w={14} /><span className={tw("w-[28px]")}>USD</span></Tool>
        <Tool><Icon n="gear" w={16} /></Tool>
        <Tool><Icon n="fullscreen" w={16} /></Tool>
      </div>
      <PriceChart />
    </div>
  </>
);

const Refresh = () => <span className={tw("flex items-center rounded-full bg-v2-border-secondary p-1.5 text-highlight")} style={{ fill: "currentColor" }}><Icon n="refresh" w={12} /></span>;

const DammPage = ({ toast, dialog, balance, bottom, right }) => (
  <App toast={toast} balance={balance} dialog={dialog}>
    <div className={tw("flex h-full pl-[6px]")}>
      <PoolDetails />
      <div className={tw("ml-[6px] flex h-full w-[733px] shrink-0 flex-col")}>
        <Chart />
        <div data-r="bottom" className={tw("mb-[6px] mt-[6px] flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-v2-base--1")}>
          <div className={tw("flex h-[41px] shrink-0 items-center border-b border-v2-border-tertiary bg-v2-base-0 pl-4 pr-3")}>
            <Tabs id="bottom-tab" tabs={["Positions", "History"]} value="Positions" className="gap-7" tab="py-2.5 leading-6" />
          </div>
          {bottom}
        </div>
      </div>
      <div className={tw("mb-[6px] ml-[6px] flex w-[403px] shrink-0 flex-col gap-[6px]")}>{right}</div>
    </div>
  </App>
);

const NoPositions = () => (
  <div className={tw("flex flex-1 flex-col items-center justify-center px-4")}>
    <NoLiquidity />
    <span className={tw("mb-0.5 text-sm font-medium text-v2-text-secondary")}>No Liquidity Positions</span>
    <span className={tw("mb-3 text-xs text-v2-text-disabled")}>Create a liquidity position to earn fees and rewards</span>
    <Button size="sm" variant="neutral">Learn about DAMM v2</Button>
  </div>
);

const valueOf = (p) => p.sol * PRICE + p.sol * RATIO;

const Amounts = ({ p, className = "font-medium text-v2-text-primary", gap = "gap-2", worth = "text-v2-text-secondary" }) =>
  [["SOL", p.sol, p.sol * PRICE], ["USDC", p.sol * RATIO, p.sol * RATIO]].map(([t, amount, value]) => (
    <div key={t} className={tw(`flex items-center text-xxs ${gap}`)}>
      <Token t={t} size={16} />
      <span className={tw(className)}>{num(amount)}</span>
      <span className={tw(`-ml-1 ${worth}`)}>({usd(value)})</span>
    </div>
  ));

const HEAD = "bg-v2-base--1 px-2 py-2.5 text-[12px] font-normal text-v2-text-secondary";
const DASHED = "text-xxs text-v2-text-tertiary underline decoration-dashed underline-offset-[2px]";

const Positions = ({ rows, selected, fees = 0 }) => (
  <>
    <div className={tw("flex shrink-0 items-center justify-between gap-2 bg-v2-base-0 py-2 pl-3 pr-2.5")}>
      <div className={tw("flex items-center gap-2")}>
        <div className={tw("flex gap-0.5 rounded-[4px] bg-v2-base--1 p-1")}>
          {["sol", "currency"].map((i) => <span key={i} className={tw("flex min-h-[20px] w-[24px] items-center justify-center")}><img src={`/assets/replica/${i}.svg`} alt="" className={tw(i === "sol" ? "opacity-70" : "")} style={{ width: 14, height: 14 }} /></span>)}
        </div>
        {[["Total Liquidity", rows.reduce((sum, p) => sum + valueOf(p), 0)], ["Claimable Fees", fees]].filter(([, v]) => v > 0).map(([label, v], i) => (
          <div key={label} className={tw("flex items-center gap-2.5")}>
            {i > 0 && <span className={tw("h-4 w-px bg-v2-border-secondary")} />}
            <span className={tw("flex items-center gap-1.5 py-[5px] text-xsm font-medium text-v2-text-secondary")}>{label}:<span className={tw("text-v2-text-primary")}>{usd(v)}</span></span>
          </div>
        ))}
      </div>
      <div className={tw("flex items-center gap-2")}>
        {fees > 0 && <Button size="sm" variant="outline" className="!border-v2-success-primary !py-0.5 !font-medium !text-v2-success-primary">Claim All</Button>}
        {rows.some((p) => !p.locked) && <Button size="sm" variant="outline" className="!py-0.5 !font-medium">Close All</Button>}
      </div>
    </div>
    <table className={tw("w-full border-collapse")}>
      <thead><tr className={tw("border-b border-v2-border-tertiary")}>{["Position", "Your Liquidity", "Claimable Fees", "PnL", "Actions"].map((h, i) => <th key={h} className={tw(`${HEAD} ${i === 0 ? "!pl-4" : ""}`)} style={i === 4 ? { textAlign: "right", paddingRight: 16, width: 168 } : { textAlign: "left" }}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((p, i) => (
          <tr key={p.id} data-r={`position-${i}`} className={`${tw(`border-b ${i === selected ? "border-v2-primary-tint-400 bg-v2-primary-tint-100" : "border-v2-border-tertiary bg-v2-base-0"}`)} replica-in`}>
            <td className={tw("min-w-[160px] py-2.5 pl-4 pr-2")}>
              <div className={tw("flex flex-col items-start gap-0.5")}>
                <div className={tw("flex items-center gap-1.5 text-xsm font-semibold text-v2-text-primary")}>{p.id}<span className={tw("text-v2-text-tertiary")}><Icon n="external" w={14} /></span></div>
                <span className={tw(DASHED)}>{p.age}</span>
              </div>
            </td>
            <td className={tw("min-w-[150px] px-2 py-2.5")}>
              <div className={tw("flex flex-col gap-1")}><span className={tw("text-xs font-medium text-v2-text-primary")}>{usd(valueOf(p))}</span><Amounts p={p} /></div>
            </td>
            <td className={tw("min-w-[150px] px-2 py-2.5")}>
              <div className={tw("flex flex-col gap-1")}>
                <span className={tw("text-xs font-medium text-v2-text-primary")}>{usd(fees)}</span>
                <div className={tw("flex items-center gap-1.5 text-xxs font-medium text-v2-text-primary")}><Token t="USDC" size={16} />{fees ? num(fees) : "0"}</div>
              </div>
            </td>
            <td className={tw("min-w-[75px] px-2 py-2.5")}>
              <div className={tw("inline-flex flex-col items-start gap-0.5")}>
                <span className={tw("border-b border-dashed border-title/20 text-xs font-medium leading-4 text-v2-text-primary")}>$0.00</span>
                <span className={tw("text-xxs leading-4 text-v2-text-secondary")}>0.00%</span>
              </div>
            </td>
            <td className={tw("py-2.5 pr-4")}>
              <div className={tw("flex items-center justify-end gap-1")}>
                {fees > 0 && <Button id="claim" size="icon" variant="success"><Icon n="claim" /></Button>}
                {!p.locked && <Button size="icon" variant="secondary"><Icon n="ape" /></Button>}
                <Button size="icon" variant="neutral" className={p.locked ? "!bg-v2-gray-400 !text-v2-text-disabled opacity-60" : ""}><Icon n="closePosition" /></Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
);

const Amount = ({ children }) => <span className={tw("text-sm font-medium text-v2-text-primary")}>{children}</span>;
const Divider = () => <div className={tw("h-px bg-v2-border-secondary")} />;
const Spacer = () => <div className={tw("mb-2 mt-2 h-px")} />;

const AFTER_CREATE = ["22.14", "1,120.14"];

// The deposit form, used to create a position and to add to the selected one.
const DepositForm = ({ sol = "", focus, busy, existing, wallet: [wallet, stable] = existing ? AFTER_CREATE : ["24.16", "1,240.00"] }) => {
  const amount = parseFloat(sol) || 0;
  const liquidity = amount * PER_SOL;
  return (
    <>
      <div data-r="amounts" className={tw("flex flex-col gap-2")}>
        <Amount>Amount</Amount>
        <AmountField id="sol" t="SOL" value={sol} worth={amount * PRICE} balance={wallet} active={focus === "sol"} />
        <AmountField id="usdc" t="USDC" value={amount ? num(amount * RATIO) : ""} worth={amount * RATIO} balance={stable} />
      </div>
      <Spacer />
      <div data-r="summary" className={tw("flex flex-col gap-2 text-xs")}>
        {[["Amount To Receive", amount ? `~${num(liquidity)} SOL-USDC` : "-"], ["Minimum Received Amount", amount ? `${num(liquidity * 0.995)} SOL-USDC` : "-"]].map(([label, v]) => (
          <div key={label} className={tw("flex items-center justify-between gap-3")}><span className={tw("text-v2-text-tertiary")}>{label}</span><span className={tw("text-v2-text-primary")}>{v}</span></div>
        ))}
        <div className={tw("flex items-center justify-between gap-3")}><span className={tw("text-v2-text-tertiary")}>Maximum Slippage</span><span className={tw("flex items-center gap-1 text-v2-text-primary")}>0.5%<span className={tw("text-v2-text-tertiary")}><SettingIcon /></span></span></div>
      </div>
      <Spacer />
      <div data-r="submit-area" className={tw("flex flex-col gap-3")}>
        {existing && (
          <>
            <Divider />
            <div className={tw("mb-2 flex items-center gap-2.5")}><span className={tw("h-5 w-5 rounded-[5px] border border-v2-border-primary")} /><span className={tw("text-xs leading-5 text-v2-text-secondary")}>Create New Position</span></div>
          </>
        )}
        <Button id="submit" variant={amount && !busy ? "primary" : "disabled"} className="w-full">{busy && <Spinner />}{busy || (existing ? "Deposit" : "Create Position")}</Button>
      </div>
    </>
  );
};

const CreatePanel = ({ s }) => (
  <div data-r="form" className={tw("flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-v2-base-0")}>
    <div className={tw("flex h-[37px] shrink-0 items-center justify-between border-b border-v2-border-secondary pr-4")}><Tabs tabs={["Create Position", "Swap"]} value="Create Position" /><Refresh /></div>
    <div className={tw("px-4 py-3")}><DepositForm sol={s.sol} focus={s.focus} busy={s.busy} /></div>
  </div>
);

// "Your Liquidity", shown above the management panel for the selected position.
const Summary = ({ rows, selected, fees = 0 }) => {
  const p = rows[selected];
  return (
    <div data-r="liquidity" className={tw("flex shrink-0 flex-col gap-3 rounded-lg bg-v2-base-0 px-4 py-3")}>
      <span className={tw("text-base font-semibold leading-6 text-v2-text-primary")}>Your Liquidity</span>
      <div className={tw("flex gap-1.5")}>
        {rows.map((row, i) => (
          <span key={row.id} data-r={`pill-${i}`} className={tw(`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium ${i === selected ? "border-v2-primary-tint-400 bg-v2-primary-tint-100 text-v2-primary-500" : "border-transparent bg-v2-base-1 text-v2-text-secondary"}`)}>{row.locked && <LockIcon />}{row.id}</span>
        ))}
      </div>
      <div className={tw("flex items-center gap-3")}><span className={tw("text-xs text-v2-text-tertiary")}>PnL</span><span className={tw("flex items-center gap-1 text-xs leading-4 text-v2-text-primary")}><span className={tw("border-b border-dashed border-title/20 font-medium")}>$0.00</span>(0.00%)</span></div>
      <Divider />
      <div className={tw("flex gap-4")}>
        <div className={tw("flex min-w-[140px] flex-1 flex-col gap-1")}>
          <span className={tw("text-xs text-v2-text-secondary")}>Your Liquidity</span>
          <Amount>{usd(valueOf(p))}</Amount>
          <Amounts p={p} gap="gap-1.5" className="text-xs font-medium text-v2-text-secondary" worth="text-xs text-v2-text-tertiary" />
        </div>
        <div className={tw("flex min-w-[140px] flex-1 flex-col gap-1")}>
          <span className={tw("text-xs text-v2-text-secondary")}>Claimable Fees</span>
          <Amount>{usd(fees)}</Amount>
          <div className={tw("flex items-center gap-1.5 text-xs font-medium text-v2-text-primary")}><Token t="USDC" size={16} />{fees ? num(fees) : "0"}</div>
        </div>
      </div>
    </div>
  );
};

const MORE = ["Lock", "Merge", "Send", "Split", "Delegate"];

// The management panel of the selected position. "scroll" moves the body under the fixed tabs.
// `menu` is true while the More menu is open, or the name of the item under the cursor.
const Manage = ({ tab, menu, scroll = 0, children }) => {
  const more = MORE.includes(tab);
  return (
    <div data-r="manage" className={tw("relative flex min-h-0 flex-1 flex-col rounded-lg bg-v2-base-0")}>
      <span data-r="tabs-and-menu" className={tw("absolute inset-x-0 top-0")} style={{ height: 200 }} />
      <div className={tw("flex shrink-0 items-start justify-between border-b border-v2-border-secondary px-4 pt-2")}>
        <div className={tw("flex items-start gap-6")}>
          {["Deposit", "Withdraw", "Swap"].map((t) => (
            <span key={t} data-r={`manage-${t}`} className={tw(`relative pb-2 text-md font-semibold leading-6 ${t === tab ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{t}{t === tab && <span className={tw("absolute inset-x-0 bottom-0 h-0.5 bg-v2-accent-500")} />}</span>
          ))}
          <span data-r="more" className={tw(`relative flex items-center gap-1 pb-2 text-md font-semibold leading-6 ${more || menu ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>
            {more ? tab : "More"}<span className={`${tw("flex")} replica-move`} style={{ transform: `rotate(${menu ? 180 : 0}deg)` }}><Icon n="chevronDown" w={14} /></span>
            {more && <span className={tw("absolute inset-x-0 bottom-0 h-0.5 bg-v2-accent-500")} />}
          </span>
        </div>
        <Refresh />
      </div>
      {menu && (
        <div data-r="menu" className={`${tw("absolute left-[214px] top-10 z-20 flex w-[150px] flex-col rounded-md border border-v2-border-secondary bg-v2-base--1 p-1 shadow-md")} replica-in`}>
          {MORE.map((o) => (
            <span key={o} data-r={`more-${o}`} className={tw(`flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm font-medium ${o === "Delegate" ? "text-v2-text-tertiary" : "text-v2-text-primary"} ${o === menu ? "bg-v2-base-0" : ""}`)}>
              {o}{o === "Delegate" && <span className={tw("rounded bg-v2-base-1 px-1.5 py-0.5 text-[10px] leading-none")}>Soon</span>}
            </span>
          ))}
        </div>
      )}
      <div className={tw("min-h-0 flex-1 overflow-hidden")}><div className={`${tw("px-4 py-3")} replica-move`} style={{ transform: `translateY(-${scroll}px)` }}>{children}</div></div>
    </div>
  );
};

const Percentage = ({ id, value }) => (
  <>
    <div className={tw("flex items-center justify-between")}>
      <Amount>Amount</Amount>
      <div className={tw("flex gap-1")}>{[25, 50, 75, 100].map((p) => <span key={p} data-r={`${id}-${p}`} className={tw("rounded-lg bg-v2-base-1 px-2 py-0.5 text-xxs font-medium text-v2-text-secondary")}>{p}%</span>)}</div>
    </div>
    <div data-r={`${id}-input`} className={tw("mt-2 flex items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base-1 p-1 pr-0")}>
      <div className={tw("flex items-center gap-2 px-1 py-1")}><Pair a="SOL" b="USDC" size={20} gap="gap-1" /><span className={tw("text-sm font-medium text-v2-text-primary")}>SOL-USDC</span></div>
      <div className={tw("flex items-center")}><span className={tw("p-2 text-sm text-v2-text-primary")}>{value}</span><span className={tw("pr-2 text-sm text-v2-text-secondary")}>%</span></div>
    </div>
  </>
);

const WithdrawForm = ({ s, p }) => {
  const share = parseInt(s.withdraw, 10) / 100;
  const sol = p.sol * share;
  const usdc = sol * RATIO;
  return (
    <div className={tw("flex flex-col")}>
      <Percentage id="withdraw" value={s.withdraw} />
      <div className={tw("mt-3 flex flex-col gap-1.5 rounded-md border border-v2-border-secondary bg-v2-base-1 px-3.5 py-3")}>
        <span className={tw("text-xs text-v2-text-tertiary")}>You withdraw</span>
        <span className={tw("text-[15px] font-semibold text-v2-text-primary")}>{usd(sol * PRICE + usdc)}</span>
        <div className={tw("mt-0.5 flex flex-col gap-1.5 text-xsm")}>
          {[["SOL", sol, sol * PRICE], ["USDC", usdc, usdc]].map(([t, amount, value]) => (
            <div key={t} className={tw("flex items-center gap-1.5")}><Token t={t} size={18} /><span className={tw("flex items-center gap-1 text-v2-text-primary")}>{num(amount)}<span className={tw("text-xs text-v2-text-tertiary")}>({usd(value)})</span></span></div>
          ))}
        </div>
      </div>
      <Spacer />
      <div className={tw("flex flex-col gap-2 text-xs")}>
        {[["Minimum Received", `${num(sol * 0.995)} SOL + ${num(usdc * 0.995)} USDC`], ["Maximum Slippage", "0.5%"]].map(([label, v]) => (
          <div key={label} className={tw("flex items-center justify-between gap-3")}><span className={tw("text-v2-text-tertiary")}>{label}</span><span className={tw("text-v2-text-primary")}>{v}</span></div>
        ))}
      </div>
      <div className={tw("mb-3 mt-2 h-px")} />
      <div className={tw("flex w-full items-stretch gap-2")}>
        {share === 1 && (
          <div className={tw("flex min-w-0 flex-1 items-stretch gap-0.5 text-sm font-medium text-v2-accent-500")}>
            <span className={tw("flex flex-1 items-center justify-center gap-1.5 rounded-l-lg bg-v2-accent-tint-200 px-3")}><Icon n="ape" w={16} />Zap Out</span>
            <span className={tw("flex items-center justify-center rounded-r-lg bg-v2-accent-tint-200 px-3")}><SettingIcon /></span>
          </div>
        )}
        <Button id="withdraw-submit" variant={s.busy ? "disabled" : "primary"} className="min-w-0 flex-1">{s.busy && <Spinner />}{s.busy || (share === 1 ? "Close Position" : "Withdraw")}</Button>
      </div>
    </div>
  );
};

const Intro = ({ title, children }) => (
  <div className={tw("flex flex-col gap-1")}>
    <span className={tw("text-sm font-semibold text-v2-text-primary")}>{title}</span>
    <span className={tw("text-xs font-medium text-v2-text-tertiary")}>{children}</span>
  </div>
);

// A position in the Merge and Send forms. "radio" makes it one of the positions to choose from.
const PositionCard = ({ id, p, selected, radio, dim }) => (
  <div data-r={id} className={tw(`flex items-start gap-2.5 rounded-lg border bg-v2-base-1 p-3 ${selected ? "border-v2-accent-500" : "border-v2-border-secondary"} ${dim ? "opacity-60" : ""}`)}>
    {radio && <span className={tw(`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${selected ? "border-v2-accent-500" : "border-v2-border-primary"}`)}>{selected && <span className={tw("h-2 w-2 rounded-full bg-v2-accent-500")} />}</span>}
    <div className={tw("flex min-w-0 flex-1 items-start justify-between gap-3")}>
      <div className={tw("flex min-w-0 flex-col gap-1.5")}>
        <Amount>{p.id}</Amount>
        <div className={tw("flex flex-col gap-1")}>
          {[["SOL", p.sol, p.sol * PRICE], ["USDC", p.sol * RATIO, p.sol * RATIO]].map(([t, amount, value]) => (
            <div key={t} className={tw("flex items-center gap-1.5 text-xs")}><Token t={t} size={14} /><span className={tw("flex items-center gap-1 font-medium text-v2-text-secondary")}>{num(amount)}<span className={tw("font-normal text-v2-text-tertiary")}>({usd(value)})</span></span></div>
          ))}
        </div>
      </div>
      <div className={tw("flex shrink-0 flex-col items-end gap-0.5")}><span className={tw("text-xs text-v2-text-tertiary")}>Total Value</span><Amount>{usd(valueOf(p))}</Amount></div>
    </div>
  </div>
);

const Group = ({ label, children }) => <div className={tw("flex flex-col gap-1.5")}><span className={tw("text-xs font-medium text-v2-text-secondary")}>{label}</span>{children}</div>;

const MergeForm = ({ s, p }) => (
  <div className={tw("flex flex-col gap-3")}>
    <Intro title="Merge">Pick one other open position to merge with this one.</Intro>
    <Group label="Current position"><PositionCard p={p} selected={Boolean(s.other)} /></Group>
    <Group label="Select position to merge">
      <div className={tw("flex flex-col gap-2")}>{s.rows.filter((row) => row.id !== p.id).map((row, i) => <PositionCard key={row.id} id={`merge-${i}`} p={row} radio selected={row.id === s.other} dim={s.busy} />)}</div>
    </Group>
    <Button id="merge" variant={s.other && !s.busy ? "primary" : "disabled"} className="w-full">{s.busy || "Merge Positions"}</Button>
  </div>
);

const Warning = ({ children }) => <div className={tw("flex items-start gap-2 rounded-lg bg-v2-warning-opacity1 px-3 py-2.5 text-xs font-medium text-v2-warning-primary")}><WarningIcon />{children}</div>;

const SendForm = ({ s, p }) => (
  <div className={tw("flex flex-col gap-2")}>
    <Intro title="Send Position">Transfer this NFT. Recipient gets liquidity, fees, and rewards.</Intro>
    <div className={tw("mt-1")}><Group label="Position"><PositionCard p={p} /></Group></div>
    <div className={tw("mb-1")}>
      <Group label="Recipient">
        <div data-r="recipient" className={tw("flex items-center gap-2 rounded-lg border border-v2-border-secondary bg-v2-base-1 py-1.5 pl-3 pr-2")}>
          <span className={tw(`min-w-0 flex-1 overflow-hidden whitespace-nowrap text-sm leading-5 ${s.recipient ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{s.recipient || "Enter wallet address"}</span>
          <span data-r="paste" className={tw("flex shrink-0 items-center justify-center rounded-lg bg-v2-base-2 p-1.5 text-v2-text-secondary")}><PasteIcon /></span>
        </div>
      </Group>
    </div>
    <Warning>Sending is irreversible. Double-check the recipient address before confirming.</Warning>
    <Button id="send" variant={s.recipient && !s.busy ? "primary" : "disabled"} className="mt-1 w-full">Send Position</Button>
  </div>
);

const SendConfirm = ({ s, p }) => (
  <div className={`${tw("absolute inset-0 z-40 flex items-center justify-center bg-black/80")} replica-in`}>
    <div data-r="send-confirm" className={tw("flex w-[500px] flex-col overflow-hidden rounded-lg border border-v2-gray-300 bg-v2-base-0 shadow-lg")}>
      <div className={tw("flex items-center justify-between border-b border-v2-border-secondary px-4 py-2.5")}><span className={tw("text-[15px] font-medium leading-none text-v2-text-primary")}>Send Confirmation</span><span className={tw("text-v2-text-tertiary")}><Icon n="x" w={22} /></span></div>
      <div className={tw("flex flex-col gap-3 p-4")}>
        <div className={tw("flex flex-col items-center")}>
          <WarningFill size={40} className="mb-2" />
          <span className={tw("text-center text-base font-medium leading-5 text-v2-text-primary")}>Send this position?</span>
          <span className={tw("mt-1 max-w-sm text-center text-xsm leading-5 text-v2-text-tertiary")}>The recipient will control the liquidity, fees, and rewards.</span>
        </div>
        <Warning>This cannot be undone and you will no longer own this position.</Warning>
        <div className={tw("flex flex-col gap-2 rounded-lg bg-v2-base-1 px-3 py-2.5 text-sm leading-5 text-v2-text-primary")}>
          <div className={tw("flex items-center justify-between gap-3")}><span className={tw("text-v2-text-secondary")}>Position</span>{p.id}</div>
          <Divider />
          <div className={tw("flex items-center justify-between gap-3")}><span className={tw("text-v2-text-secondary")}>Total value</span>{usd(valueOf(p))}</div>
          <Divider />
          <div className={tw("flex flex-col gap-1")}><span className={tw("text-v2-text-secondary")}>Recipient</span>{s.recipient}</div>
        </div>
        <div className={tw("flex gap-2")}>
          <Button variant="neutral" className={`flex-1 ${s.busy ? "!bg-v2-base-0 !text-v2-text-disabled" : ""}`}>Cancel</Button>
          <Button id="send-yes" variant={s.busy ? "disabled" : "primary"} className="flex-1">{s.busy || "Confirm"}</Button>
        </div>
      </div>
    </div>
  </div>
);

const Detail = ({ label, children = "-" }) => (
  <div className={tw("flex items-center justify-between gap-3")}>
    <span className={tw("text-xs font-medium text-v2-text-tertiary")}>{label}</span>
    <span className={tw(`flex items-center gap-1.5 text-right text-xs ${children === "-" ? "font-medium text-v2-text-tertiary" : "text-v2-text-primary"}`)}>{children}</span>
  </div>
);

const Locked = ({ p, pct, filled = true, extra }) => {
  const sol = (p.sol * pct) / 100;
  return (
    <div data-r="locked" className={tw("flex flex-col gap-2")}>
      <Detail label="Value Locked">{filled ? usd((valueOf(p) * pct) / 100) : "-"}</Detail>
      {[["SOL", sol, sol * PRICE], ["USDC", sol * RATIO, sol * RATIO]].map(([t, amount, value]) => (
        <Detail key={t} label={`${t} Value Locked`}>{filled ? <><Token t={t} size={16} />{num(amount)}<span className={tw("text-v2-text-secondary")}>({usd(value)})</span></> : "-"}</Detail>
      ))}
      {extra}
    </div>
  );
};

const Field = ({ id, label, value, unit, open, options }) => (
  <div data-r={id} className={tw("relative mt-4")}>
    <div className={tw("mb-1 text-sm font-medium text-v2-text-primary")}>{label}</div>
    <div className={tw("flex gap-x-2")}>
      {value !== undefined && <div data-r={`${id}-value`} className={tw("flex h-11 flex-1 items-center rounded-lg border border-v2-border-secondary bg-v2-base--1 px-3.5 text-sm text-v2-text-primary")}>{value}</div>}
      <div data-r={`${id}-unit`} className={tw(`flex h-11 items-center justify-between rounded-lg border border-v2-border-secondary bg-v2-base--1 px-3 text-sm text-v2-text-primary ${value !== undefined ? "w-[112px]" : "w-full"}`)}>{unit}<span className={tw("text-v2-text-secondary")}><Icon n="chevronDown" w={16} /></span></div>
    </div>
    {open && (
      <div className={`${tw(`absolute right-0 top-[72px] z-20 flex flex-col rounded-lg border border-v2-border-secondary bg-v2-base--1 py-1.5 ${value !== undefined ? "w-[112px]" : "w-full"}`)} replica-in`}>
        {options.map((o) => <span key={o} data-r={`${id}-${o}`} className={tw("py-1.5 pl-4 pr-3 text-sm text-v2-text-primary")}>{o}</span>)}
      </div>
    )}
  </div>
);

const UNITS = ["Minute", "Day", "Week", "Fortnight", "Month", "Quarter", "Year"];
const SCHEDULES = ["Per Second", "Per Minute", "Daily", "Weekly", "Fortnightly", "Monthly", "Quarterly", "Yearly"];

const LockForm = ({ s, p }) => {
  const permanent = s.lockType === "Permanent";
  const pct = parseInt(s.percent, 10) || 0;
  const ready = s.duration && s.cliff;
  return (
    <>
      <Segmented id="lock-type" options={["Permanent", "Non-Permanent"]} value={s.lockType} />
      {permanent ? (
        <div className={tw("mt-4 flex flex-col")}>
          <div data-r="permanent-note" className={tw("rounded-lg border border-v2-border-secondary bg-v2-base-1 p-3")}>
            <div className={tw("text-sm font-medium text-v2-text-primary")}>Lock Liquidity Permanently</div>
            <div className={tw("mt-1.5 text-xs font-medium text-v2-text-tertiary")}>Token teams or individuals can permanently lock their liquidity. Liquidity gets sent to a lock token account but fees will still be claimable. Note: Technically, your liquidity tokens are not burned but permanently locked.</div>
          </div>
          <div data-r="permanent-amount" className={tw("mt-4")}><Percentage id="permanent" value={s.percent} /></div>
          <div className={tw("mt-3")}><Locked p={p} pct={pct} /></div>
          <Button id="lock" className="mt-4 w-full">Lock Liquidity</Button>
        </div>
      ) : (
        <div className={tw("mt-4 flex flex-col")}>
          <Percentage id="vested" value="100" />
          <div className={tw("text-right text-xs text-v2-text-tertiary")}>~{usd(valueOf(p))}</div>
          <div data-r="vesting">
            <div className={tw("mt-4")}>
              <div className={tw("mb-1 text-sm font-medium text-v2-text-primary")}>Vesting Start Date</div>
              <div className={tw("flex h-11 items-center gap-2 rounded-lg border border-v2-border-secondary bg-v2-base--1 px-4 text-[13px] text-v2-text-primary")}><span className={tw("text-v2-text-secondary")}><CalendarIcon /></span>26 Dec 2026, 14:10 UTC</div>
            </div>
            <Field id="duration" label="Vesting Duration" value={s.duration} unit={s.durationUnit} open={s.open === "duration"} options={UNITS} />
            <Field id="cliff" label="Cliff (Optional)" value={s.cliff} unit={s.cliffUnit} open={s.open === "cliff"} options={UNITS} />
            <Field id="schedule" label="Unlock Schedule" unit={s.schedule} open={s.open === "schedule"} options={SCHEDULES} />
          </div>
          <div className={tw("mt-3")}>
            <Locked p={p} pct={100} filled={Boolean(ready)} extra={[
              ["Vesting Start", "26 Dec 2026, 14:10 UTC"], ["Vesting End", "21 Dec 2027, 14:10 UTC"], ["Cliff Date", "27 Mar 2027, 04:10 UTC"], ["Unlock Amount at Cliff", `${num(p.sol * PER_SOL * 0.25)} SOL-USDC`],
            ].map(([label, v]) => <Detail key={label} label={label}>{ready ? v : "-"}</Detail>)} />
          </div>
          <Button id="vested-lock" variant={ready ? "primary" : "disabled"} className="mt-3 w-full">Lock Liquidity</Button>
        </div>
      )}
    </>
  );
};

const Confirm = ({ percent, worth }) => (
  <div className={`${tw("absolute inset-0 z-40 flex items-center justify-center bg-black/80")} replica-in`}>
    <div data-r="confirm" className={tw("flex w-[520px] flex-col overflow-hidden rounded-xl border border-v2-border-secondary bg-v2-base--1 shadow-lg")}>
      <div className={tw("flex justify-end border-b border-v2-border-secondary bg-v2-base-0 px-5 py-3 text-v2-text-tertiary")}><Icon n="x" w={20} /></div>
      <div className={tw("flex flex-col gap-6 bg-v2-base-0 p-5")}>
        <div className={tw("flex flex-col items-center px-4")}>
          <WarningFill size={56} className="mb-3" />
          <div className={tw("text-center text-lg font-semibold leading-7 text-v2-text-primary")}>Do you want to permanently lock this liquidity?</div>
          <div className={tw("mt-2 text-center text-sm leading-5 text-v2-text-secondary")}>The following liquidity would be permanently locked and you would no longer be able to access or withdraw the underlying assets.</div>
        </div>
        <div className={tw("flex flex-col gap-3 rounded-xl border border-v2-border-secondary bg-v2-base--1 px-5 py-4")}>
          <div className={tw("text-sm font-semibold leading-5 text-v2-text-primary")}>SOL-USDC LP NFT</div>
          <Divider />
          <div className={tw("flex items-center justify-between gap-4 py-2")}>
            <span className={tw("text-sm leading-5 text-v2-text-secondary")}>Amount to lock</span>
            <div className={tw("flex flex-col items-end gap-0.5")}><span className={tw("text-sm font-semibold leading-5 text-v2-text-primary")}>{percent}%</span><span className={tw("text-xs leading-4 text-v2-text-tertiary")}>~{usd(worth)}</span></div>
          </div>
          <Divider />
          <div data-r="phrase" className={tw("flex flex-col gap-2")}>
            <div className={tw("flex flex-col gap-1")}><span className={tw("text-sm leading-5 text-v2-text-secondary")}>To confirm, type this</span><span className={tw("text-sm font-medium leading-5 text-v2-text-primary")}>permanently lock my liquidity never to get it back</span></div>
            <div className={tw("flex h-[46px] items-center rounded-lg border border-v2-border-secondary bg-v2-base-1 px-3 text-sm text-v2-text-placeholder")}>Type confirmation text here</div>
          </div>
        </div>
        <div className={tw("text-sm leading-5 text-v2-text-secondary")}>By clicking Confirm, I agree to permanently lock this liquidity and <span className={tw("text-v2-danger-primary")}>lose access to the assets forever.</span></div>
        <div className={tw("flex items-center gap-4")}>
          <div className={tw("flex h-10 flex-1 items-center justify-center rounded-lg bg-v2-gray-400 text-sm font-semibold text-v2-text-primary")}>Cancel</div>
          <div className={tw("flex h-10 flex-1 items-center justify-center rounded-lg bg-v2-accent-400-base text-sm font-semibold text-v2-primary-950 opacity-50")}>Confirm</div>
        </div>
      </div>
    </div>
  </div>
);

const NEW = { id: "7Hq2...Lm4T", sol: 2, age: "Just Now" };
const OLD = { id: "3Vn8...qW2c", sol: 10, age: "12 days ago" };
const SMALL = { id: "9Kd5...xR8b", sol: 1, age: "3 days ago" };
const RECIPIENT = "5stBaBHftUC5dJyDgaDugvW9ZphLdGxCsU7mGUo3gGjB";
// Zooms in on the tabs, opens More, picks an item and zooms out to its form.
const openMore = (item) => [
  { cam: "tabs-and-menu", wait: 200 },
  { to: "more", click: true, set: { menu: true }, wait: 1000 },
  { to: `more-${item}`, set: { menu: item }, wait: 500 },
  { click: true, set: { menu: false, tab: item }, wait: 700 },
  { cam: "manage", wait: 400 },
];
const done = (title) => [title, "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"];

export const dammPositionScene = {
  label: "Creating a DAMM v2 position and claiming its fees",
  initial: { sol: "", focus: "", busy: "", open: false, fees: 0, toast: null },
  steps: [
    {
      title: "Enter Amount",
      caption: "Type an amount of one token. The pool's ratio fills in the other.",
      actions: [{ cam: "all", wait: 1000 }, { cam: "amounts", wait: 600 }, { to: "sol", click: true, set: { focus: "sol" }, wait: 300 }, { type: ["sol", "2.00"], wait: 1600 }, { set: { focus: "" } }],
    },
    {
      title: "Check",
      caption: "See how much liquidity you will receive and the minimum you accept within your slippage limit.",
      actions: [{ cam: "form", wait: 900 }, { to: "summary", wait: 3200 }],
    },
    {
      title: "Create Position",
      caption: "Select Create Position and sign. Your position shows up in the table with its management panel.",
      actions: [{ cam: "form", wait: 500 }, { to: "submit", click: true, set: { busy: "Creating Position..." }, wait: 1400 }, { set: { busy: "", open: true, sol: "", toast: ["Position created and liquidity deposited!", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] } }, { cam: "bottom", wait: 1500 }, { cam: "all", wait: 1200 }],
    },
    {
      title: "Claim Fees",
      caption: "Trading fees build up as people swap. Claim them whenever you like.",
      actions: [{ set: { toast: null, fees: 0.42 }, wait: 300 }, { cam: "bottom", wait: 1500 }, { to: "claim", click: true, wait: 700 }, { set: { fees: 0, toast: ["Rewards Claimed", "Your transaction has been confirmed", "5Kd8mQzR...vT3nWx7b"] }, wait: 800 }, { cam: "all", wait: 1800 }],
    },
  ],
  render: (s) => (
    <DammPage
      toast={s.toast}
      balance={s.open ? "22.14" : undefined}
      bottom={s.open ? <Positions rows={[NEW]} selected={0} fees={s.fees} /> : <NoPositions />}
      right={s.open ? <><Summary rows={[NEW]} selected={0} fees={s.fees} /><Manage tab="Deposit"><DepositForm existing /></Manage></> : <CreatePanel s={s} />}
    />
  ),
};

export const dammManageScene = {
  label: "Depositing into, withdrawing from, merging, sending and locking DAMM v2 positions",
  initial: {
    rows: [NEW, OLD, SMALL], selected: 0, wallet: AFTER_CREATE, tab: "Deposit", menu: false, scroll: 0, busy: "", confirm: "", toast: null,
    sol: "", focus: "", withdraw: "100", other: "", recipient: "",
    lockType: "Permanent", duration: "", durationUnit: "Minute", cliff: "", cliffUnit: "Minute", schedule: "Per Second", open: "", percent: "100",
  },
  steps: [
    {
      title: "Open Position",
      caption: "Click a position in the table. Its liquidity and management panel open on the right.",
      actions: [{ cam: "all", wait: 1200 }, { cam: "bottom", wait: 500 }, { to: "position-1", click: true, set: { selected: 1 }, wait: 900 }, { cam: "liquidity", wait: 2000 }],
    },
    {
      title: "Deposit Liquidity",
      caption: "Type an amount of one token, and the pool's ratio fills in the other. Tick Create New Position to keep the deposit separate.",
      actions: [
        { cam: "manage", wait: 500 }, { to: "sol", click: true, set: { focus: "sol" }, wait: 200 }, { type: ["sol", "2.00"], wait: 1200 },
        { to: "submit", click: true, set: { focus: "", busy: "Depositing..." }, wait: 1000 },
        { set: { busy: "", sol: "", rows: [NEW, { ...OLD, sol: 12 }, SMALL], wallet: ["20.14", "1,000.28"], toast: done("Liquidity deposited!") } }, { cam: "all", wait: 1800 },
      ],
    },
    {
      title: "Withdraw Liquidity",
      caption: "Pick a percentage of your unlocked liquidity and check the minimum you will receive. At 100%, with nothing locked, the position closes.",
      actions: [
        { set: { toast: null }, wait: 100 }, { cam: "manage" }, { to: "manage-Withdraw", click: true, set: { tab: "Withdraw" }, wait: 1200 },
        { to: "withdraw-50", click: true, set: { withdraw: "50" }, wait: 1500 },
        { to: "withdraw-submit", click: true, set: { busy: "Withdrawing..." }, wait: 1000 },
        { set: { busy: "", withdraw: "100", rows: [NEW, { ...OLD, sol: 6 }, SMALL], wallet: ["26.14", "1,359.86"], toast: done("Liquidity withdrawn!") } }, { cam: "all", wait: 1800 },
      ],
    },
    {
      title: "Merge Liquidity",
      caption: "Open More, choose Merge and pick another position in this pool. That position closes, and its liquidity moves into this one.",
      actions: [
        { set: { toast: null, tab: "Deposit" }, wait: 100 }, ...openMore("Merge"),
        { to: "merge-0", click: true, set: { other: NEW.id }, wait: 1000 },
        { to: "merge", click: true, set: { busy: "Merging..." }, wait: 1000 },
        { set: { busy: "", other: "", rows: [{ ...OLD, sol: 8 }, SMALL], selected: 0, toast: done("Positions merged!") } }, { cam: "all", wait: 1800 },
      ],
    },
    {
      title: "Send Position",
      caption: "Open More, choose Send and paste the recipient's wallet address. They get the liquidity and its fees, and you cannot undo it.",
      actions: [
        { set: { toast: null, tab: "Deposit" }, wait: 100 }, { cam: "liquidity" }, { to: "pill-1", click: true, set: { selected: 1 }, wait: 300 }, ...openMore("Send"),
        { to: "paste", click: true, set: { recipient: RECIPIENT }, wait: 900 },
        { to: "send", click: true, set: { confirm: "send" }, wait: 200 }, { cam: "send-confirm", wait: 1800 },
        { to: "send-yes", click: true, set: { busy: "Sending..." }, wait: 1000 },
        { set: { busy: "", confirm: "", recipient: "", rows: [{ ...OLD, sol: 8 }], selected: 0, toast: done("Position sent!") } }, { cam: "all", wait: 1800 },
      ],
    },
    {
      title: "Vested Lock Liquidity",
      caption: "Open More, choose Lock, then Non-Permanent. Set the duration, an optional cliff and how often the rest unlocks.",
      actions: [
        { set: { toast: null, tab: "Deposit" }, wait: 100 }, ...openMore("Lock"),
        { to: "lock-type-Non-Permanent", click: true, set: { lockType: "Non-Permanent" } }, { set: { scroll: 150 } },
        { type: ["duration", "12"] }, { to: "duration-unit", click: true, set: { open: "duration" } }, { to: "duration-Month", click: true, set: { open: "", durationUnit: "Month" } },
        { type: ["cliff", "3"] }, { set: { cliffUnit: "Month", scroll: 250 }, wait: 200 },
        { to: "schedule-unit", click: true, set: { open: "schedule" } }, { to: "schedule-Monthly", click: true, set: { open: "", schedule: "Monthly" } },
        { set: { scroll: 430 }, wait: 1500 },
      ],
    },
    {
      title: "Permanently Lock Liquidity",
      caption: "To lock forever, open More, choose Lock, then Permanent and a percentage. You must type the phrase, and nobody can undo it.",
      actions: [
        { set: { tab: "Deposit", lockType: "Permanent", scroll: 0 }, wait: 100 }, ...openMore("Lock"),
        { to: "lock-type-Permanent", click: true, wait: 400 }, { set: { scroll: 130 }, wait: 300 },
        { to: "permanent-50", click: true, set: { percent: "50" }, wait: 600 }, { to: "lock", click: true, set: { confirm: "lock" }, wait: 200 }, { cam: "confirm", wait: 3300 },
      ],
    },
  ],
  render: (s) => {
    const p = s.rows[s.selected];
    const forms = { Withdraw: WithdrawForm, Merge: MergeForm, Send: SendForm, Lock: LockForm };
    const Form = forms[s.tab];
    return (
      <DammPage
        toast={s.toast}
        balance={s.wallet[0]}
        bottom={<Positions rows={s.rows} selected={s.selected} />}
        right={<><Summary rows={s.rows} selected={s.selected} /><Manage tab={s.tab} menu={s.menu} scroll={s.scroll}>{Form ? <Form s={s} p={p} /> : <DepositForm existing sol={s.sol} focus={s.focus} busy={s.busy} wallet={s.wallet} />}</Manage></>}
        dialog={s.confirm === "lock" ? <Confirm percent={s.percent} worth={(valueOf(p) * s.percent) / 100} /> : s.confirm === "send" && <SendConfirm s={s} p={p} />}
      />
    );
  },
};

export const DammPosition = () => <Replica scene={dammPositionScene} />;
export const DammManage = () => <Replica scene={dammManageScene} />;
