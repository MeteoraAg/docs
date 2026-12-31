// The Referral page: staking MET, sharing a referral code and claiming rewards.
import { Icon } from "/snippets/replica/icons.jsx";
import { Replica } from "/snippets/replica/player.jsx";
import { AmountField, App, Button, Segmented, Token, num, tw } from "/snippets/replica/ui.jsx";

const GRADIENT = "linear-gradient(216.75deg, rgb(245, 189, 0) -7.9%, rgb(245, 75, 0) 28.48%, rgb(110, 69, 255) 91.8%)";
const CODE = "NOVA7QX2";
const MET_PRICE = 0.25;

const Arrow = () => (
  <svg className={tw("size-3 shrink-0 text-v2-text-tertiary")} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);
const CopyMark = () => (
  <svg width="16" height="16" viewBox="0 0 14 14" fill="none" style={{ stroke: "#F54B00" }}>
    <path d="M4.375 1.75H8.51667C9.82346 1.75 10.4769 1.75 10.976 2.00432C11.415 2.22802 11.772 2.58498 11.9957 3.02402C12.25 3.52315 12.25 4.17654 12.25 5.48333V9.625M3.61667 12.25H8.34167C8.99506 12.25 9.32176 12.25 9.57132 12.1228C9.79085 12.011 9.96932 11.8325 10.0812 11.613C10.2083 11.3634 10.2083 11.0367 10.2083 10.3833V5.65833C10.2083 5.00494 10.2083 4.67824 10.0812 4.42868C9.96932 4.20916 9.79085 4.03068 9.57132 3.91883C9.32176 3.79167 8.99506 3.79167 8.34167 3.79167H3.61667C2.96327 3.79167 2.63657 3.79167 2.38701 3.91883C2.16749 4.03068 1.98901 4.20916 1.87716 4.42868C1.75 4.67824 1.75 5.00494 1.75 5.65833V10.3833C1.75 11.0367 1.75 11.3634 1.87716 11.613C1.98901 11.8325 2.16749 12.011 2.38701 12.1228C2.63657 12.25 2.96327 12.25 3.61667 12.25Z" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CheckMark = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={tw("shrink-0")}><path d="M13.3334 4L6.00008 11.3333L2.66675 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const XMark = () => (
  <svg className={tw("h-[14px] w-[14px] shrink-0 text-v2-accent-500")} viewBox="0 0 16 14" fill="none"><path d="M12.8171 0H15.1935L9.97574 5.94096L16.0717 14H11.2879L7.54253 9.10258L3.25471 14H0.878322L6.406 7.64576L0.568359 0H5.47094L8.85471 4.4738L12.8171 0ZM11.9853 12.6052H13.3027L4.77869 1.34317H3.36319L11.9853 12.6052Z" fill="currentColor" /></svg>
);
const Sparkle = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={tw("shrink-0 text-v2-success-primary")}><path fill="currentColor" d="M12.9973 10C13.1625 9.99988 13.3231 10.0543 13.4542 10.1549C13.5853 10.2554 13.6795 10.3964 13.7223 10.556C13.8268 10.9714 14.0419 11.3506 14.3448 11.6535C14.6476 11.9564 15.0269 12.1715 15.4423 12.276C15.6018 12.3187 15.7427 12.4128 15.8433 12.5438C15.9438 12.6748 15.9983 12.8354 15.9983 13.0005C15.9983 13.1656 15.9438 13.3262 15.8433 13.4572C15.7427 13.5882 15.6018 13.6823 15.4423 13.725C15.0269 13.8295 14.6476 14.0446 14.3448 14.3475C14.0419 14.6504 13.8268 15.0296 13.7223 15.445C13.6799 15.605 13.5858 15.7464 13.4547 15.8473C13.3236 15.9482 13.1627 16.003 12.9973 16.003C12.8318 16.003 12.671 15.9482 12.5398 15.8473C12.4087 15.7464 12.3146 15.605 12.2723 15.445C12.1677 15.0296 11.9526 14.6504 11.6497 14.3475C11.3469 14.0446 10.9676 13.8295 10.5523 13.725C10.3923 13.6826 10.2508 13.5886 10.1499 13.4574C10.049 13.3263 9.99428 13.1655 9.99428 13C9.99428 12.8345 10.049 12.6737 10.1499 12.5426C10.2508 12.4114 10.3923 12.3174 10.5523 12.275C10.9676 12.1705 11.3469 11.9554 11.6497 11.6525C11.9526 11.3496 12.1677 10.9704 12.2723 10.555L12.3153 10.438C12.375 10.3073 12.4711 10.1966 12.592 10.1189C12.7129 10.0413 12.8536 10 12.9973 10ZM6.99725 0C7.23396 0.000109112 7.46295 0.0841807 7.6435 0.23726C7.82404 0.390339 7.94444 0.602499 7.98325 0.836C8.26225 2.506 8.79825 3.636 9.57925 4.418C10.3603 5.199 11.4913 5.735 13.1613 6.014C13.3943 6.0534 13.6058 6.17405 13.7583 6.35453C13.9108 6.53502 13.9945 6.76369 13.9945 7C13.9945 7.23631 13.9108 7.46498 13.7583 7.64547C13.6058 7.82595 13.3943 7.9466 13.1613 7.986C11.4913 8.265 10.3613 8.801 9.57925 9.582C8.79825 10.363 8.26225 11.494 7.98325 13.164C7.94385 13.397 7.82321 13.6085 7.64272 13.761C7.46223 13.9136 7.23356 13.9973 6.99725 13.9973C6.76095 13.9973 6.53228 13.9136 6.35179 13.761C6.1713 13.6085 6.05066 13.397 6.01125 13.164C5.73225 11.494 5.19626 10.364 4.41526 9.582C3.63425 8.801 2.50325 8.265 0.833255 7.986C0.600256 7.9466 0.38874 7.82595 0.236212 7.64547C0.0836836 7.46498 0 7.23631 0 7C0 6.76369 0.0836836 6.53502 0.236212 6.35453C0.38874 6.17405 0.600256 6.0534 0.833255 6.014C2.50325 5.735 3.63326 5.199 4.41526 4.418C5.19626 3.637 5.73225 2.506 6.01125 0.836L6.02925 0.747C6.08523 0.532942 6.21062 0.343493 6.38579 0.208319C6.56095 0.0731461 6.776 -0.000117939 6.99725 0Z" /></svg>
);

