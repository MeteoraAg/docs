import { head, note, panel, play, tabs, title, useSweep } from "/snippets/widgets/kit.jsx";

// What is open at each stage of a launch. Stages are drawn at equal width, whatever their length.
export const StageTimeline = ({ launch = "dlmm" }) => {
  // stages: [name, time, what happens]. actions: [name, one mark per stage], where 1 is open and 0 is closed.
  const LAUNCHES = {
    dlmm: {
      "With an Alpha Vault": {
        stages: [
          ["Seeding", "Up to 31 days before", "The pool exists. Liquidity goes in, and nobody can trade yet."],
          ["Vault buys", "The last hour", "Only the Alpha Vault can buy, for the supporters who deposited in it."],
          ["Trading", "From activation", "Everyone can trade, and token X can be withdrawn."],
        ],
        actions: [["Add liquidity", "111"], ["Withdraw token Y", "111"], ["Alpha Vault swaps", "010"], ["Public swaps", "001"], ["Withdraw token X", "001"]],
      },
    },
    "damm-v2": {
      "With an Alpha Vault": {
        stages: [
          ["Seeding", "Up to 31 days before", "The pool exists. Positions can be opened, funded and locked, and nobody can trade yet."],
          ["Vault buys", "The last hour", "Only the Alpha Vault can buy. It pays the lowest fee of the schedule."],
          ["Trading", "From activation", "Everyone can trade, and unlocked liquidity can be withdrawn."],
        ],
        actions: [["Add liquidity", "111"], ["Lock or split positions", "111"], ["Alpha Vault swaps", "010"], ["Public swaps", "001"], ["Withdraw liquidity", "001"]],
      },
    },
    "dlmm-pro": {
      "Timed Launch": {
        stages: [
          ["Setup", "Before deposits open", "Only the whitelisted deposit wallet can add liquidity."],
          ["Deposits", "30 minutes before trading", "The public can add liquidity. Nobody can trade yet."],
          ["Trading", "0 to 10 minutes", "Swaps open at a 20% fee, which falls every minute."],
          ["Settled fee", "10 to 60 minutes", "The fee stays at 1%."],
          ["Withdrawals", "From 1 hour", "The public can withdraw liquidity and cancel limit orders."],
        ],
        actions: [["Whitelisted deposits", "11111"], ["Public deposits", "01111"], ["Public swaps", "00111"], ["Public withdrawals", "00001"]],
      },
      "Price Target": {
        stages: [
          ["Setup", "Before 12:00", "The team's deposit wallet adds the first liquidity."],
          ["Trading", "From 12:00, below 2x", "Everyone can swap. Public deposits wait for the price."],
          ["Target reached", "After a swap takes the price to 2x", "Deposits and withdrawals open, and stay open if the price falls back."],
        ],
        actions: [["Whitelisted deposits", "111"], ["Public swaps", "011"], ["Public deposits", "001"], ["Public withdrawals", "001"]],
      },
    },
    "alpha-vault": {
      "DAMM v2 Launch": {
        stages: [
          ["Deposits", "Jan 12, 16:00", "Supporters deposit. In a Pro Rata vault they can also withdraw."],
          ["Vault buys", "Jan 14, 15:00", "Deposits have closed. The vault buys when your team sends the purchase, before anyone else can trade."],
          ["Trading opens", "Jan 14, 16:00", "The public can trade. Quote the vault did not spend can be withdrawn."],
          ["Vesting", "Jan 14, 18:00", "Tokens unlock second by second until everything can be claimed on Jan 21."],
        ],
        actions: [["Deposit", "1000"], ["Vault swaps", "0100"], ["Withdraw Pro Rata excess", "0100"], ["Public swaps", "0011"], ["Withdraw all unspent quote", "0011"], ["Claim tokens", "0001"]],
      },
    },
    presale: {
      "Reaches the Minimum": {
        stages: [
          ["Not started", "Before the start time", "The sale is published. The creator can add buyers to an allowlist."],
          ["Ongoing", "Start to end time", "Buyers deposit until the end time or, in some sales, until the cap is full."],
          ["Completed", "At or above the minimum cap", "The creator is paid at once. Buyers claim tokens as they unlock."],
        ],
        actions: [["Deposit", "010"], ["Claim tokens", "001"], ["Creator withdraws the raise", "001"], ["Full refund", "000"]],
      },
      "Misses the Minimum": {
        stages: [
          ["Not started", "Before the start time", "The sale is published. The creator can add buyers to an allowlist."],
          ["Ongoing", "Start to end time", "Buyers deposit until the end time."],
          ["Failed", "Below the minimum cap", "Buyers take back the whole deposit and fee. The creator takes back the tokens."],
        ],
        actions: [["Deposit", "010"], ["Claim tokens", "000"], ["Creator withdraws the raise", "000"], ["Full refund", "001"]],
      },
    },
    dbc: {
      "Launch to Graduation": {
        stages: [
          ["Curve trading", "From pool creation", "Buyers and sellers trade on the curve, and the raise grows with every buy."],
          ["Curve complete", "At the raise target", "Curve trading stops. Surplus and the migration fee can be claimed."],
          ["Graduated", "After migration", "Trading continues in the DAMM v2 pool."],
        ],
        actions: [["Trade on the curve", "100"], ["Claim trading fees", "111"], ["Claim surplus and migration fee", "011"], ["Trade on DAMM v2", "001"], ["Claim leftover tokens", "001"]],
      },
    },
  };
  const plans = LAUNCHES[launch];
  const [plan, setPlan] = useState(Object.keys(plans)[0]);
  const { stages, actions } = plans[plan];
  const [stage, setStage] = useState(0);
  const at = Math.min(stage, stages.length - 1);
  const sweep = useSweep({ value: at, set: setStage, max: stages.length - 1, ms: 1600 });
  const columns = { gridTemplateColumns: `minmax(92px, 1.3fr) repeat(${stages.length}, minmax(0, 1fr))` };
  const open = actions.filter(([, marks]) => marks[at] === "1").map(([name]) => name);

  return panel(sweep.box, <>
    {head(Object.keys(plans).length > 1 ? tabs("Launch", Object.keys(plans), plan, (next) => { setPlan(next); sweep.hold(0); }) : title(plan), play(sweep))}
    <div aria-live="polite" className="chart-stage">
      <b>{stages[at][0]}</b><span className="chart-muted">{` ${stages[at][1]}`}</span>
      <div>{stages[at][2]}</div>
    </div>
    <div className="chart-stages" style={columns}>
      <span />
      {stages.map(([name], i) => (
        <button key={name} type="button" aria-label={name} aria-pressed={i === at} onClick={() => sweep.hold(i)}><span>{name}</span></button>
      ))}
    </div>
    <div role="img" aria-label={`${stages[at][0]}. Open now: ${open.join(", ") || "nothing"}.`} style={{ display: "grid", gap: 6, marginTop: 8 }}>
      {actions.map(([name, marks]) => (
        <div key={name} className="chart-stages" style={columns}>
          <span className={marks[at] === "1" ? "is-open" : ""}>{name}</span>
          {[...marks].map((mark, i) => <i key={i} className={mark === "1" ? (i === at ? "is-now" : "is-open") : ""} />)}
        </div>
      ))}
    </div>
    {note("A filled bar means the action is open at that stage.")}
  </>);
};
