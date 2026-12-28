// The Global Settings dialog.
import { NoPositions, PoolPage, PositionForm } from "/snippets/replica/dlmm.jsx";
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { Button, Hint, Segmented, StrategyIcon, Token, num, tw } from "/snippets/replica/ui.jsx";

const TABS = ["RPC", "Transaction", "DLMM", "DAMMV2", "Ape In", "Zap Out", "Quick Create"];
const SOL_PRICE = 59.93;

const Lucide = ({ size, children, className = "" }) => (
  <svg className={tw(`shrink-0 ${className}`)} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const InfoMark = ({ size = 16 }) => <Lucide size={size}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></Lucide>;
const CrossMark = ({ size }) => <Lucide size={size}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></Lucide>;
const StarMark = () => (
  <svg className={tw("size-4 shrink-0 text-v2-accent-500")} viewBox="0 0 13.9994 14.0013" fill="none"><path fill="currentColor" d="M13.7028 4.27357L11.949 5.75357L12.484 7.96544C12.5228 8.12557 12.5133 8.29361 12.4567 8.44834C12.4001 8.60307 12.2989 8.73755 12.1659 8.83482C12.0313 8.93371 11.8705 8.99057 11.7037 8.99824C11.5369 9.00592 11.3715 8.96406 11.2284 8.87794L9.25028 7.68732L7.27215 8.87857C7.12915 8.96492 6.96374 9.00692 6.79686 8.99925C6.62998 8.99157 6.46913 8.93456 6.33465 8.83544C6.20142 8.73837 6.1 8.60393 6.04326 8.44916C5.98651 8.29439 5.97699 8.12625 6.0159 7.96607L6.5509 5.75419L4.79778 4.27357C4.67082 4.16625 4.5787 4.02356 4.53316 3.86368C4.48762 3.7038 4.49073 3.53398 4.54209 3.37587C4.59345 3.21776 4.69074 3.07854 4.82154 2.97594C4.95234 2.87335 5.11074 2.81203 5.27653 2.79982L7.58528 2.61732L8.4734 0.513566C8.53828 0.36122 8.64651 0.23131 8.78464 0.139997C8.92277 0.0486847 9.0847 0 9.25028 0C9.41586 0 9.57779 0.0486847 9.71592 0.139997C9.85405 0.23131 9.96228 0.36122 10.0272 0.513566L10.9153 2.61732L13.224 2.79982C13.3898 2.81203 13.5482 2.87335 13.679 2.97594C13.8098 3.07854 13.9071 3.21776 13.9585 3.37587C14.0098 3.53398 14.0129 3.7038 13.9674 3.86368C13.9219 4.02356 13.8297 4.16625 13.7028 4.27357ZM4.50715 5.99294C4.46072 5.94645 4.40557 5.90957 4.34487 5.88441C4.28417 5.85925 4.21911 5.8463 4.1534 5.8463C4.0877 5.8463 4.02263 5.85925 3.96193 5.88441C3.90123 5.90957 3.84609 5.94645 3.79965 5.99294L0.146528 9.64607C0.0527077 9.73989 0 9.86713 0 9.99982C0 10.1325 0.0527077 10.2597 0.146528 10.3536C0.240348 10.4474 0.367596 10.5001 0.500278 10.5001C0.63296 10.5001 0.760208 10.4474 0.854028 10.3536L4.50715 6.70044C4.55364 6.654 4.59052 6.59886 4.61568 6.53816C4.64085 6.47746 4.6538 6.4124 4.6538 6.34669C4.6538 6.28098 4.64085 6.21592 4.61568 6.15522C4.59052 6.09452 4.55364 6.03938 4.50715 5.99294ZM4.4759 9.81732L1.14653 13.1461C1.10007 13.1925 1.06322 13.2477 1.03808 13.3084C1.01294 13.3691 1 13.4341 1 13.4998C1 13.5655 1.01294 13.6306 1.03808 13.6913C1.06322 13.752 1.10007 13.8071 1.14653 13.8536C1.24035 13.9474 1.3676 14.0001 1.50028 14.0001C1.56598 14.0001 1.63103 13.9872 1.69173 13.962C1.75242 13.9369 1.80757 13.9 1.85403 13.8536L5.18278 10.5242C5.27259 10.4297 5.32192 10.3038 5.32025 10.1734C5.31858 10.043 5.26604 9.91845 5.17384 9.82625C5.08164 9.73405 4.95707 9.68152 4.82669 9.67985C4.69631 9.67818 4.57043 9.72751 4.4759 9.81732ZM9.0384 9.75482L5.64528 13.1473C5.59882 13.1938 5.56197 13.2489 5.53683 13.3096C5.51169 13.3703 5.49875 13.4354 5.49875 13.5011C5.49875 13.5668 5.51169 13.6318 5.53683 13.6925C5.56197 13.7532 5.59882 13.8084 5.64528 13.8548C5.7391 13.9486 5.86635 14.0013 5.99903 14.0013C6.06473 14.0013 6.12978 13.9884 6.19048 13.9633C6.25117 13.9381 6.30632 13.9013 6.35278 13.8548L9.74528 10.4623C9.8391 10.3686 9.89184 10.2414 9.8919 10.1088C9.89196 9.97616 9.83933 9.84895 9.74559 9.75513C9.65185 9.66131 9.52469 9.60857 9.39206 9.60851C9.25944 9.60845 9.13222 9.66108 9.0384 9.75482Z" /></svg>
);

const Radio = ({ on, size = 20, color }) => (
  <svg className={tw("shrink-0")} width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="11.5" fill={on ? color : "none"} fillOpacity={on ? 0.02 : undefined} stroke={on ? color : "#434360"} />
    {on && <circle cx="12" cy="12" r="7" fill={color} />}
  </svg>
);

const Footer = ({ changed, reset, className = "" }) => (
  <div className={tw("shrink-0 py-2 px-3 bg-v2-base-0 border-t border-v2-border-secondary")}>
    <div className={tw("flex gap-2")}>
      {reset && <Button variant="neutral" className="flex-[1]">Reset</Button>}
      <Button id="save" variant={changed ? "primary" : "secondary"} className={`flex-[4] w-full ${className}`}>{changed ? "Save" : "Close"}</Button>
    </div>
  </div>
);

const Heading = ({ children }) => <div className={tw("text-v2-text-primary text-sm font-medium")}>{children}</div>;
const Explainer = ({ title, children }) => (
  <div className={tw("relative grid w-full gap-y-1 gap-x-2.5 p-3 bg-v2-blue-opacity1 rounded-lg items-center text-sm text-v2-blue-primary")} style={{ gridTemplateColumns: "14px 1fr" }}>
    <InfoMark />
    <div className={tw("col-start-2 min-h-4 text-xsm font-medium leading-4 mr-4")}>{title}</div>
    <div className={tw("opacity-80 col-start-2 mr-4 text-xs leading-4")}>{children}</div>
    <span className={tw("absolute top-3.5 right-3.5")}><CrossMark size={14} /></span>
  </div>
);
const Rule = () => <div className={tw("mt-2 h-px w-full shrink-0 bg-v2-border-tertiary")} />;

const Rpc = ({ s }) => (
  <>
    <div data-r="rpc" className={tw("flex flex-col gap-5 px-3 pb-2")}>
      <div data-r="explorer" className={tw("flex justify-between items-center w-full p-3 rounded-lg bg-v2-base--1")}>
        <span className={tw("text-sm min-w-0 flex-1")}><span className={tw("text-v2-text-tertiary font-medium")}>Preferred Explorer: </span><span className={tw("text-v2-text-primary font-medium")}>Solscan</span></span>
        <span className={tw("text-v2-text-tertiary shrink-0 ml-2")}>
          <svg className={tw("w-3 h-3")} viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </div>
      <div className={tw("space-y-5")}>
        {[["Triton RPC Pool 1", 68], ["Helius RPC 1", 103], ["Triton RPC Pool 2", 71], ["Custom"]].map(([name, ping]) => (
          <div key={name} data-r={`rpc-${name}`} className={tw("flex justify-between items-center gap-2")}>
            <div className={tw("flex items-center space-x-3 flex-1 min-w-0")}>
              <Radio on={s.rpc === name} color="#6E45FF" />
              <span className={tw(`text-sm font-medium ${s.rpc === name ? "text-v2-text-primary" : "text-v2-text-secondary"}`)}>{name}</span>
            </div>
            {ping && (
              <div className={tw("flex items-center space-x-3 shrink-0")}>
                <div className={tw(`h-2 w-2 rounded-full ${ping < 100 ? "bg-v2-success-primary" : "bg-v2-warning-primary"}`)} />
                <span className={tw("text-sm text-v2-text-tertiary whitespace-nowrap")}>{ping} ms</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
    <Footer changed={s.rpc !== "Triton RPC Pool 1"} />
  </>
);

const MODES = {
  "Priority Fee": "Meteora submits your transaction through RPC with priority fees.",
  "Jito Only": "Meteora submits your transaction through Jito Bundle only.",
  Mixed: "Meteora submits your transaction through RPC with priority fees, and Jito Bundle to see which goes through successfully.",
};

const Transaction = ({ s }) => (
  <>
    <div className={tw("px-3")} style={{ paddingBottom: s.mode === "Jito Only" ? 8 : 12 }}>
      <div className={tw("flex items-start space-x-2 bg-v2-blue-opacity1 rounded-lg py-3 pl-4 pr-8 text-v2-blue-primary text-xs mb-2")}>
        <InfoMark />
        <p>Fee settings will apply throughout Meteora, except DLMM (which uses Jito Only). </p>
      </div>
      <div data-r="broadcast" className={tw("flex flex-col gap-2")}>
        <Heading>Transaction Broadcasting</Heading>
        <div className={tw("flex flex-col gap-1")}>
          <Segmented id="mode" options={Object.keys(MODES)} value={s.mode} />
          <div className={tw("text-v2-text-tertiary text-xs flex items-center")}><p>{MODES[s.mode]}</p></div>
        </div>
      </div>
      <Rule />
      {!s.exact && (
        <>
          <div data-r="level" className={tw("flex flex-col gap-2 mt-2 h-[76px]")}>
            <Heading>Priority Level</Heading>
            <Segmented id="level" options={["Fast", "Turbo", "Ultra"]} value={s.level} />
          </div>
          <Rule />
        </>
      )}
      <div data-r="fee-mode" className={tw("mt-2 flex flex-col gap-2")}>
        <Heading>Fee Mode</Heading>
        <div className={tw("flex flex-col gap-1")}>
          <Segmented id="fee" options={["Max Cap", "Exact Fee"]} value={s.exact ? "Exact Fee" : "Max Cap"} />
          <div className={tw("text-v2-text-tertiary text-xs")}>{s.exact ? "Meteora will use the exact fee you set." : "Meteora intelligently minimizes and decides the best fee for you. Set a max cap to prevent overpaying."}</div>
        </div>
      </div>
      <Rule />
      <div data-r="cap" className={tw("mt-2 flex flex-col gap-2")}>
        <div className={tw("flex justify-between items-center")}>
          <Heading>{s.exact ? "Exact Fee" : "Set Max Cap"}</Heading>
          <span className={tw("text-xs text-v2-text-disabled font-medium")}>~${num((parseFloat(s.cap) || 0) * SOL_PRICE, 5)}</span>
        </div>
        <div data-r="cap-input" className={tw(`w-full px-3 py-2 rounded-lg border bg-v2-base--1 text-sm text-v2-text-primary ${s.focus === "cap" ? "border-v2-border-primary" : "border-v2-border-secondary"}`)}>{s.cap} SOL</div>
      </div>
      {s.mode === "Jito Only" && (
        <div className={tw("flex items-center gap-x-1 text-v2-text-tertiary text-xs font-medium mt-2")}><span>Reference {s.level} Tip:</span><span>0.000123 SOL</span><Icon n="info" w={12} /></div>
      )}
    </div>
    <Footer changed={s.mode !== "Mixed" || s.level !== "Ultra" || s.exact || s.cap !== "0.008"} />
  </>
);

// Preset buttons, with the chosen value under them.
const Slippage = ({ id, label, value, preset, dynamic }) => (
  <div data-r={id} className={tw("flex flex-col gap-2")}>
    <Hint offset="underline-offset-2" className="w-fit text-sm font-medium leading-5 text-v2-text-primary decoration-v2-text-secondary">{label}</Hint>
    <Segmented id={id} options={["0.1%", "0.5%", "1%", "Custom", ...(dynamic ? ["Dynamic"] : [])]} value={preset} />
    {preset === "Dynamic" ? (
      <div className={tw("flex items-center rounded-xl bg-v2-base-1 px-4 py-3")}>
        <div className={tw("flex min-w-0 flex-1 flex-col justify-center gap-2")}>
          <div className={tw("flex items-center gap-2")}><StarMark /><p className={tw("text-xsm font-medium leading-4 text-v2-text-primary")}>What is Dynamic Slippage?</p></div>
          <p className={tw("text-xs font-normal leading-4 text-v2-text-secondary")}>Liquidity slippage will adapt instantly to market volatility to improve transaction success rates.</p>
        </div>
      </div>
    ) : (
      <div className={tw("flex items-center justify-between gap-2 rounded-lg border bg-v2-base--1 py-3 pl-4 pr-3 border-v2-border-secondary")}>
        <span className={tw("text-xsm font-medium text-v2-text-secondary")}>Value</span>
        <span className={tw("flex gap-0.5 text-xsm font-medium text-v2-text-primary")}><span>{value}</span><span>%</span></span>
      </div>
    )}
  </div>
);

const Dlmm = ({ s }) => (
  <>
    <div className={tw("flex flex-col gap-4 px-3 pb-2")}>
      <Slippage id="liquidity" label="Liquidity Slippage" preset="Dynamic" dynamic />
      <Slippage id="swap" label="Swap Slippage" value={s.swap} preset={`${s.swap}%`} />
      <Slippage id="impact" label="Swap Price Impact" value={s.impact} preset={s.impact === "2" ? "Custom" : `${s.impact}%`} />
      <div data-r="zap-token" className={tw("flex flex-col gap-2")}>
        <Hint offset="underline-offset-2" className="w-fit text-sm font-medium leading-5 text-v2-text-primary decoration-v2-text-secondary">Token To Zap In</Hint>
        <div className={tw("grid grid-cols-2 gap-1 rounded-lg bg-v2-base-3 p-1 text-xsm font-medium leading-4")}>
          <div className={tw("flex h-8 items-center justify-center gap-1.5 rounded bg-v2-gray-300 px-3 py-2")}><Token t="SOL" size={20} /><span className={tw("text-v2-text-primary")}>SOL</span></div>
          <div className={tw("flex h-8 items-center justify-center gap-1.5 rounded px-3 py-2 opacity-35")}><Token t="USDC" size={20} /><span className={tw("text-v2-text-tertiary")}>USDC</span></div>
        </div>
      </div>
    </div>
    <Footer reset changed={s.swap !== "0.5" || s.impact !== "2"} />
  </>
);

const LEFT = { Spot: "polygon(0% 100%, 0% 0%, 100% 0%, 100% 100%)", Curve: "polygon(0% 100%, 0% 100%, 100% 5%, 100% 100%)", "Bid Ask": "polygon(0% 100%, 0% 0%, 100% 95%, 100% 100%)" };
const RIGHT = { Spot: LEFT.Spot, Curve: "polygon(0% 100%, 0% 5%, 100% 100%, 100% 100%)", "Bid Ask": "polygon(0% 100%, 0% 95%, 100% 0%, 100% 100%)" };

const RangeInput = ({ label, value, off }) => (
  <div className={tw(`flex flex-1 items-center justify-between gap-2 px-3 py-2 rounded-md border bg-v2-base--1 border-v2-border-secondary ${off ? "opacity-70" : ""}`)}>
    <span className={tw("text-xsm text-v2-text-secondary whitespace-nowrap")}>{label}</span>
    <span className={tw("text-sm text-v2-text-primary")}>{value}</span>
  </div>
);

// The tab is taller than the dialog, so "scroll" moves it up.
const ApeIn = ({ s }) => {
  const [lower, higher] = s.range === "Quote Only" ? [-69, 0] : s.range === "Base Only" ? [0, 69] : [-34, 34];
  const left = (-lower / (higher - lower)) * 100;
  const height = s.strategy === "Spot" ? "23px" : "100%";
  return (
    <>
      <div className={tw("h-[579px] overflow-hidden")}>
        <div className={`${tw("flex flex-col gap-3 px-3 pb-2")} replica-move`} style={{ transform: `translateY(-${s.scroll}px)` }}>
          <Explainer title="What is Ape In?">Create a liquidity position instantly with one token and one click—using your preferred settings.</Explainer>
          <div data-r="ape-amount" className={tw("flex flex-col gap-1.5")}>
            <Heading>Amount</Heading>
            <div className={tw("flex flex-col gap-2")}>
              <div data-r="ape-input" className={tw(`flex items-center justify-between gap-2 px-3 py-2 rounded-md border bg-v2-base--1 ${s.focus === "amount" ? "border-v2-accent-500" : "border-v2-border-secondary"}`)}>
                <span className={tw("text-xsm text-v2-text-secondary")}>Ape In amount</span>
                <div className={tw("flex items-center justify-end gap-2 ml-1 flex-1")}>
                  <span className={tw("text-sm text-v2-text-primary")}>{s.amount}</span>
                  <span className={tw("w-5 h-5 rounded-full flex items-center justify-center")}><Token t="SOL" size={14} /></span>
                </div>
              </div>
              <Segmented id="pool-type" options={["DLMM", "DAMM V2"]} value="DLMM" />
            </div>
          </div>
          <Slippage id="ape-liquidity" label="Liquidity Slippage" value="3" preset="Custom" dynamic />
          <Slippage id="ape-swap" label="Swap Slippage" value="3" preset="Custom" />
          <Slippage id="ape-impact" label="Swap Price Impact" value="2" preset="Custom" />
          <div data-r="ape-strategy" className={tw("flex flex-col gap-2")}>
            <div className={tw("flex flex-col gap-1.5")}>
              <Heading>Strategy</Heading>
              <Segmented id="strategy" options={["Spot", "Curve", "Bid Ask"]} value={s.strategy} icons={(o, on) => <span className={tw("w-6 h-6 flex items-center justify-center shrink-0")}><StrategyIcon shape={o} on={on} /></span>} />
            </div>
            <div className={tw("relative rounded-lg bg-v2-base-0 p-3 !pt-2 border border-v2-border-secondary")}>
              <div className={tw("flex items-center justify-end gap-4 mb-3")}>
                {[["Quote token", "#06AED4"], ["Base token", "#5C3AD4"]].map(([t, color]) => (
                  <div key={t} className={tw("flex items-center gap-1.5")}><div className={tw("w-2 h-2 rounded-full")} style={{ backgroundColor: color }} /><span className={tw("text-xsm text-v2-text-primary")}>{t}</span></div>
                ))}
              </div>
              <div className={tw("flex flex-col gap-1")}>
                <div className={tw("relative h-5 overflow-hidden")}>
                  <span className={`${tw("absolute top-0 text-xsm text-v2-text-secondary whitespace-nowrap")} replica-move`} style={{ left: `${Math.max(10, Math.min(90, left))}%`, transform: "translateX(-50%)" }}>Current Price</span>
                </div>
                <div className={tw("relative h-[34px] overflow-hidden mx-1")}>
                  <div className={`${tw("absolute left-0 bottom-0")} replica-move`} style={{ backgroundColor: "#06AED4", width: `${left}%`, height, clipPath: LEFT[s.strategy] }} />
                  <div className={`${tw("absolute right-0 bottom-0")} replica-move`} style={{ backgroundColor: "#5C3AD4", width: `${100 - left}%`, height, clipPath: RIGHT[s.strategy] }} />
                  <div className={`${tw("absolute top-1/2 w-0.5 h-10 bg-white z-10")} replica-move`} style={{ left: `${left}%`, transform: "translateY(-50%) translateX(-50%)" }} />
                </div>
              </div>
            </div>
          </div>
          <div data-r="ape-range" className={tw("flex flex-col gap-3")}>
            <div className={tw("flex flex-col gap-1.5")}>
              <span className={tw("text-xsm text-v2-text-secondary ml-0.5")}>Bin Range Mode</span>
              <div className={tw("flex flex-row gap-4 ml-0.5 mb-0.5")}>
                {["Custom", "Quote Only", "Base Only"].map((o) => (
                  <div key={o} data-r={`range-${o}`} className={tw("flex items-center gap-1.5")}>
                    <Radio on={s.range === o} size={16} color="#f54b00" />
                    <span className={tw(`text-xsm font-medium ${s.range === o ? "text-v2-text-primary" : "text-v2-text-secondary"}`)}>{o}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={tw("flex flex-col gap-1.5")}>
              <span className={tw("text-xsm text-v2-text-secondary ml-0.5")}>Bin Range From Current Price</span>
              <div className={tw("flex gap-2")}>
                <RangeInput label="Lower" value={lower} off={s.range !== "Custom"} />
                <RangeInput label="Higher" value={higher} off={s.range !== "Custom"} />
              </div>
              <div className={tw("flex items-center gap-1")}>
                <span className={tw("text-xsm ml-0.5 text-v2-text-secondary")}>Total Bins:</span>
                <span className={tw("text-xsm font-medium text-v2-text-primary")}>{higher - lower + 1}</span>
                <span className={tw("text-v2-text-secondary")}><Icon n="info" w={14} /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer reset changed={s.amount !== "0.1" || s.strategy !== "Spot" || s.range !== "Custom"} />
    </>
  );
};

const ZapOut = ({ s }) => (
  <>
    <div className={tw("flex flex-col gap-3 px-3 pb-2")}>
      <Explainer title="What is Zap Out?">Zap Out enables you to instantly withdraw liquidity and swap to your preferred token in a single action.</Explainer>
      <div data-r="receive" className={tw("flex flex-col gap-2")}>
        <Heading>Token To Receive</Heading>
        <Segmented id="receive" options={["SOL", "USDC"]} value={s.receive} icons={(o) => <Token t={o} size={20} />} />
      </div>
      <div data-r="zap-slippage" className={tw("flex flex-col gap-2")}>
        <div className={tw("flex items-center gap-1.5")}><Heading>Swap Slippage</Heading><span className={tw("text-v2-text-secondary")}><Icon n="info" w={14} /></span></div>
        <div data-r="zap-input" className={tw(`flex items-center justify-between gap-2 pl-4 pr-3 py-3 rounded-lg border bg-v2-base--1 ${s.focus === "zap" ? "border-v2-accent-500" : "border-v2-border-secondary"}`)}>
          <span className={tw("text-xsm font-medium text-v2-text-secondary")}>Swap Slippage</span>
          <span className={tw("flex gap-0.5 text-xsm font-medium text-v2-text-primary")}><span>{s.zap}</span><span>%</span></span>
        </div>
      </div>
    </div>
    <Footer reset changed={s.receive !== "SOL" || s.zap !== "0.4"} />
  </>
);

const SettingHint = ({ children }) => <Hint offset="underline-offset-2" className="w-fit text-sm font-medium leading-5 text-v2-text-primary decoration-v2-text-secondary">{children}</Hint>;

const QuickCreate = ({ s }) => (
  <>
    <div className={tw("flex flex-col gap-4 px-3")}>
      <Explainer title="What is Quick Create?">Create a pool quickly with configurable preset parameters.</Explainer>
      <div data-r="quick-type" className={tw("flex flex-col gap-3")}>
        <div className={tw("text-sm font-semibold leading-5 text-title")}>Standard Pool</div>
        <div className={tw("flex w-fit rounded-lg bg-v2-base-1 p-1 text-xsm font-medium")}>
          {["DLMM", "DAMM V2"].map((o, i) => (
            <div key={o} className={tw(`flex h-8 items-center justify-center whitespace-nowrap border px-3 leading-none ${i ? "border-transparent text-v2-text-tertiary" : "border-v2-accent-500 bg-v2-accent-tint-100 text-v2-text-primary"}`)} style={{ borderRadius: 6 }}>{o}</div>
          ))}
        </div>
      </div>
    </div>
    <div className={tw("flex flex-col gap-4 px-3 pb-2 pt-4")}>
      <div data-r="quick-quote" className={tw("flex flex-col gap-2")}>
        <SettingHint>Quote Token</SettingHint>
        <div className={tw("flex h-[52px] items-center justify-between gap-3 rounded-lg border border-v2-border-secondary bg-v2-base-1 px-4")}>
          <div className={tw("flex min-w-0 items-center gap-3")}>
            <Token t="SOL" size={28} />
            <span className={tw("text-sm font-normal leading-5 text-v2-text-primary")}>SOL</span>
            <span className={tw("text-xs font-normal leading-4 text-v2-text-secondary")}>So11...1112</span>
          </div>
          <span className={tw("text-v2-text-tertiary")}><Lucide size={24}><path d="m6 9 6 6 6-6" /></Lucide></span>
        </div>
      </div>
      <div data-r="quick-fee" className={tw("flex flex-col gap-2")}>
        <SettingHint>Fee Collection Mode</SettingHint>
        <div className={tw("flex w-full rounded-lg bg-v2-base--2 p-1 text-[13px] font-normal")}>
          {[["Quote", "quote"], ["Base + Quote", "base-quote"]].map(([o, icon]) => (
            <div key={o} data-r={`quick-fee-${o}`} className={tw(`flex h-8 flex-1 items-center justify-center gap-1.5 px-3 leading-none ${o === s.fee ? "bg-v2-gray-300 text-white" : "text-v2-text-tertiary"}`)} style={{ borderRadius: 4 }}>
              <span className={tw(o === s.fee ? "flex" : "flex opacity-40 grayscale")}><img src={`/assets/replica/${icon}.svg`} alt="" style={{ width: 18, height: 18 }} /></span>
              {o}
            </div>
          ))}
        </div>
      </div>
    </div>
    <Footer changed={s.fee !== "Base + Quote"} className="font-semibold" />
  </>
);

const BODIES = { RPC: Rpc, Transaction, DLMM: Dlmm, "Ape In": ApeIn, "Zap Out": ZapOut, "Quick Create": QuickCreate };

const SettingsDialog = ({ s }) => {
  const Body = BODIES[s.tab];
  return (
    <div className={`${tw("absolute inset-0 z-40 bg-black/80")} replica-in`}>
      <div data-r="dialog" className={tw("absolute flex flex-col overflow-hidden rounded-lg border border-v2-gray-300 bg-v2-base-0 shadow-lg")} style={{ top: 80, left: 460, width: 520 }}>
        <div className={tw("flex items-center justify-between px-4 py-2.5 border-b border-v2-border-secondary")}>
          <span className={tw("text-[15px] font-medium leading-none text-v2-text-primary")}>Global Settings</span>
          <span data-r="x" className={tw("text-v2-text-tertiary")}><CrossMark size={22} /></span>
        </div>
        <div data-r="tabs" className={tw("flex items-center gap-4 px-3 border-b border-v2-border-secondary")}>
          {TABS.map((t) => (
            <div key={t} data-r={`tab-${t}`} className={tw(`relative whitespace-nowrap py-3 text-sm font-medium ${t === s.tab ? "text-v2-text-primary" : "text-v2-text-secondary"}`)}>
              {t}
              {t === s.tab && <span className={tw("absolute inset-x-0 bottom-0 h-[2px] bg-v2-accent-500")} />}
            </div>
          ))}
        </div>
        <div className={tw("flex flex-col pt-4")}><Body s={s} /></div>
      </div>
    </div>
  );
};

const openOn = (tab) => [{ cam: "all" }, { to: "settings", click: true, set: { tab: "RPC" }, wait: 300 }, { to: `tab-${tab}`, click: true, set: { tab }, wait: 300 }];

export const settingsScene = {
  label: "Changing your RPC, transaction, DLMM, Ape In, Zap Out and Quick Create settings",
  initial: { tab: "", rpc: "Triton RPC Pool 1", mode: "Mixed", level: "Ultra", exact: false, cap: "0.008", focus: "", swap: "0.5", impact: "2", amount: "0.1", strategy: "Spot", range: "Custom", scroll: 0, receive: "SOL", zap: "0.4", fee: "Base + Quote" },
  steps: [
    {
      title: "Choose RPC",
      caption: "Click the gear to open Global Settings. Pick the RPC endpoint that responds fastest for you, then save.",
      actions: [{ to: "settings", click: true, set: { tab: "RPC" }, wait: 500 }, { cam: "rpc", wait: 1200 }, { to: "rpc-Helius RPC 1", click: true, set: { rpc: "Helius RPC 1" }, wait: 1000 }, { to: "rpc-Triton RPC Pool 1", click: true, set: { rpc: "Triton RPC Pool 1" }, wait: 700 }],
    },
    {
      title: "Transaction Broadcasting",
      caption: "Choose how transactions are sent: with a priority fee, as a Jito bundle or both. Then pick a priority level and cap the fee, or set an exact one.",
      actions: [{ to: "tab-Transaction", click: true, set: { tab: "Transaction" }, wait: 400 }, { cam: "broadcast", wait: 700 }, { to: "mode-Priority Fee", click: true, set: { mode: "Priority Fee" }, wait: 800 }, { to: "mode-Jito Only", click: true, set: { mode: "Jito Only" }, wait: 800 }, { to: "mode-Mixed", click: true, set: { mode: "Mixed" }, wait: 500 }, { cam: "fee-mode", wait: 300 }, { to: "fee-Exact Fee", click: true, set: { exact: true }, wait: 800 }, { to: "fee-Max Cap", click: true, set: { exact: false }, wait: 300 }, { cam: "cap", to: "cap-input", click: true, set: { focus: "cap" } }, { type: ["cap", "0.005"], wait: 500 }, { to: "save", click: true, set: { tab: "", focus: "" }, wait: 200 }],
    },
    {
      title: "DLMM Settings",
      caption: "Set how far the price may move before a DLMM transaction fails. Dynamic adjusts liquidity slippage for you.",
      actions: [...openOn("DLMM"), { cam: "swap", wait: 200 }, { to: "swap-1%", click: true, set: { swap: "1" }, wait: 500 }, { cam: "impact" }, { to: "impact-1%", click: true, set: { impact: "1" }, wait: 500 }, { to: "save", click: true, set: { tab: "" } }],
    },
    {
      title: "Ape In Settings",
      caption: "Ape In opens a position in one click. Set how much SOL it uses, the strategy and how many bins to cover on each side of the current price.",
      actions: [...openOn("Ape In"), { cam: "ape-amount", wait: 500 }, { to: "ape-input", click: true, set: { focus: "amount" } }, { type: ["amount", "0.5"], wait: 800 }, { set: { focus: "", scroll: 387 }, cam: "dialog", wait: 500 }, { cam: "ape-strategy", to: "strategy-Curve", click: true, set: { strategy: "Curve" }, wait: 1000 }, { cam: "ape-range", to: "range-Quote Only", click: true, set: { range: "Quote Only" }, wait: 1000 }, { to: "range-Custom", click: true, set: { range: "Custom" }, wait: 500 }, { to: "save", click: true, set: { tab: "" }, wait: 200 }],
    },
    {
      title: "Zap Out Settings",
      caption: "Zap Out withdraws your liquidity and swaps it into one token. Choose SOL or USDC, and how much slippage to allow on the swap.",
      actions: [...openOn("Zap Out"), { cam: "receive", wait: 500 }, { to: "receive-USDC", click: true, set: { receive: "USDC" }, wait: 1000 }, { cam: "zap-slippage", to: "zap-input", click: true, set: { focus: "zap" } }, { type: ["zap", "0.5"], wait: 800 }, { to: "save", click: true, set: { tab: "", focus: "" }, wait: 200 }],
    },
    {
      title: "Quick Create Settings",
      caption: "Quick Create fills in a new pool for you. Pick the pool type, the quote token and the tokens you collect fees in, then save.",
      actions: [...openOn("Quick Create"), { cam: "quick-type", wait: 1100 }, { cam: "quick-quote", wait: 1000 }, { cam: "quick-fee", to: "quick-fee-Quote", click: true, set: { fee: "Quote" }, wait: 1200 }, { cam: "dialog", to: "save", click: true, set: { tab: "" }, wait: 400 }, { cam: "all", wait: 1600 }],
    },
  ],
  render: (s) => (
    <PoolPage
      tab="Create Position"
      form={<PositionForm s={{ sol: "", focus: "", shape: "Spot", from: -34, to: 34 }} />}
      ape={s.tab ? "0.1" : s.amount}
      bottom={<NoPositions />}
      dialog={s.tab && <SettingsDialog s={s} />}
    />
  ),
};

export const Settings = () => <Replica scene={settingsScene} />;