const Usdc = ({ size = 16 }) => <Token t="USDC" size={size} />;

const Stat = ({ label, dashed, children }) => (
  <div className={tw("flex min-w-0 flex-1 flex-col items-center justify-center gap-1.5 px-4 py-4 text-center")}>
    <div className={tw("text-xsm text-v2-text-secondary")}>{dashed ? <span className={tw("border-b border-dashed border-v2-text-secondary")}>{label}</span> : label}</div>
    <div className={tw("flex items-center justify-center gap-1.5 text-base font-medium text-v2-text-primary")}>{children}</div>
  </div>
);
const StatRule = () => <div className={tw("flex shrink-0 items-center justify-center self-stretch py-4")}><div className={tw("h-10 w-px bg-v2-border-secondary")} /></div>;

const Header = () => (
  <div className={tw("w-full pb-2 text-center")}>
    <div><span className={tw("bg-gradient-to-r from-v2-primary-400-base via-v2-accent-400-base to-v2-accent-500 bg-clip-text text-transparent text-lg font-medium")}>Dynamic Referral Staking</span></div>
    <div className={tw("mt-3 text-3xl font-semibold text-v2-text-primary")}>Stake MET and Refer Users<br />to Earn Rewards!</div>
    <div className={tw("mt-2.5 flex items-center justify-center gap-1 text-sm font-medium text-v2-text-secondary")}>How does it work?<Icon n="external" w={14} /></div>
    <div data-r="header-stats" className={tw("mx-auto mt-4 flex w-full max-w-3xl flex-col items-center gap-2")}>
      <div className={tw("relative inline-flex items-center rounded-full p-px")} style={{ background: GRADIENT }}>
        <div className={tw("inline-flex items-center justify-center gap-4 rounded-full bg-v2-base--2 px-4 py-1.5")}>
          <span className={tw("whitespace-nowrap bg-clip-text text-sm font-medium text-transparent")} style={{ backgroundImage: GRADIENT }}>Estimated Rewards for Cycle 6</span>
          <div className={tw("flex shrink-0 items-center gap-1.5")}><Usdc size={18} /><span className={tw("text-base font-medium text-v2-text-primary")}>191,155.47</span></div>
        </div>
      </div>
      <div className={tw("flex w-full items-stretch justify-center")}>
        <Stat label="Total MET Staked"><Token t="MET" size={18} />117.21M</Stat>
        <StatRule />
        <Stat label="Estimated APR" dashed><Sparkle /><span className={tw("text-v2-success-primary")}>8.78%</span></Stat>
        <StatRule />
        <Stat label="Cycle 6 ending in" dashed>25d 21h 24m 26s</Stat>
      </div>
    </div>
  </div>
);

