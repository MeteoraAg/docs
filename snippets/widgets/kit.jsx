// Shared parts of the interactive charts in this folder. Their styles are in /charts.css.
// Call them as functions, as in stats([...]), and not as JSX tags: Mintlify can move them below the code that uses them.

// The app's colors. Liquidity charts use the two token colors, as the app does: the quote token left of the price, the base token right of it.
export const TOKEN_X = "#5C3AD4";
export const TOKEN_Y = "#06AED4";
// The line of the app's fee charts
export const FEE = "#6E45FF";
export const ORANGE = "#F76727";
export const VIOLET = "#8664FF";
export const CYAN = TOKEN_Y;
export const GRAY = "#6C6C89";
export const MUTED = "#9595B2";
export const TEXT = "#F9F9FB";

export const pct = (v, digits = 2) => `${v.toFixed(digits).replace(/\.?0+$/, "")}%`;
export const usd = (v, digits = 3) => `$${v.toLocaleString("en-US", { notation: "compact", minimumSignificantDigits: digits, maximumSignificantDigits: 3 })}`;
export const num = (v, digits = 2) => v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });

// Moves a value from min to rest the first time the chart is on screen, and from min to max when a reader presses Play.
export const useSweep = ({ value, set, min = 0, max, rest = max, step = 1, ms = 60 }) => {
  const box = useRef(null);
  const [goal, setGoal] = useState(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      set(min);
      setGoal(rest);
    }, { threshold: 0.35 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);
  useEffect(() => {
    if (goal === null) return;
    if (value >= goal) {
      setGoal(null);
      return;
    }
    const timer = setTimeout(() => set(Math.min(goal, value + step)), ms);
    return () => clearTimeout(timer);
  }, [goal, value]);
  return {
    box,
    playing: goal !== null,
    hold: (next) => {
      setGoal(null);
      set(next);
    },
    toggle: () => {
      if (goal !== null) return setGoal(null);
      if (value >= max) set(min);
      setGoal(max);
    },
  };
};

// Loads figures when the page opens. A request is a URL, or [url, body] to send JSON. read turns the answers into what the chart draws, and throws when a figure is missing.
export const useApi = (requests, read) => {
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const stop = new AbortController();
    setState({});
    Promise.all(requests.map(async (request) => {
      const [url, body] = [request].flat();
      const post = body && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
      const answer = await fetch(url, { signal: stop.signal, ...post });
      if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
      return answer.json();
    }))
      .then((answers) => setState({ data: read(answers) }))
      .catch(() => !stop.signal.aborted && setState({ failed: true }));
    return () => stop.abort();
  }, [attempt]);
  return { ...state, retry: () => setAttempt(attempt + 1) };
};

export const panel = (box, children) => <div ref={box} className="not-prose chart">{children}</div>;

export const title = (text) => <span className="chart-title">{text}</span>;

export const head = (left, right) => (
  <div className="chart-head">
    <div>{left}</div>
    <div>{right}</div>
  </div>
);

export const tabs = (label, options, value, onChange, icon) => (
  <div key={label} role="group" aria-label={label} className="chart-tabs" style={{ "--count": options.length, "--index": options.indexOf(value) }}>
    {options.map((name) => (
      <button key={name} type="button" aria-pressed={value === name} onClick={() => onChange(name)}>
        {icon && icon(name, value === name)}{name}
      </button>
    ))}
  </div>
);

// Each liquidity shape as the seven bars of its icon in the app
const SHAPES = { Spot: [12, 12, 12, 12, 12, 12, 12], Curve: [5, 8, 10, 12, 10, 8, 5], "Bid Ask": [12, 8, 5, 3, 5, 8, 12], "Bid-Ask": [12, 8, 5, 3, 5, 8, 12], Wave: [12, 8.3, 6.56, 6.56, 6.56, 8.3, 12] };

export const shapeIcon = (name, on) => (
  <svg aria-hidden="true" width="24" height="12" viewBox="0 0 24 12">
    {SHAPES[name].map((tall, i) => (
      <rect key={i} x={i * 3.614} y={12 - tall} width="2.317" height={tall} rx="1.159" fill={on ? (i < 4 ? TOKEN_Y : TOKEN_X) : "#434562"} />
    ))}
  </svg>
);

export const play = ({ playing, toggle }) => (
  <button key="play" type="button" onClick={toggle} className="chart-play">
    <svg aria-hidden="true" viewBox="0 0 10 10" width="9" height="9"><path d={playing ? "M1 0H4V10H1ZM6 0H9V10H6Z" : "M1 0L10 5L1 10Z"} fill="currentColor" /></svg>
    {playing ? "Pause" : "Play"}
  </button>
);

