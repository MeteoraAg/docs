// The Limit Order and Swap tabs of the DLMM pool page.
import { ChartSection, PriceBand, PRICE, priceAt } from "/snippets/replica/chart.jsx";
import { NoPositions, PoolPage, PositionForm } from "/snippets/replica/dlmm.jsx";
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { Button, Segmented, Token, num, tw, usd } from "/snippets/replica/ui.jsx";

// SOL-USDC quoted in USD, which sits a little under the pool price.
const SOL_USD = 59.9;
const MARK = { sm: "px-3 py-1.5 font-normal rounded-md gap-1.5 text-xsm" };
const exact = (n, digits = 9) => n.toLocaleString("en-US", { maximumFractionDigits: digits });
const versusPool = (price) => ((price - PRICE) / PRICE) * 100;
const signed = (n) => `${n > 0 ? "+" : ""}${num(n)}%`;

const Path = ({ d, size = 14, box = 24, className }) => (
  <svg width={size} height={size} viewBox={`0 0 ${box} ${box}`} fill="currentColor" className={className}>{d.map((p) => <path key={p.slice(0, 24)} d={p} />)}</svg>
);
const SHINE = ["M10.6222 1.09403C10.5232 0.836573 10.2758 0.666687 10 0.666687C9.72415 0.666687 9.47679 0.836573 9.37777 1.09403L8.59202 3.13698C8.39175 3.65768 8.32882 3.80772 8.24274 3.92878C8.15637 4.05026 8.05024 4.15639 7.92877 4.24276C7.8077 4.32884 7.65766 4.39177 7.13696 4.59204L5.09402 5.37779C4.83655 5.47681 4.66667 5.72417 4.66667 6.00002C4.66667 6.27587 4.83655 6.52323 5.09402 6.62225L7.13696 7.408C7.65766 7.60827 7.8077 7.6712 7.92877 7.75728C8.05024 7.84365 8.15637 7.94978 8.24274 8.07126C8.32882 8.19232 8.39176 8.34236 8.59202 8.86306L9.37777 10.906C9.4768 11.1635 9.72415 11.3334 10 11.3334C10.2759 11.3334 10.5232 11.1635 10.6222 10.906L11.408 8.86306C11.6082 8.34236 11.6712 8.19232 11.7573 8.07126C11.8436 7.94978 11.9498 7.84365 12.0712 7.75728C12.1923 7.6712 12.3423 7.60827 12.863 7.408L14.906 6.62225C15.1634 6.52323 15.3333 6.27587 15.3333 6.00002C15.3333 5.72417 15.1634 5.47681 14.906 5.37779L12.863 4.59204C12.3423 4.39177 12.1923 4.32884 12.0712 4.24276C11.9498 4.15639 11.8436 4.05026 11.7573 3.92879C11.6712 3.80772 11.6082 3.65768 11.408 3.13698L10.6222 1.09403Z", "M4.92962 8.36854C4.81669 8.14269 4.58585 8.00002 4.33333 8.00002C4.08082 8.00002 3.84998 8.14269 3.73705 8.36855L3.21408 9.41449C3.02575 9.79113 2.96837 9.89952 2.89864 9.98998C2.8287 10.0807 2.74736 10.1621 2.65663 10.232C2.56617 10.3017 2.45778 10.3591 2.08114 10.5474L1.03519 11.0704C0.809336 11.1833 0.666668 11.4142 0.666668 11.6667C0.666668 11.9192 0.809336 12.15 1.03519 12.263L2.08114 12.7859C2.45778 12.9743 2.56617 13.0317 2.65663 13.1014C2.74736 13.1713 2.8287 13.2527 2.89864 13.3434C2.96837 13.4339 3.02575 13.5422 3.21408 13.9189L3.73705 14.9648C3.84998 15.1907 4.08082 15.3334 4.33333 15.3334C4.58585 15.3334 4.81669 15.1907 4.92962 14.9648L5.45259 13.9189C5.64091 13.5422 5.6983 13.4339 5.76803 13.3434C5.83797 13.2527 5.91931 13.1713 6.01004 13.1014C6.1005 13.0317 6.20889 12.9743 6.58553 12.7859L7.63148 12.263C7.85733 12.15 8 11.9192 8 11.6667C8 11.4142 7.85733 11.1833 7.63148 11.0704L6.58553 10.5474C6.20889 10.3591 6.1005 10.3017 6.01004 10.232C5.91931 10.1621 5.83797 10.0807 5.76803 9.98998C5.6983 9.89952 5.64091 9.79114 5.45259 9.41449L4.92962 8.36854Z"];
const SETTING = ["M12 3C12.434 3 12.8503 3.17261 13.1572 3.47949C13.464 3.78635 13.6367 4.20281 13.6367 4.63672V4.70996C13.6378 4.97321 13.715 5.2307 13.8604 5.4502C14.0056 5.66958 14.2123 5.84158 14.4541 5.94531C14.7008 6.05418 14.9749 6.08711 15.2402 6.03906C15.5055 5.99096 15.7506 5.86424 15.9434 5.67578L15.9932 5.62598C16.1449 5.47414 16.3251 5.35375 16.5234 5.27148C16.7221 5.18914 16.9354 5.14649 17.1504 5.14648C17.3654 5.14648 17.5787 5.18914 17.7773 5.27148C17.9759 5.35383 18.1567 5.47392 18.3086 5.62598C18.4607 5.77787 18.5807 5.9587 18.6631 6.15723C18.7454 6.35588 18.7881 6.56914 18.7881 6.78418C18.7881 6.99919 18.7454 7.21251 18.6631 7.41113C18.5808 7.60943 18.4604 7.78963 18.3086 7.94141L18.2588 7.99121C18.0703 8.18399 17.9436 8.42906 17.8955 8.69434C17.8475 8.95965 17.8804 9.23379 17.9893 9.48047V9.5459C18.093 9.7877 18.265 9.99436 18.4844 10.1396C18.7039 10.285 18.9614 10.3622 19.2246 10.3633H19.3633C19.7972 10.3633 20.2136 10.536 20.5205 10.8428C20.8274 11.1497 21 11.566 21 12C21 12.434 20.8274 12.8503 20.5205 13.1572C20.2136 13.464 19.7972 13.6367 19.3633 13.6367H19.29C19.0268 13.6378 18.7693 13.715 18.5498 13.8604C18.3304 14.0056 18.1584 14.2123 18.0547 14.4541C17.9458 14.7008 17.9129 14.9749 17.9609 15.2402C18.009 15.5055 18.1358 15.7506 18.3242 15.9434L18.374 15.9932C18.5259 16.1449 18.6462 16.3251 18.7285 16.5234C18.8109 16.7221 18.8535 16.9354 18.8535 17.1504C18.8535 17.3654 18.8109 17.5787 18.7285 17.7773C18.6462 17.9759 18.5261 18.1567 18.374 18.3086C18.2221 18.4607 18.0413 18.5807 17.8428 18.6631C17.6441 18.7454 17.4309 18.7881 17.2158 18.7881C17.0008 18.7881 16.7875 18.7454 16.5889 18.6631C16.3906 18.5808 16.2104 18.4604 16.0586 18.3086L16.0088 18.2588C15.816 18.0703 15.5709 17.9436 15.3057 17.8955C15.0403 17.8475 14.7662 17.8804 14.5195 17.9893C14.2777 18.093 14.0711 18.265 13.9258 18.4844C13.7805 18.7039 13.7032 18.9614 13.7021 19.2246V19.3633C13.7021 19.7972 13.5294 20.2136 13.2227 20.5205C12.9158 20.8274 12.4994 21 12.0654 21C11.6314 21 11.2151 20.8274 10.9082 20.5205C10.6014 20.2136 10.4287 19.7972 10.4287 19.3633V19.29C10.4224 19.0192 10.3353 18.7565 10.1777 18.5361C10.0202 18.3159 9.79995 18.1482 9.5459 18.0547C9.29921 17.9458 9.02509 17.9129 8.75977 17.9609C8.49449 18.009 8.24942 18.1358 8.05664 18.3242L8.00684 18.374C7.85506 18.5259 7.67486 18.6462 7.47656 18.7285C7.27793 18.8109 7.06463 18.8535 6.84961 18.8535C6.63457 18.8535 6.42131 18.8109 6.22266 18.7285C6.02414 18.6462 5.8433 18.5261 5.69141 18.374C5.53935 18.2221 5.41926 18.0413 5.33691 17.8428C5.25457 17.6441 5.21191 17.4309 5.21191 17.2158C5.21193 17.0008 5.25458 16.7875 5.33691 16.5889C5.41918 16.3906 5.53957 16.2104 5.69141 16.0586L5.74121 16.0088C5.92967 15.816 6.05639 15.5709 6.10449 15.3057C6.15253 15.0403 6.11961 14.7662 6.01074 14.5195C5.90701 14.2777 5.735 14.0711 5.51562 13.9258C5.29614 13.7805 5.03863 13.7032 4.77539 13.7021H4.63672C4.20281 13.7021 3.78635 13.5294 3.47949 13.2227C3.17261 12.9158 3 12.4994 3 12.0654C3.00001 11.6314 3.17262 11.2151 3.47949 10.9082C3.78635 10.6014 4.20282 10.4287 4.63672 10.4287H4.70996C4.98075 10.4224 5.24355 10.3353 5.46387 10.1777C5.68407 10.0202 5.85178 9.79995 5.94531 9.5459C6.05418 9.29921 6.08711 9.02509 6.03906 8.75977C5.99096 8.49449 5.86424 8.24942 5.67578 8.05664L5.62598 8.00684C5.47414 7.85506 5.35375 7.67486 5.27148 7.47656C5.18914 7.27793 5.14649 7.06463 5.14648 6.84961C5.14648 6.63457 5.18914 6.42131 5.27148 6.22266C5.35383 6.02414 5.47392 5.8433 5.62598 5.69141C5.77787 5.53935 5.9587 5.41926 6.15723 5.33691C6.35588 5.25457 6.56914 5.21191 6.78418 5.21191C6.99919 5.21193 7.21251 5.25458 7.41113 5.33691C7.60943 5.41918 7.78963 5.53957 7.94141 5.69141L7.99121 5.74121C8.18399 5.92967 8.42906 6.05639 8.69434 6.10449C8.95965 6.15253 9.23379 6.11961 9.48047 6.01074H9.5459C9.7877 5.90701 9.99436 5.735 10.1396 5.51562C10.285 5.29614 10.3622 5.03863 10.3633 4.77539V4.63672C10.3633 4.20281 10.536 3.78635 10.8428 3.47949C11.1497 3.17261 11.566 3 12 3ZM12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9Z"];
const NO_LIQUIDITY = ["M5.5712 11.251C5.38032 11.6962 5.23416 12.1618 5.13858 12.6416C4.86816 13.9994 5.00653 15.4073 5.53605 16.6865C6.06568 17.9657 6.96309 19.0597 8.11418 19.8291C9.26533 20.5984 10.6193 21.0087 12.0038 21.0088C13.2038 21.0088 14.38 20.6991 15.4218 20.1162L16.9726 21.5117C15.4993 22.4874 13.7715 23.0088 12.0038 23.0088C10.2237 23.0087 8.48293 22.4813 7.00285 21.4922C5.52286 20.5031 4.36938 19.0968 3.68839 17.4521C3.00741 15.8073 2.82992 13.9969 3.17764 12.251C3.34478 11.4119 3.63084 10.6063 4.02139 9.85547L5.5712 11.251ZM1.25674 3.33105C1.62621 2.92064 2.25837 2.88741 2.66885 3.25684L22.6689 21.2568C23.0792 21.6263 23.1125 22.2585 22.7431 22.6689C22.3737 23.0794 21.7415 23.1125 21.331 22.7432L18.5214 20.2148L17.0331 18.876V18.875L6.63468 9.5166V9.51758L5.14737 8.17871V8.17773L1.33096 4.74316C0.9205 4.3737 0.887297 3.74155 1.25674 3.33105ZM11.998 1.69043C12.2632 1.69034 12.5184 1.79586 12.706 1.9834L18.3661 7.64355C19.6251 8.90184 20.4823 10.5053 20.83 12.251C21.1253 13.7337 21.0407 15.2625 20.5917 16.6973L18.9042 15.1787C19.0461 14.342 19.0365 13.4824 18.8691 12.6416C18.6155 11.3685 18.0131 10.1926 17.1318 9.24414L16.9521 9.05762L11.9989 4.10449L9.44328 6.66406L7.955 5.3252L11.2909 1.98438C11.4783 1.79676 11.7329 1.69073 11.998 1.69043Z"];
const COIN = ["M11.5 5.59812V5.25C11.5 3.6825 9.13562 2.5 6 2.5C2.86438 2.5 0.5 3.6825 0.5 5.25V7.75C0.5 9.05562 2.14062 10.0931 4.5 10.4038V10.75C4.5 12.3175 6.86438 13.5 10 13.5C13.1356 13.5 15.5 12.3175 15.5 10.75V8.25C15.5 6.95625 13.9113 5.9175 11.5 5.59812ZM3.5 9.17937C2.27562 8.8375 1.5 8.27437 1.5 7.75V6.87063C2.01 7.23187 2.69313 7.52313 3.5 7.71875V9.17937ZM8.5 7.71875C9.30688 7.52313 9.99 7.23187 10.5 6.87063V7.75C10.5 8.27437 9.72437 8.8375 8.5 9.17937V7.71875ZM7.5 12.1794C6.27563 11.8375 5.5 11.2744 5.5 10.75V10.4894C5.66437 10.4956 5.83063 10.5 6 10.5C6.2425 10.5 6.47937 10.4919 6.71187 10.4781C6.97016 10.5706 7.23325 10.649 7.5 10.7131V12.1794ZM7.5 9.39062C7.00338 9.46399 6.50201 9.50055 6 9.5C5.49799 9.50055 4.99662 9.46399 4.5 9.39062V7.90375C4.99736 7.96856 5.49843 8.00071 6 8C6.50157 8.00071 7.00264 7.96856 7.5 7.90375V9.39062ZM11.5 12.3906C10.5053 12.5365 9.49468 12.5365 8.5 12.3906V10.9C8.9972 10.9668 9.49833 11.0002 10 11C10.5016 11.0007 11.0026 10.9686 11.5 10.9038V12.3906ZM14.5 10.75C14.5 11.2744 13.7244 11.8375 12.5 12.1794V10.7188C13.3069 10.5231 13.99 10.2319 14.5 9.87062V10.75Z"];
const CURRENCY = ["M10.814 8.93672C10.814 9.65585 10.5327 10.3455 10.032 10.854C9.53133 11.3625 8.85226 11.6482 8.14419 11.6482H7.76279V12.4229C7.76279 12.6284 7.68243 12.8254 7.53938 12.9707C7.39633 13.116 7.20231 13.1976 7 13.1976C6.79769 13.1976 6.60368 13.116 6.46062 12.9707C6.31757 12.8254 6.23721 12.6284 6.23721 12.4229V11.6482H4.71162C4.50932 11.6482 4.3153 11.5666 4.17225 11.4213C4.02919 11.276 3.94883 11.079 3.94883 10.8735C3.94883 10.668 4.02919 10.471 4.17225 10.3257C4.3153 10.1804 4.50932 10.0988 4.71162 10.0988H8.14419C8.44765 10.0988 8.73868 9.97635 8.95325 9.75842C9.16783 9.54049 9.28838 9.24492 9.28838 8.93672C9.28838 8.62852 9.16783 8.33294 8.95325 8.11501C8.73868 7.89708 8.44765 7.77465 8.14419 7.77465H5.85581C5.14774 7.77465 4.46867 7.48898 3.96799 6.98047C3.46731 6.47197 3.18604 5.78229 3.18604 5.06316C3.18604 4.34403 3.46731 3.65435 3.96799 3.14585C4.46867 2.63734 5.14774 2.35167 5.85581 2.35167H6.23721V1.57696C6.23721 1.37149 6.31757 1.17444 6.46062 1.02915C6.60368 0.883867 6.79769 0.802246 7 0.802246C7.20231 0.802246 7.39633 0.883867 7.53938 1.02915C7.68243 1.17444 7.76279 1.37149 7.76279 1.57696V2.35167H9.28838C9.49068 2.35167 9.6847 2.43329 9.82776 2.57858C9.97081 2.72386 10.0512 2.92091 10.0512 3.12638C10.0512 3.33185 9.97081 3.5289 9.82776 3.67418C9.6847 3.81947 9.49068 3.90109 9.28838 3.90109H5.85581C5.55235 3.90109 5.26132 4.02352 5.04675 4.24145C4.83217 4.45938 4.71162 4.75496 4.71162 5.06316C4.71162 5.37136 4.83217 5.66693 5.04675 5.88486C5.26132 6.1028 5.55235 6.22523 5.85581 6.22523H8.14419C8.85226 6.22523 9.53133 6.5109 10.032 7.0194C10.5327 7.52791 10.814 8.21759 10.814 8.93672Z"];