const MetIcon = () => <img src="/assets/replica/met-special-icon.png" alt="" className={tw("size-12 shrink-0 rounded-lg object-cover")} />;

const StakeBanner = ({ s }) => (
  <div data-r="banner" className={tw("mb-3 w-full rounded-xl p-px")} style={{ background: "linear-gradient(217deg, #F5BD00 -7.9%, #F54B00 28.48%, #6E45FF 91.8%)", boxShadow: "0 0 25px rgba(245,75,0,0.15)" }}>
    <div className={tw("relative flex items-center justify-between gap-6 bg-v2-base-0 p-3 rounded-[11px]")}>
      <span data-r="banner-left" className={tw("absolute left-0 top-0 h-full w-[600px]")} />
      <span data-r="banner-right" className={tw("absolute right-0 top-0 h-full w-[520px]")} />
      <div className={tw("flex min-w-0 flex-1 items-center gap-4")}>
        <MetIcon />
        <div className={tw("min-w-0 flex-1")}>
          <div className={tw("text-base font-medium text-v2-text-primary")}>Staking Overview</div>
          <div className={tw("mt-0.5 text-sm text-v2-text-secondary")}>Stake MET & provide liquidity to earn 10% of DLMM protocol fees</div>
        </div>
      </div>
      <div className={tw("flex min-w-[5.5rem] flex-col items-start")}>
        <span className={tw("text-xsm text-v2-text-secondary")}>My Staked Amount</span>
        <div className={tw("flex items-center gap-1.5 text-xsm font-medium text-v2-text-primary")}><Token t="MET" size={16} /><span>{num(s.staked)} MET</span></div>
      </div>
      <div className={tw("flex shrink-0 gap-3")}>
        <Button size="sm" variant="neutral" className="min-w-20">Unstake</Button>
        <Button id="stake-open" size="sm" className="min-w-20">Stake</Button>
      </div>
    </div>
  </div>
);

const Reward = ({ id, label, amount, green }) => (
  <div className={tw("flex min-w-0 flex-1 flex-col items-start justify-center gap-1.5 py-2")}>
    <div data-r={id} className={tw("flex flex-col items-start gap-2")}>
      <span className={tw("border-b border-dashed border-v2-border-primary text-xsm text-v2-text-secondary")}>{label}</span>
      <div className={tw("flex items-center justify-start gap-1.5")}><Usdc /><span className={tw(`text-base font-medium ${green && amount > 0 ? "text-v2-success-primary" : "text-v2-text-primary"}`)}>{num(amount)} USDC</span></div>
    </div>
  </div>
);

const Divider = () => <div className={tw("h-px w-full shrink-0 bg-v2-border-secondary")} />;

