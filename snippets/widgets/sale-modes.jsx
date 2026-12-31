import { GRAY, ORANGE, grid, head, legend, note, num, panel, play, slider, stats, tabs, useSweep } from "/snippets/widgets/kit.jsx";

// The same three buyers in each presale mode: 800,000 tokens, a 30,000 to 100,000 USDC raise and a 0.125 USDC fixed price.
export const SaleModes = () => {
  const [mode, setMode] = useState("Pro Rata");
  const [demand, setDemand] = useState(160);
  const sweep = useSweep({ value: demand, set: setDemand, max: 200, rest: 160, step: 2, ms: 30 });

  const wanted = [["Ana", 0.125], ["Ben", 0.375], ["Cleo", 0.5]].map(([name, share]) => [name, demand * 1000 * share]);
  let room = 100000;
  const deposits = wanted.map(([name, want]) => {
    // Fixed Price and FCFS stop at the cap, so the order of arrival matters
    const paid = mode === "Pro Rata" ? want : Math.min(want, room);
    room -= paid;
    return { name, want, paid };
  });
  const total = deposits.reduce((sum, { paid }) => sum + paid, 0);
  const raised = Math.min(total, 100000);
  const failed = total < 30000;
  const price = failed ? 0 : mode === "Fixed Price" ? 0.125 : raised / 800000;
  const buyers = deposits.map((d) => {
    const kept = failed ? 0 : (d.paid * raised) / total;
    return { ...d, kept, back: d.paid - kept, tokens: failed ? 0 : kept / price };
  });
  const sold = buyers.reduce((sum, { tokens }) => sum + tokens, 0);
  const usdc = (v) => `${num(v, 0)} USDC`;

  return panel(sweep.box, <>
    {head(tabs("Sale mode", ["Fixed Price", "FCFS", "Pro Rata"], mode, setMode), <>{legend([[ORANGE, "Kept by the sale"], [GRAY, "Returned"]])}{play(sweep)}</>)}
    {stats([
      ["Raised", failed ? "Sale fails" : usdc(raised)],
      ["Price per token", failed ? "None" : `${num(price, 4).replace(/0+$/, "")} USDC`],
      ["Tokens sold", num(sold, 0)],
    ])}
    <div role="img" aria-label={buyers.map((b) => `${b.name} deposits ${usdc(b.paid)}, receives ${num(b.tokens, 0)} tokens and gets back ${usdc(b.back)}`).join(". ")} style={{ display: "grid", gap: 14, margin: "16px 0" }}>
      {buyers.map(({ name, want, paid, kept, back, tokens }) => (
        <div key={name}>
          <div className="chart-row">
            <span><b>{name}</b>{` wants to deposit ${usdc(want)}`}</span>
            <b>{`${num(tokens, 0)} tokens`}</b>
          </div>
          <div className="chart-track" style={{ marginTop: 6 }}>
            <i style={{ width: `${kept / 1000}%`, background: ORANGE }} />
            <i style={{ width: `${back / 1000}%`, background: GRAY }} />
          </div>
          <div className="chart-muted" style={{ fontSize: 12, marginTop: 4 }}>
            {paid < want ? `Only ${usdc(paid)} still fits under the maximum cap.` : back ? `${usdc(kept)} spent, ${usdc(back)} returned.` : `${usdc(kept)} spent.`}
          </div>
        </div>
      ))}
    </div>
    {grid(220, slider("Total Demand", demand, usdc(demand * 1000), { max: 200, step: 2 }, sweep.hold))}
    {note("The minimum cap is 30,000 USDC and the maximum cap 100,000. Ana arrives first and Cleo last. The 1% deposit fee comes on top and is left out here.")}
  </>);
};