const key = (color) => <span className="chart-key" style={{ background: color }} />;

// The base token comes first, as in the app.
export const legend = (items) => items.map(([color, text]) => <span key={text} className="chart-legend">{key(color)}{text}</span>);

export const grid = (min, children) => <div className="chart-grid" style={{ "--min": `${min}px` }}>{children}</div>;

export const stats = (items, min = 130) => (
  <div className="chart-grid chart-stats" style={{ "--min": `${min}px` }}>
    {items.map(([label, value, color]) => <div key={label}><span>{label}</span><b style={{ color }}>{value}</b></div>)}
  </div>
);

export const slider = (label, value, shown, { min = 0, max, step = 1 }, onChange) => (
  <label key={label} className="chart-slider">
    <span>{label}<b>{shown}</b></span>
    <input type="range" aria-label={label} aria-valuetext={shown} min={min} max={max} step={step} value={value}
      onChange={(e) => onChange(Number(e.target.value))} style={{ "--at": max > min ? (value - min) / (max - min) : 0 }} />
  </label>
);

// One bar divided between the items, with a row for each: [name, value, text at the end, color]
export const split = (label, items, total) => (
  <div role="img" aria-label={`${label}. ${items.map(([name, , text]) => `${name}: ${text}`).join(". ")}.`} className="chart-split">
    <div className="chart-track">
      {items.map(([name, value, , color]) => value > 0 && <i key={name} style={{ width: `${(value / total) * 100}%`, minWidth: 3, background: color }} />)}
    </div>
    <div className="chart-rows">
      {items.map(([name, , text, color]) => <div key={name} className="chart-row"><span>{key(color)}{name}</span><b>{text}</b></div>)}
    </div>
  </div>
);

// What a chart shows in place of numbers that are still loading or did not load
export const pending = ({ failed, retry }, height) => (
  <div role="status" className={failed ? "chart-pending" : "chart-pending is-loading"} style={{ minHeight: height }}>
    {failed ? <>The numbers did not load.<button type="button" onClick={retry} className="chart-play">Try Again</button></> : "Loading"}
  </div>
);

export const note = (text) => <div className="chart-note">{text}</div>;