const Rewards = ({ s }) => (
  <div className={tw("relative flex w-full flex-col gap-2.5 rounded-xl bg-v2-base-0 p-6")}>
    <span data-r="rewards-left" className={tw("absolute left-0 top-0 h-[210px] w-[600px]")} />
    <div className={tw("flex items-center gap-3 pb-0.5")}>
      <span className={tw("text-lg font-medium text-v2-text-primary")}>My Rewards</span>
      <span className={tw("h-4 w-px shrink-0 bg-v2-border-secondary")} />
      <span className={tw("whitespace-nowrap text-xsm text-v2-text-tertiary")}>Updates every 15 minutes</span>
    </div>
    <div className={tw("flex items-center gap-2 rounded-lg bg-v2-success-opacity1 px-3 py-2.5 text-v2-success-primary")}>
      <CheckMark />
      <span className={tw("min-w-0 flex-1 text-xs font-medium")}>You have qualified for your staking rewards.</span>
      <span className={tw("flex shrink-0 items-baseline gap-1.5 whitespace-nowrap text-xs font-medium")}><span>Fees Earned:</span><span>14.20 / 10 USDC</span></span>
    </div>
    <Divider />
    <div className={tw("flex items-stretch gap-x-6")}>
      <Reward id="pending" label="Pending Rewards" amount={18.42} />
      <Reward id="claimable" label="Claimable Rewards" amount={s.claimed ? 0 : 42.17} green />
      <Reward id="claimed" label="Claimed Rewards" amount={s.claimed ? 138.47 : 96.3} />
      <Reward id="total" label="Total Rewards Earned" amount={156.89} />
    </div>
    {s.claimed ? (
      <div data-r="notice" className={tw("flex items-center gap-2.5 rounded-lg bg-v2-success-opacity1 px-4 py-3")}>
        <span className={tw("shrink-0 text-v2-success-primary")}><Icon n="claim" w={20} /></span>
        <span className={tw("text-sm text-v2-success-primary")}>Your cycle 6 pending rewards will be claimable after the end of cycle 6.</span>
      </div>
    ) : (
      <div className={tw("flex w-full gap-2")}>
        <Button id="claim" className="flex-1 !bg-v2-success-primary !text-v2-base--1">Claim</Button>
        <Button className="flex-1 !bg-v2-success-opacity2 !text-v2-success-primary">Compound</Button>
      </div>
    )}
    <div className={tw("flex w-full items-center gap-3 pt-1 text-v2-text-secondary")}>
      <span className={tw("h-px flex-1 bg-v2-border-secondary")} />
      <span className={tw("flex items-center gap-1 text-sm font-medium")}>See Details<Icon n="chevronDown" w={16} /></span>
      <span className={tw("h-px flex-1 bg-v2-border-secondary")} />
    </div>
  </div>
);

const Hero = ({ image, title, children }) => (
  <div className={tw("relative shrink-0 overflow-hidden p-6 min-h-[167px]")}>
    <div className={tw("absolute inset-0 bg-cover bg-no-repeat bg-right-bottom")} style={{ backgroundImage: `url(/assets/replica/${image}.png)` }} />
    <div className={tw("relative z-10 flex max-w-md flex-col gap-3")}>
      <div className={tw("text-lg font-medium text-v2-text-primary")}>{title}</div>
      <div className={tw("max-w-[80%] text-sm text-v2-text-secondary")}>{children}</div>
    </div>
  </div>
);

const CopyRow = ({ id, prefix, value, copied }) => (
  <div data-r={id} className={tw("flex w-full items-center justify-between gap-3 rounded-lg bg-v2-base--1 px-3 py-3")}>
    <span className={tw("shrink-0 text-xsm text-v2-text-tertiary")}>{prefix}</span>
    <span className={tw("flex items-center justify-end gap-2")}>
      <span className={tw("text-sm font-semibold text-v2-text-primary")}>{value}</span>
      <span className={tw(`shrink-0 ${copied ? "text-v2-success-primary" : "text-v2-text-primary"}`)}>{copied ? <CheckMark /> : <CopyMark />}</span>
    </span>
  </div>
);