const Slash = () => (
  <svg width="16" height="16" viewBox="0 0 15 15" fill="none"><path d="M2.62008 2.62033L12.0467 12.047M14.0001 7.33366C14.0001 11.0156 11.0153 14.0003 7.33341 14.0003C3.65152 14.0003 0.666748 11.0156 0.666748 7.33366C0.666748 3.65176 3.65152 0.666992 7.33341 0.666992C11.0153 0.666992 14.0001 3.65176 14.0001 7.33366Z" stroke="#F9F9FB" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const Spinner = ({ size = 14, color = "#f76727", base = "rgba(248, 130, 78, 0.25)" }) => (
  <svg className={tw("animate-spin shrink-0")} width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke={base} strokeWidth="4" />
    <path fill={color} d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
);

// The app's token amount box, with the wallet balance under it.
const Field = ({ id, title, t, value, worth, balance, focused, readOnly, dim, extra }) => (
  <div data-r={id} className={tw(`flex flex-col overflow-hidden rounded-lg border bg-v2-base-1 ${focused ? "border-v2-primary-500" : "border-v2-border-secondary"} ${dim ? "opacity-60" : ""}`)}>
    <div className={tw(`flex flex-col ${focused ? "bg-v2-base-3" : ""}`)}>
      {title && <div className={tw("px-3 pt-2 text-xsm font-medium text-v2-text-secondary")}>{title}</div>}
      <div className={tw(`flex items-center gap-2 px-3 ${title ? "pb-1.5 pt-1" : "py-1.5"}`)}>
        <Token t={t} />
        <span className={tw("min-w-0 truncate text-[15px] font-semibold leading-5 text-v2-text-primary")}>{t}</span>
        <div className={tw("flex min-w-0 flex-1 flex-col items-end gap-0.5")}>
          <div className={tw(`flex flex-col items-end gap-0.5 ${title && readOnly ? "px-1 py-0.5" : ""}`)}>
          <span className={tw(`text-right text-[15px] font-semibold leading-5 h-5 ${value || (title && readOnly) ? "text-v2-text-primary" : "text-v2-text-tertiary"}`)}>{value || (readOnly && title ? "0" : "0.00")}</span>
          <span className={tw("flex items-baseline gap-x-1 text-[11px] font-medium leading-none text-v2-text-tertiary")}>{usd(worth)}{extra}</span>
          </div>
        </div>
      </div>
    </div>
    <div className={tw("h-px bg-v2-border-secondary")} />
    <div className={tw("px-3 py-1")}>
      <div className={tw("flex w-full items-center justify-between gap-3")}>
        <div className={tw("flex min-w-0 items-center gap-1.5 text-xs font-medium text-v2-text-secondary")}><Icon n="wallet" w={12} />{balance}</div>
        {!readOnly && (
          <div className={tw("flex shrink-0 items-center gap-1")}>
            {["25%", "50%"].map((p) => <span key={p} className={tw("inline-flex h-5 shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-medium leading-4 tabular-nums text-v2-text-secondary")}>{p}</span>)}
            <span className={tw("ml-1 flex size-5 shrink-0 items-center justify-center text-v2-text-secondary")}><Icon n="pencil" w={12} /></span>
          </div>
        )}
      </div>
    </div>
  </div>
);

const Flip = ({ gap, turn }) => (
  <div className={tw(`relative ${gap} z-10 flex items-center justify-center`)}>
    <div className={tw("w-7 h-7 bg-v2-base-1 border border-v2-border-secondary flex items-center justify-center rounded-full shadow-lg")}>
      <span className={tw(`text-v2-text-primary ${turn}`)}><Icon n="swap" w={14} /></span>
    </div>
  </div>
);

const Rule = () => <div className={tw("h-px bg-v2-border-secondary my-3")} />;

const Submit = ({ ready, busy, label, busyLabel, className = "" }) => (
  <Button id="submit" variant={ready && !busy ? "primary" : "disabled"} className={`!px-[0.625rem] ${className}`}>
    {busy && <Spinner />}
    {busy ? busyLabel : label}
  </Button>
);

// The bins around the chosen price, with the whole order in one of them.
const BinPreview = ({ bin, filled }) => (
  <div className={tw("flex w-full flex-col gap-1")}>
    <div className={tw("pb-0.5")}><span className={tw("text-v2-text-primary text-v2-sm font-medium")}>Bin Preview</span></div>
    <div className={tw("flex flex-col gap-3")}>
      <div className={tw("ml-[1px] flex min-w-0 items-center gap-1.5 text-xs text-v2-text-tertiary")}><div className={tw("h-2 w-2 shrink-0 rounded-full bg-[#06AED4]")} />USDC Distribution</div>
      <div className={tw("relative")} style={{ height: 142 }}>
        {!filled && (
          <div className={tw("absolute z-[1] flex h-full w-full flex-col items-center justify-center space-y-1 text-center")}>
            <span className={tw("text-base font-medium text-v2-text-primary")}>No Allocation Selected</span>
            <span className={tw("text-xsm text-v2-text-secondary")}>Enter an allocation amount</span>
          </div>
        )}
        <svg width="371" height="142" viewBox="0 0 371 142" fontFamily="Inter, sans-serif" className={tw(filled ? "" : "blur-sm")}>
          {filled ? (
            <>
              <rect x="182" y="18" width="7" height="95" rx="3" fill="#06AED4" />
              <rect y="113" width="371" height="4" fill="#565676" />
              <rect x="170" y="107" width="30" height="12" rx="3" fill="#fff" />
              <path d="M182 110v6M185 110v6M188 110v6" stroke="#181825" strokeWidth="1.2" />
              {[-34, -17, 0, 17, 34].map((offset, i) => <text key={offset} x={[20, 96, 185, 276, 351][i]} y="135" textAnchor="middle" fontSize="12" fill="#6c6c89">{num(priceAt(bin + offset))}</text>)}
            </>
          ) : (
            Array.from({ length: 34 }, (_, i) => <rect key={i} x={i * 11} y="22" width="8" height="90" fill="#13132a" />)
          )}
        </svg>
      </div>
    </div>
  </div>
);

const Cost = ({ label, hint, children }) => (
  <div className={tw("flex h-4 min-h-0 items-center justify-between gap-3 text-xs")}>
    <span className={tw(`inline-flex shrink-0 items-center font-medium leading-none text-v2-text-tertiary ${hint ? "underline decoration-dashed underline-offset-[3px]" : ""}`)}>{label}</span>
    <div className={tw("flex items-center justify-end leading-none text-v2-text-primary")}>{children}</div>
  </div>
);

const LimitForm = ({ s }) => {
  const price = priceAt(s.bin);
  const paid = parseFloat(s.amount) || 0;
  const bought = paid / price;
  const percent = versusPool(price);
  return (
    <>
      <div data-r="amounts" className={tw("flex flex-col")}>
        <Field id="allocate" title="Allocate" t="USDC" value={s.amount} worth={paid} balance={s.usdc} focused={s.focus === "amount"} />
        <Flip gap="-my-2.5" turn="rotate-[90deg]" />
        <Field id="to-buy" title="To Buy" t="SOL" value={paid ? `~${exact(bought)}` : ""} worth={bought * SOL_USD} balance={s.sol} readOnly extra={paid > 0 && <span className={tw("border-b border-dashed border-v2-success-primary pb-px text-v2-success-primary")}>(+$0.23)</span>} />
      </div>
      <Rule />
      <div data-r="mode"><Segmented id="mode" options={["Single Price", "Price Range"]} value="Single Price" /></div>
      <Rule />
      <div className={tw("flex flex-col")}>
        <div data-r="price" className={tw("flex flex-col gap-3")}>
          <div className={tw("flex min-w-0 items-center justify-between gap-2")}>
            <span className={tw("inline-block border-b border-dashed border-v2-text-tertiary text-sm font-medium text-v2-text-primary")}>Limit Order Price</span>
            <span className={tw("flex min-w-0 items-center gap-1 text-sm text-v2-text-tertiary")}>USDC/SOL<Icon n="swap" w={14} /></span>
          </div>
          <div className={tw("flex flex-col gap-2")}>
            <div className={tw("flex flex-col rounded-lg border border-v2-border-secondary text-sm font-semibold")}>
              <div className={tw("flex flex-row items-stretch")}>
                <div className={tw("flex-1 rounded-tl-lg bg-v2-base-1")}>
                  <div className={tw("flex h-full items-center px-3 py-1 text-xsm font-medium text-v2-text-primary")}>{num(price)}</div>
                </div>
                <div className={tw("w-px shrink-0 bg-v2-border-secondary")} />
                <div data-r="percent" className={tw(`flex min-w-[60px] flex-[0.6] items-center px-3 py-1 text-xsm font-medium ${s.editing ? "bg-v2-base--1 text-v2-text-primary" : `bg-v2-base-1 ${percent < 0 ? "text-v2-danger-primary" : "text-v2-success-primary"}`}`)}>
                  {s.editing ? `${s.draft}%` : signed(percent)}
                </div>
                <div className={tw("flex flex-col border-l border-v2-border-secondary")}>
                  <span className={tw("flex flex-1 items-center justify-center text-base rounded-tr-lg bg-v2-base-1 px-1.5 text-v2-text-secondary border-b border-v2-border-secondary")}>+</span>
                  <span data-r="step-down" className={tw("flex flex-1 items-center justify-center text-base bg-v2-base-1 px-1.5 text-v2-text-secondary")}>–</span>
                </div>
              </div>
              <div className={tw("flex w-full items-center gap-1.5 border-t border-v2-border-secondary rounded-b-lg px-3 py-1 bg-v2-base-1 text-xxs font-medium text-v2-text-tertiary")}>
                <span>~${num(price - (PRICE - SOL_USD))}</span><span>/SOL</span><span className={tw("rotate-90")}><Icon n="swap" w={14} /></span>
              </div>
            </div>
            <div className={tw("flex items-start gap-1.5 text-xs")}>
              <span className={tw("text-v2-text-secondary whitespace-nowrap")}>Market Price:</span>
              <span className={tw("inline-flex flex-wrap items-center gap-x-1 font-medium text-v2-text-primary")}>
                <span>{num(PRICE)}</span><span>USDC/SOL</span><span className={tw("font-normal text-v2-text-tertiary")}>(~${num(SOL_USD)}/SOL)</span>
              </span>
            </div>
          </div>
        </div>
        <div>
          <Rule />
          <BinPreview bin={s.bin} filled={paid > 0} />
          <Rule />
          <div data-r="summary" className={tw("flex flex-col gap-2")}>
            <span className={tw("text-sm font-medium text-v2-text-primary")}>Summary</span>
            <div className={tw("flex flex-col gap-1.5")}>
              {paid > 0 && !s.editing && (
                <div className={tw("mb-1 break-words rounded-lg bg-v2-base-2 px-3 py-2 text-xs leading-relaxed")}>
                  <p>Buy <span className={tw("font-medium")}>{num(bought)} SOL</span> with <span className={tw("font-medium")}>{num(paid)} USDC</span> at <span className={tw(percent < 0 ? "text-v2-danger-primary" : "text-v2-success-primary")}><span className={tw("font-medium")}>{num(price)} USDC/SOL</span> ({signed(percent)} from pool price)</span>.</p>
                </div>
              )}
              <Cost label="Expiry">Never</Cost>
              <Cost label="Refundable Cost" hint>{paid ? "0.002470 SOL" : "-"}</Cost>
            </div>
          </div>
        </div>
      </div>
      <div data-r="submit-area" className={tw("flex flex-col")}>
        <Submit ready={paid > 0} busy={s.busy} label="Place Limit Order" busyLabel="Placing Limit Order..." className="mt-4 w-full" />
      </div>
    </>
  );
};

// The draft order on the chart. A price outside the visible range draws nothing.
const OrderLine = ({ price }) => {
  const top = 16.5 + (63 - price) * 42.4;
  return top > 300 ? null : (
    <>
      <div className={`${tw("absolute left-0 h-px")} replica-move`} style={{ top, right: 68, backgroundColor: "#f54b00" }} />
      <div data-r="order-line" className={`${tw("absolute flex -translate-y-1/2 items-center rounded-[2px] px-[2px] text-v2-text-primary")} replica-move`} style={{ top, left: 587, backgroundColor: "#f54b00", fontSize: 12, lineHeight: "17px", fontFamily: '-apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif' }}>
        <span className={tw("shrink-0 text-center")} style={{ width: 74 }}>Limit Price</span>
        <span className={tw("ml-[2px] border-l border-[#202031] pl-[8px] pr-[3px] tabular-nums")}>{num(price)}</span>
      </div>
    </>
  );
};

const TH = "bg-v2-base--1 px-2 py-2.5 text-left font-normal text-[12px] text-v2-text-secondary";
const DASHED = "underline decoration-dashed decoration-v2-text-tertiary underline-offset-[3px]";

const CurrencyToggle = () => (
  <div className={tw("relative bg-v2-base--1 rounded-[4px] flex shrink-0 flex-row p-1 self-center gap-0.5 mr-1")}>
    <div className={tw("absolute top-[3px] bottom-[3px] left-0 w-[23px] bg-v2-base-2 rounded-[3px] translate-x-[31px]")} />
    <span className={tw("relative flex w-[24px] min-h-[20px] items-center justify-center")}><img src="/assets/replica/sol.svg" alt="" className={tw("opacity-70")} style={{ width: 14, height: 14 }} /></span>
    <span className={tw("relative flex w-[24px] min-h-[20px] items-center justify-center text-v2-text-primary")}><Path d={CURRENCY} box={14} /></span>
  </div>
);

const Stat = ({ label, children }) => (
  <div className={tw("flex items-center gap-1.5 py-[5px]")}>
    <span className={tw("text-xsm font-medium text-v2-text-secondary whitespace-nowrap")}>{label}:</span>
    <span className={tw("text-xsm font-medium text-v2-text-primary whitespace-nowrap")}>{children}</span>
  </div>
);

const Toolbar = ({ label, value, children }) => (
  <div className={tw("flex min-w-0 w-full items-center gap-2 bg-v2-base-0 py-2 pl-3 pr-2.5")}>
    <CurrencyToggle />
    <Stat label={label}>{value}</Stat>
    <div className={tw("ml-auto pr-1")}>{children}</div>
  </div>
);

// One order that buys 432 USDC worth of SOL in a single bin.
const Orders = ({ s }) => {
  const price = priceAt(s.bin);
  const done = s.filled / 100;
  const size = 432 / price;
  const sol = size * done;
  const usdc = 432 * (1 - done);
  const bonus = 0.0038 * done;
  const value = usdc + sol * SOL_USD;
  const pnl = done ? value + bonus * SOL_USD - 432 : 0;
  const full = s.filled >= 100;
  const gain = pnl ? "text-v2-success-primary" : "text-v2-text-secondary";
  return (
    <>
      <Toolbar label="Total Value" value={usd(value)}>
        <div data-r={full ? "withdraw-all" : "cancel-all"} className={tw(`inline-flex items-center bg-transparent border !py-0.5 ${MARK.sm} ${full ? "border-v2-success-primary text-v2-success-primary" : "border-v2-border-secondary text-v2-text-secondary"}`)}>
          <span className={tw("font-medium")}>{full ? "Withdraw All" : "Cancel All"}</span>
        </div>
      </Toolbar>
      <div className={tw("overflow-hidden w-full")}>
        <table className={tw("w-full border-collapse")}>
          <thead>
            <tr className={tw("border-b border-v2-border-tertiary")}>
              <th className={tw(`${TH} !pl-4`)}>Order</th>
              <th className={tw(TH)}>Limit Price</th>
              <th className={tw(TH)}><span className={tw(DASHED)}>Value and Progress</span></th>
              <th className={tw(TH)}><span className={tw(DASHED)}>Bonus</span></th>
              <th className={tw(TH)}>PnL</th>
              <th className={tw(TH)} style={{ textAlign: "right", paddingRight: 16 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr data-r="order" className={`${tw("border-t border-b border-t-v2-success-primary/35 border-b-v2-success-primary/35 bg-v2-success-primary/4")} replica-in`}>
              <td className={tw("py-3 pl-4 pr-2")}>
                <div className={tw("flex flex-col items-start gap-1.5")}>
                  <div className={tw("flex items-center gap-1 whitespace-nowrap")}>
                    <span className={tw("text-sm font-medium text-v2-text-primary")}><span className={tw("text-v2-success-primary")}>Buy&nbsp;SOL</span>&nbsp;with&nbsp;USDC</span>
                    <span className={tw("ml-0.5 text-v2-text-tertiary")}><Icon n="external" w={14} /></span>
                    <span className={tw("text-v2-text-tertiary")}>•</span>
                    <span className={tw("text-xxs text-v2-text-tertiary underline decoration-dashed underline-offset-2")}>Just Now</span>
                  </div>
                  <div className={tw("flex items-center gap-1 whitespace-nowrap text-xs font-medium text-v2-text-secondary")}>
                    <span className={tw("inline-flex items-center gap-1.5")}><Token t="USDC" size={16} />432 USDC</span>
                    <span className={tw("text-v2-text-tertiary")}><Icon n="arrowDown" w={12} className={tw("-rotate-90")} /></span>
                    <span className={tw("inline-flex items-center gap-1")}><Token t="SOL" size={16} />{num(size, 4)} SOL</span>
                  </div>
                </div>
              </td>
              <td className={tw("px-2 py-2.5")}>
                <div className={tw("flex flex-col items-start gap-0.5")}>
                  <span className={tw("text-xs leading-none text-v2-text-primary")}>{num(price)}</span>
                  <span className={tw("flex items-center gap-1 text-xxs text-v2-text-tertiary")}>USDC/SOL<Icon n="swap" w={12} /></span>
                  {!full && <span className={tw("bg-v2-base--1 border border-v2-border-secondary rounded-full px-1.5 py-0 w-fit text-xxs font-medium tabular-nums text-v2-danger-primary")}>{signed(versusPool(price))}</span>}
                </div>
              </td>
              <td className={tw("px-2 py-2.5")}>
                <div data-r="progress" className={tw("flex flex-col gap-1.5 py-0.5")}>
                  <span className={tw("text-xs font-medium text-v2-text-primary")}>{usd(value)}</span>
                  <div className={tw("flex gap-1.5")}>
                    <span className={tw(`shrink-0 min-w-[3.25rem] font-medium text-xs ${full ? "text-v2-success-primary" : "text-v2-text-tertiary"}`)}>{num(s.filled)}%</span>
                    <svg width="90" height="14" viewBox="0 0 90 14">
                      <rect x="4" y="11.5" width="82" height="1" fill="#434360" />
                      <rect x="41" y="2" width="8" height={9 * (1 - done)} fill="#06AED4" />
                      <rect x="41" y={2 + 9 * (1 - done)} width="8" height={9 * done} fill="#5C3AD4" />
                      <rect x={full ? 4 : s.filled ? 44.25 : 84.5} y="0" width="1.5" height="14" fill={s.filled ? "#24c98d" : "#eab308"} />
                    </svg>
                  </div>
                </div>
              </td>
              <td className={tw("px-2 py-2.5")}>
                <div className={tw("flex flex-col gap-1.5")}>
                  <span className={tw("flex items-center gap-1.5 text-xs font-medium text-v2-text-primary")}><Token t="SOL" size={16} />{bonus ? num(bonus, 4) : "0"}</span>
                  <span className={tw("text-xs font-medium text-v2-text-tertiary")}>{usd(bonus * SOL_USD)}</span>
                </div>
              </td>
              <td className={tw("px-2 py-2.5")}>
                <div className={tw("flex flex-col items-start gap-1.5")}>
                  <span className={tw(`border-b border-dashed text-xs font-medium ${pnl ? "border-v2-success-primary/30 text-v2-success-primary" : "border-title/20 text-v2-text-primary"}`)}>{pnl ? "+" : ""}{usd(pnl)}</span>
                  <span className={tw(`text-xs font-medium tabular-nums ${gain}`)}>{signed((pnl / 432) * 100)}</span>
                </div>
              </td>
              <td className={tw("px-2 py-2.5 pr-4 align-middle")}>
                <div className={tw("flex w-full justify-end")}>
                  <Button id={full ? "withdraw" : "cancel"} size="icon" variant={full ? "success" : "neutral"}>
                    {s.withdrawing ? <Spinner size={16} color="#24c98d" base="rgba(36, 201, 141, 0.25)" /> : full ? <Path d={COIN} size={16} box={16} /> : <Slash />}
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

const NoOrders = ({ claimed }) => (
  <>
    {claimed && <Toolbar label="Total Bonus Earned" value="$0.23" />}
    <div className={tw("flex flex-1 flex-col items-center justify-center px-4 bg-v2-base--1")}>
      <Path d={NO_LIQUIDITY} size={24} className={tw("text-v2-text-tertiary mb-2")} />
      <span className={tw("text-sm font-medium text-v2-text-secondary mb-0.5")}>No Limit Orders</span>
      <p className={tw("text-xs text-v2-text-disabled text-center mb-3")}>Place a limit order from the Limit Order tab to get started</p>
      <Button size="sm" variant="neutral">Learn about DLMM</Button>
    </div>
  </>
);

const idle = { sol: "", focus: "", shape: "Spot", from: -34, to: 34 };
const createTab = (tab) => ({
  tab,
  form: <PositionForm s={idle} />,
  overlay: <PriceBand from={priceAt(-34)} to={priceAt(34)} />,
  bottom: <NoPositions />,
});

export const limitOrderScene = {
  label: "Placing and withdrawing a DLMM limit order",
  initial: { tab: "Create Position", bin: -105, editing: false, draft: "", amount: "", focus: "", scroll: 0, busy: false, order: false, filled: 0, withdrawing: false, claimed: false, sol: "24.16", usdc: "1,240.00", toast: null },
  steps: [
    {
      title: "Open",
      caption: "Open the Limit Order tab. Choose Single Price for one price or Price Range to spread the order.",
      actions: [{ cam: "all", wait: 800 }, { to: "tab-Limit Order", click: true, set: { tab: "Limit Order" }, wait: 700 }, { cam: "form", wait: 600 }, { to: "mode-Single Price", wait: 800 }, { to: "mode-Price Range", wait: 1200 }],
    },
    {
      title: "Price",
      caption: "To buy SOL, set a price below the market. Type how far below, then fine tune it one bin at a time.",
      actions: [{ cam: "price", wait: 900 }, { to: "percent", click: true, set: { editing: true }, wait: 200 }, { type: ["draft", "-5"], wait: 500 }, { set: { editing: false, draft: "", bin: -51 }, wait: 900 }, { to: "step-down", click: true, set: { bin: -52 }, wait: 300 }, { click: true, set: { bin: -53 }, wait: 300 }, { click: true, set: { bin: -54 }, wait: 500 }, { cam: "chart", wait: 1500 }],
    },
    {
      title: "Amount",
      caption: "Enter the USDC you want to spend. To Buy shows the SOL you get when the order fills.",
      actions: [{ cam: "amounts", wait: 700 }, { to: "allocate", click: true, set: { focus: "amount" }, wait: 200 }, { type: ["amount", "432"], wait: 1400 }, { set: { focus: "", scroll: 210 }, wait: 700 }, { cam: "summary", wait: 2000 }],
    },
    {
      title: "Place",
      caption: "Place the order and sign in your wallet. It appears under Limit Orders.",
      actions: [{ cam: "form", set: { scroll: 250 }, wait: 700 }, { to: "submit", click: true, set: { busy: true }, wait: 1400 }, { set: { busy: false, order: true, amount: "", scroll: 0, usdc: "808.00", toast: ["Limit Order Placed", "Your transaction has been confirmed"] } }, { cam: "bottom", wait: 2500 }],
    },
    {
      title: "Fill",
      caption: "The order fills when the market trades down to your price. A filled order keeps its SOL if the price recovers.",
      actions: [{ set: { toast: null } }, { cam: "bottom", wait: 900 }, { set: { filled: 46 }, wait: 1800 }, { set: { filled: 100 }, wait: 2500 }],
    },
    {
      title: "Withdraw",
      caption: "Withdraw sends the SOL and any bonus to your wallet. Before a full fill you can cancel instead.",
      actions: [{ cam: "bottom", wait: 700 }, { to: "withdraw", click: true, set: { withdrawing: true }, wait: 1200 }, { set: { order: false, withdrawing: false, claimed: true, sol: "31.7719", toast: ["Transactions Completed", "Limit order withdrawn"] } }, { cam: "all", wait: 2500 }],
    },
  ],
  render: (s) =>
    s.tab === "Create Position" ? (
      <PoolPage {...createTab("Create Position")} />
    ) : (
      <PoolPage
        toast={s.toast}
        balance={num(+s.sol)}
        tab="Limit Order"
        scroll={s.scroll}
        form={<LimitForm s={s} />}
        overlay={<OrderLine price={priceAt(s.bin)} />}
        bottomTab="Limit Orders"
        action="Create Limit Order"
        bottom={s.order ? <Orders s={s} /> : <NoOrders claimed={s.claimed} />}
      />
    ),
};

export const LimitOrder = () => <Replica scene={limitOrderScene} />;

const Row = ({ label, children }) => (
  <div className={tw("flex flex-row items-center justify-between")}>
    <span className={tw("text-v2-text-tertiary")}>{label}</span>
    {children}
  </div>
);

const SwapForm = ({ s }) => {
  const sold = parseFloat(s.amount) || 0;
  const bought = sold * PRICE * 0.999;
  return (
    <>
      <div className={tw("mb-3")}>
        <div data-r="jupiter" className={tw("bg-[#36bffa]/16 rounded-lg text-[#36bffa] flex flex-row px-3 py-2.5 gap-2 text-xs")}>
          <div className={tw("w-4 shrink-0 mt-0.5")}><Path d={SHINE} size={16} box={16} /></div>
          <div className={tw("flex min-w-0 flex-col")}>
            <p className={tw("min-w-0 text-[#36bffa] text-xs font-medium")}>Current Price on Jupiter: 1 SOL ≈ 59.94 USDC</p>
            <p className={tw("text-[#36bffa]/80 font-normal text-xs mt-0.5")}>This swap uses a single liquidity pool. For potentially better prices across multiple pools, check <span className={tw("underline")}>Jupiter</span>.</p>
          </div>
        </div>
      </div>
      <div data-r="swap-amounts" className={tw("flex flex-col")}>
        <Field id="pay" t="SOL" value={s.amount} worth={sold * SOL_USD} balance={s.sol} focused={s.focus === "pay"} dim={s.busy} />
        <Flip gap="-my-2" turn="rotate-[270deg]" />
        <Field id="receive" t="USDC" value={sold ? num(bought) : ""} worth={bought} balance={s.usdc} readOnly />
      </div>
      {sold > 0 && (
        <div data-r="info" className={`${tw("mt-4 mx-1 flex flex-col gap-2")} replica-in`}>
          <div className={tw("flex items-center gap-3")}>
            <div className={tw("text-xsm text-v2-text-primary font-medium")}>Swap Information</div>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#2a2a3c" strokeWidth="2" /><circle cx="7" cy="7" r="6" stroke="#6c6c89" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="37.7" strokeDashoffset="24" transform="rotate(-90 7 7)" /></svg>
          </div>
          <div className={tw("flex flex-col gap-1 text-xs")}>
            <Row label="Exchange Rate"><span>1 SOL ≈ {num(PRICE * 0.999)} USDC</span></Row>
            <Row label="Price Impact"><span>0.01%</span></Row>
            <Row label="Maximum Slippage"><span className={tw("flex items-center gap-1")}>0.5%<Path d={SETTING} className={tw("text-v2-text-tertiary")} /></span></Row>
            <Row label="Minimum Amount Received"><span>{num(bought * 0.995, 3)} USDC</span></Row>
          </div>
        </div>
      )}
      <div data-r="swap-submit" className={tw("flex flex-col gap-4 mt-4")}>
        <Submit ready={sold > 0} busy={s.busy} label="Swap" busyLabel="Swapping" />
      </div>
    </>
  );
};

export const poolSwapScene = {
  label: "Swapping in a DLMM pool",
  initial: { tab: "Create Position", amount: "", focus: "", busy: false, sol: "24.16", usdc: "1,240.00", toast: null },
  steps: [
    {
      title: "Open",
      caption: "Open the Swap tab to trade with this pool.",
      actions: [{ cam: "all", wait: 900 }, { to: "tab-Swap", click: true, set: { tab: "Swap" }, wait: 1000 }, { cam: "form", wait: 2200 }],
    },
    {
      title: "Amount",
      caption: "Type the SOL you want to sell. The USDC you receive is quoted right away.",
      actions: [{ cam: "swap-amounts", wait: 600 }, { to: "pay", click: true, set: { focus: "pay" }, wait: 200 }, { type: ["amount", "2.00"], wait: 2500 }, { set: { focus: "" } }],
    },
    {
      title: "Check",
      caption: "Check the rate, the price impact and the least you will receive at your slippage setting.",
      actions: [{ cam: "info", wait: 4500 }],
    },
    {
      title: "Swap",
      caption: "Press Swap and sign in your wallet. Your balances update once it confirms.",
      actions: [{ cam: "form", wait: 500 }, { to: "submit", click: true, set: { busy: true }, wait: 1500 }, { set: { busy: false, amount: "", sol: "22.16", usdc: "1,359.74", toast: ["Transactions Completed", "Swapped successfully"] }, wait: 1300 }, { cam: "all", wait: 1800 }],
    },
  ],
  render: (s) =>
    s.tab === "Create Position" ? (
      <PoolPage {...createTab("Create Position")} />
    ) : (
      <PoolPage {...createTab("Swap")} toast={s.toast} balance={s.sol} form={<SwapForm s={s} />} />
    ),
};

export const PoolSwap = () => <Replica scene={poolSwapScene} />;