// A plot in percent units. look picks the app's chart: "bars" for DLMM bins, "squares" for DLMM Pro, "range" for a DAMM v2 price range,
// "fee" for a fee schedule and "curve" for everything else.
// x and y are ticks of [position, text]. at is where the price line goes, name and badge are the two lines of its label. dot is [x, y, text].
// ends are named lines of [position, name, value]. blocks are bars of { key, x, y, w, h, color }. onMove gets how far across the pointer is, from 0 to 1.
// handle is the app's price handle: { label, shown, from, to, min, max, step, value, onChange }, where from and to are its limits in percent.
export const plot = ({ label, look = "curve", height = 200, left = 44, x = [], y = [], at, name = "Pool Price", badge, solid, ends = [], dot, blocks = [], outlines = [], handle, onMove, children }) => {
  const follow = (e) => {
    const { left: from, width } = e.currentTarget.getBoundingClientRect();
    onMove(Math.min(1, Math.max(0, (e.clientX - from) / width)));
  };
  const lines = look === "curve" || look === "fee";
  const under = handle ? 40 : x.length ? 24 : 6;
  return (
    <div className={`chart-plot is-${look}`} style={{ height: height + (badge ? 40 : 0) + (handle ? 16 : 0) }}>
      <div role="img" aria-label={label} onPointerMove={onMove && follow} onPointerDown={onMove && follow} className="chart-area"
        style={{ left: lines ? left : 4, right: lines ? 14 : 4, top: badge ? 44 : 8, bottom: under, cursor: onMove ? "crosshair" : "default" }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {look === "curve" && y.map(([v]) => <path key={v} d={`M0 ${v}H100`} stroke="#FFFFFF" strokeOpacity="0.06" vectorEffect="non-scaling-stroke" />)}
          {children}
        </svg>
        {blocks.map(({ key: id, x: from, y: top, w, h, color, radius, opacity }) => (
          <i key={id} className="chart-block" style={{ left: `${from}%`, top: `${top}%`, width: `calc(${w}% - 1px)`, height: `calc(${h}% - 1px)`, background: color, borderRadius: radius, opacity }} />
        ))}
        {outlines.map(({ key: id, x: from, y: top, w, h, on }) => (
          <i key={id} className={on ? "chart-outline is-on" : "chart-outline"} style={{ left: `${from}%`, top: `${top}%`, width: `calc(${w}% - 1px)`, height: `calc(${h}% - 1px)` }} />
        ))}
        {ends.map(([v, text, value]) => (
          <span key={text} className="chart-end" style={{ left: `${v}%` }}><span style={{ transform: `translateX(-${v}%)` }}>{text}<br />{value}</span></span>
        ))}
        {at !== undefined && <span className={solid ? "chart-line is-solid" : "chart-line"} style={{ left: `${at}%` }} />}
        {badge && <span className="chart-badge" style={{ left: `${at}%`, transform: `translateX(-${at}%)` }}><span>{name}</span>{badge}</span>}
        {dot && <span className="chart-dot" style={{ left: `${dot[0]}%`, top: `${dot[1]}%` }} />}
        {dot && dot[2] && <span className="chart-pill" style={{ left: `${dot[0]}%`, top: `${dot[1]}%`, transform: `translate(${dot[0] > 50 ? "calc(-100% - 4px)" : dot[1] < 12 ? "12px" : "4px"}, ${dot[1] < 12 ? "-22px" : "-30px"})` }}>{dot[2]}</span>}
        {look === "fee" && <span className="chart-live">Current fee</span>}
        {y.map(([v, text]) => <span key={v} className="chart-axis" style={{ right: "calc(100% + 8px)", top: `${v}%`, transform: "translateY(-50%)" }}>{text}</span>)}
        {x.map(([v, text]) => <span key={v} className="chart-axis" style={{ left: `${v}%`, top: `calc(100% + ${under - 18}px)`, transform: v > 97 ? "translateX(-100%)" : v > 3 ? "translateX(-50%)" : "none" }}>{text}</span>)}
      </div>
      {handle && (
        <div className="chart-rail">
          <input type="range" aria-label={handle.label} aria-valuetext={handle.shown} min={handle.min} max={handle.max} step={handle.step} value={handle.value} onChange={(e) => handle.onChange(Number(e.target.value))}
            style={{ marginLeft: `calc(${handle.from ?? 0}% - var(--grip) / 2)`, width: `calc(${(handle.to ?? 100) - (handle.from ?? 0)}% + var(--grip))` }} />
        </div>
      )}
    </div>
  );
};

// Columns of squares between two x positions, as DLMM Pro draws liquidity. heights are the filled rows of each column and at is the price line.
export const squares = (heights, rows, at, from = 0, to = 100) => {
  const w = (to - from) / heights.length;
  return heights.flatMap((tall, i) => {
    const x = from + i * w;
    const passed = Math.min(1, Math.max(0, (at - x) / w)) * 100;
    const color = passed === 0 ? TOKEN_X : passed === 100 ? TOKEN_Y : `linear-gradient(to right, ${TOKEN_Y} ${passed}%, ${TOKEN_X} 0)`;
    return Array.from({ length: tall }, (_, row) => ({ key: `${i}-${row}`, x, y: 100 - ((row + 1) / rows) * 100, w, h: 100 / rows, color }));
  });
};

// A line through [x, y] points between two x positions. Each level holds until the next point.
export const steps = (points, from, to) => {
  const start = points.filter(([x]) => x <= from).pop() ?? points[0];
  return points.filter(([x]) => x > from && x <= to).reduce((d, [x, y]) => `${d}H${x}V${y}`, `M${from} ${start[1]}`) + `H${to}`;
};

const stroke = (d, color, more) => <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" {...more} />;

export const line = (d, color) => stroke(d, color);

// The part of a curve that is behind the marker, and the part still ahead. The first path has to start at the left edge.
export const curve = (done, ahead) => (
  <>
    <path d={`${done}V100H0Z`} fill={ORANGE} fillOpacity="0.1" />
    {stroke(ahead, "#434360", { strokeWidth: 1.5, strokeDasharray: "4 4" })}
    {stroke(done, ORANGE)}
  </>
);

// A fee schedule. The path has to start at the left edge.
export const schedule = (d) => (
  <>
    <defs>
      <linearGradient id="chart-fee" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
        <stop offset="0" stopColor={FEE} stopOpacity="0.35" />
        <stop offset="0.6" stopColor={FEE} stopOpacity="0.08" />
        <stop offset="1" stopColor={FEE} stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={`${d}V100H0Z`} fill="url(#chart-fee)" />
    {stroke(d, FEE)}
  </>
);