const Detail = ({ label, children }) => (
  <div className={tw("mx-0.5 flex items-center justify-between gap-3 text-xsm")}>
    <span className={tw("text-v2-text-tertiary underline decoration-dashed underline-offset-[3px] decoration-v2-border-primary")}>{label}</span>
    <div className={tw("flex items-center justify-end gap-1.5 font-medium text-v2-text-primary")}>{children}</div>
  </div>
);

const Cards = ({ s }) => (
  <div className={tw("mt-3 mb-3 grid w-full grid-cols-2 items-stretch gap-3")}>
    <div data-r="code-card" className={tw("flex flex-col overflow-hidden rounded-xl bg-v2-base--1")}>
      <Hero image="referral-code-active" title="My Referral Code">Earn 8% of the protocol fees paid by users who join using your referral code.</Hero>
      <div className={tw("flex flex-1 flex-col gap-3 bg-v2-base-0 px-5 py-4")}>
        <div className={tw("flex w-full flex-col gap-2.5")}>
          <CopyRow id="copy-code" prefix="Code" value={CODE} copied={s.copied === "code"} />
          <CopyRow id="copy-link" prefix="Link" value={`www.meteora.ag/ref/${CODE}`} copied={s.copied === "link"} />
          <Button variant="secondary" className="w-full">Share on<XMark /></Button>
        </div>
        <div className={tw("flex flex-col gap-2 mb-2")}>
          <Detail label="Total Referred Users">12</Detail>
          <Detail label="All-Time Fees by Referred Users"><Usdc />4,820.50 USDC</Detail>
          <Detail label="Earnings Cap (Cycle 6)"><Usdc />{num(s.staked * 0.1)} USDC</Detail>
        </div>
      </div>
    </div>
    <div className={tw("flex flex-col overflow-hidden rounded-xl border border-v2-border-tertiary bg-v2-base--1")}>
      <Hero image="referral-link-unlinked" title="Have a Referral Code from someone?">Earn 2% of protocol fees from your eligible liquidity positions when you join using a referral code.</Hero>
      <div className={tw("flex flex-1 flex-col justify-between gap-2.5 bg-v2-base-0 px-5 py-4")}>
        <div className={tw("mb-2.5 flex flex-col gap-8")}>
          {["Enter a referral code from your referrer", "Provide liquidity on eligible positions", "Earn 2% of protocol fees from positions"].map((label, i) => (
            <div key={label} className={tw("relative flex items-center gap-3")}>
              <div className={tw("relative flex w-6 shrink-0 justify-center")}>
                <span className={tw("flex size-6 items-center justify-center rounded-full border border-v2-primary-500 bg-v2-base-0 text-xs font-medium text-v2-primary-500")}>{i + 1}</span>
                {i < 2 && <span className={tw("absolute left-1/2 h-5 w-px -translate-x-1/2 bg-v2-primary-500 opacity-30")} style={{ top: 30 }} />}
              </div>
              <span className={tw("text-sm text-v2-text-primary")}>{label}</span>
            </div>
          ))}
        </div>
        <Button variant="secondary" className="w-full">Enter Referral Code</Button>
      </div>
    </div>
  </div>
);

// The page is taller than the screen, so "scroll" moves it up.
const Page = ({ s }) => (
  <div className={tw("relative h-full overflow-hidden")}>
    <div className={`${tw("mx-auto w-[1280px] pt-6")} replica-move`} style={{ transform: `translateY(-${s.scroll}px)` }}>
      <div className={tw("px-10")}>
        <Header />
        <div className={tw("mb-3 flex items-center gap-4 px-0.5")}>
          {["Rewards", "Leaderboard"].map((t, i) => (
            <div key={t} className={tw(`relative pb-2.5 pt-1 text-sm font-medium ${i ? "text-v2-text-tertiary" : "text-v2-text-primary"}`)}>
              {t}
              {!i && <span className={tw("absolute inset-x-0 bottom-0 h-0.5 bg-v2-accent-500")} />}
            </div>
          ))}
        </div>
        <div className={tw("mt-3")}><StakeBanner s={s} /></div>
        <Rewards s={s} />
        <Cards s={s} />
      </div>
    </div>
  </div>
);

const DialogShell = ({ id, title, hint, width, top, base, children }) => (
  <div className={`${tw("absolute inset-0 z-40 bg-black/80")} replica-in`}>
    <div data-r={id} className={tw(`absolute flex flex-col overflow-hidden rounded-lg border border-v2-gray-300 shadow-lg ${base}`)} style={{ width, left: (1440 - width) / 2, ...(top ? { top } : { top: "50%", transform: "translateY(-50%)" }) }}>
      <div className={tw(`flex justify-between gap-3 px-4 py-2.5 border-b border-v2-border-secondary ${hint ? "items-start" : "items-center"}`)}>
        <div className={tw("flex min-w-0 flex-1 flex-col")}>
          <span className={tw("text-[15px] font-medium leading-none text-v2-text-primary")}>{title}</span>
          {hint && <span className={tw("w-fit text-xsm text-v2-text-tertiary underline decoration-dashed decoration-v2-border-primary underline-offset-[3px]")}>{hint}</span>}
        </div>
        <span data-r={`${id}-close`} className={tw("text-v2-text-tertiary")}><Icon n="x" w={22} /></span>
      </div>
      {children}
    </div>
  </div>
);

const Projected = ({ from, to, unit, show }) => (
  <span className={tw("inline-flex items-center gap-1.5")}>
    <span className={tw("text-xsm font-medium text-v2-text-primary")}>{num(from)}</span>
    {show && <><Arrow /><span className={tw("text-xsm font-medium text-v2-success-primary")}>{num(to)}{unit && ` ${unit}`}</span></>}
  </span>
);

const StakeDialog = ({ s }) => {
  const amount = parseFloat(s.amount) || 0;
  const share = (label, value) => (
    <div className={tw("flex items-center justify-between gap-3 text-xsm")}><span className={tw("text-v2-text-tertiary")}>{label}</span><span className={tw("font-medium text-v2-text-primary")}>{value}</span></div>
  );
  return (
    <DialogShell id="stake-dialog" title="Stake MET" hint="Unstake period: 7 days" width={480} top={144} base="bg-v2-base-0">
      <div className={tw("flex flex-col gap-3.5 px-4 py-4")}>
        <div className={tw("flex gap-2 rounded-lg bg-v2-blue-opacity2 px-3 py-2 text-v2-blue-primary")}>
          <div className={tw("flex h-5 w-5 items-center justify-center")}><Icon n="info" w={16} /></div>
          <div className={tw("flex min-w-0 flex-1 flex-col gap-0.5")}>
            <div className={tw("flex items-start justify-between gap-2")}><span className={tw("text-xsm font-medium")}>Staking Rewards Requirement</span><Icon n="x" w={16} /></div>
            <span className={tw("text-xs opacity-80")}>Provide liquidity and earn at least $10 in fees to qualify earning Staking rewards.</span>
          </div>
        </div>
        <Segmented options={["Stake", "Unstake"]} value="Stake" />
        <div className={tw("flex flex-col gap-3")}>
          <div className={tw("flex flex-col gap-2")}>
            <span className={tw("text-xsm font-medium text-v2-text-primary mx-0.5")}>Enter Amount</span>
            <AmountField id="stake-amount" t="MET" value={s.amount} worth={amount * MET_PRICE} balance="1,850" active={s.focus} />
          </div>
          <div data-r="stake-confirm" className={tw("flex flex-col gap-3")}>
          <div className={tw("flex flex-col gap-2")}>
            <div className={tw("mx-0.5 flex justify-between gap-3 text-xsm")}><span className={tw("text-v2-text-tertiary")}>Minimum Stake</span><span className={tw("font-medium text-v2-text-primary")}>200 MET</span></div>
            <div className={tw("mx-0.5 flex justify-between gap-3 text-xsm")}><span className={tw("text-v2-text-tertiary")}>Current MET Staked</span><Projected from={1000} to={1000 + amount} show={amount > 0} /></div>
            <div className={tw("flex flex-col gap-2.5 rounded-xl bg-v2-base--1 px-3 py-3")}>
              <span className={tw("text-xsm font-medium text-v2-text-primary")}>Referral Stats</span>
              <Divider />
              <div className={tw("flex flex-col gap-2")}>
                <span className={tw("w-fit text-xsm font-medium text-v2-text-primary underline decoration-dashed decoration-v2-border-primary underline-offset-[3px]")}>Fee Share</span>
                {share("You receive", "8% of protocol fees")}
                {share("Your Referred Users receive", "2% of protocol fees")}
              </div>
              <div className={tw("border-t border-dashed border-v2-border-secondary")} />
              <div className={tw("flex items-start justify-between gap-3 text-xsm pb-0.5")}>
                <span className={tw("font-medium text-v2-text-primary underline decoration-dashed decoration-v2-border-primary underline-offset-[3px]")}>Earnings Cap (Cycle 6)</span>
                <Projected from={100} to={(1000 + amount) * 0.1} unit="USDC" show={amount > 0} />
              </div>
            </div>
          </div>
          <Button id="stake-submit" variant={amount > 0 && !s.busy ? "primary" : "disabled"} className="mt-1 w-full">{s.busy ? "Staking" : "Stake"}</Button>
          </div>
        </div>
      </div>
    </DialogShell>
  );
};

const BreakdownDialog = () => (
  <DialogShell id="breakdown" title="Pending Rewards" width={540} base="bg-v2-base-1">
    <div className={tw("flex flex-col gap-2 p-4")}>
      <span className={tw("text-xsm font-medium text-v2-text-primary")}>Current Cycle</span>
      {[["Rewards as a Staker", 6.12], ["Rewards as a Referrer", 12.3], ["Rewards as a Referred User", 0], ["Total Rewards", 18.42]].map(([label, amount], i) => (
        <div key={label} className={tw(`flex items-center justify-between gap-2.5 text-xs ${i === 3 ? "pt-0.5 font-medium text-v2-success-primary" : ""}`)}>
          <span className={tw(i === 3 ? "" : "text-v2-text-secondary")}>{label}</span>
          <div className={tw("flex shrink-0 items-center gap-1.5")}><Usdc size={14} /><span className={tw(i === 3 ? "" : "text-v2-text-primary")}>{num(amount)}</span></div>
        </div>
      ))}
    </div>
  </DialogShell>
);

// Transaction toasts carry a link, which the shared toast does not.
const TxToast = ({ kind }) => (
  <div data-r="toast" className={`${tw("absolute left-[15px] bottom-[56px] z-50 flex w-[325px] flex-col rounded-xl border border-v2-border-primary bg-v2-base-1 px-3 py-2.5 shadow-lg")} replica-in`}>
    {kind === "stake" ? (
      <>
        <span className={tw("text-base font-medium text-v2-text-primary mb-1")}>Transactions Completed</span>
        <span className={tw("text-xs text-v2-text-tertiary mb-0.5")}>Submitting transaction...</span>
        <div className={tw("flex items-start gap-3 mt-1 text-xs")}>
          <span className={tw("shrink-0 text-v2-success-primary")}><Icon n="success" w={14} /></span>
          <div className={tw("flex flex-col text-v2-text-secondary")}><span>Staking Successful</span><span className={tw("underline mt-1")}>View transaction</span></div>
        </div>
        <span className={tw("absolute top-0 right-0 p-4 text-v2-text-secondary")}><Icon n="x" w={16} /></span>
      </>
    ) : (
      <>
        <div className={tw("flex items-start gap-2.5")}>
          <span className={tw("mt-[3px] shrink-0 text-v2-success-primary")}><Icon n="success" w={16} /></span>
          <div className={tw("min-w-0 flex-1")}>
            <div className={tw("text-sm font-medium text-v2-text-primary")}>Referral Reward Claimed</div>
            <div className={tw("mt-0.5 text-xs text-v2-text-secondary")}>Your transaction has been confirmed</div>
          </div>
          <span className={tw("shrink-0 text-v2-text-secondary")}><Icon n="x" w={16} /></span>
        </div>
        <div className={tw("mt-3 flex items-center justify-between border-t border-v2-border-primary pt-3")}>
          <span className={tw("text-xs text-v2-text-tertiary")} style={{ fontFamily: "monospace" }}>4Zt8mQwe...9sKpL2vd</span>
          <span className={tw("inline-flex items-center gap-1 text-xs text-v2-text-secondary")}>View<Icon n="external" w={14} /></span>
        </div>
      </>
    )}
  </div>
);

export const referralScene = {
  label: "Staking MET, sharing a referral code and claiming rewards",
  initial: { scroll: 0, dialog: "", amount: "", focus: false, busy: false, staked: 1000, copied: "", claimed: false, toast: null, tx: "" },
  steps: [
    {
      title: "Stake MET",
      caption: "Click Stake and enter an amount. You need at least 200 MET staked to earn rewards. Check your new total and Earnings Cap, then click Stake and approve it in your wallet.",
      actions: [
        { cam: "all", wait: 500 }, { cam: "banner-right" }, { to: "stake-open", click: true, set: { dialog: "stake" }, wait: 300 },
        { cam: "stake-dialog" }, { to: "stake-amount", click: true, set: { focus: true } }, { type: ["amount", "500"], wait: 1000 }, { set: { focus: false }, wait: 600 },
        { cam: "stake-confirm", wait: 1500 }, { to: "stake-submit", click: true, set: { busy: true }, wait: 900 },
        { set: { busy: false, dialog: "", amount: "", staked: 1500, tx: "stake" } }, { cam: "toast", wait: 800 }, { cam: "banner-right", wait: 1200 },
      ],
    },
    {
      title: "Share Referral Code",
      caption: "Copy your code or your link and send it to friends. You earn 8% of the protocol fees they pay.",
      actions: [{ set: { tx: "", scroll: 640 }, cam: "code-card", wait: 900 }, { to: "copy-code", click: true, set: { copied: "code", toast: ["Copied!", "Copied referral code"] }, wait: 900 }, { to: "copy-link", click: true, set: { copied: "link", toast: ["Copied!", "Copied referral link"] }, wait: 900 }, { cam: "toast", wait: 900 }],
    },
    {
      title: "Track Rewards",
      caption: "See the current cycle and your rewards. Click Pending Rewards to see where they come from.",
      actions: [{ set: { toast: null, copied: "", scroll: 0 }, cam: "header-stats", wait: 1500 }, { cam: "rewards-left", wait: 800 }, { to: "pending", click: true, set: { dialog: "pending" }, wait: 300 }, { cam: "breakdown", wait: 1800 }],
    },
    {
      title: "Claim Rewards",
      caption: "Once a cycle is paid out, click Claim to get your rewards in USDC.",
      actions: [{ set: { dialog: "" }, cam: "rewards-left", wait: 800 }, { cam: "all" }, { to: "claim", click: true, wait: 500 }, { set: { claimed: true, tx: "claim" } }, { cam: "toast", wait: 900 }, { cam: "rewards-left", wait: 1500 }],
    },
  ],
  render: (s) => (
    <>
      <App page="Referral" toast={s.toast}><Page s={s} /></App>
      {/* Lightened over the header, as the page background shows behind it. */}
      {!s.scroll && <img src="/assets/replica/referral-bg-desktop.png" alt="" className={tw("absolute left-0")} style={{ top: -16, width: 1440, pointerEvents: "none", mixBlendMode: "lighten" }} />}
      {s.dialog === "stake" && <StakeDialog s={s} />}
      {s.dialog === "pending" && <BreakdownDialog />}
      {s.tx && <TxToast kind={s.tx} />}
    </>
  ),
};

export const Referral = () => <Replica scene={referralScene} />;
