// Shared parts of the interactive charts in this folder. Their styles are in /charts.css.
// Call them as functions, as in stats([...]), and not as JSX tags: Mintlify can move them below the code that uses them.

// The app's colors. Liquidity charts use the two token colors, as the app does: the quote token left of the price, the base token right of it.
export const TOKEN_X = "#5C3AD4";
export const TOKEN_Y = "#06AED4";
export const ORANGE = "#F76727";
export const VIOLET = "#8664FF";
export const CYAN = TOKEN_Y;
export const GRAY = "#6C6C89";
export const MUTED = "#9595B2";
export const TEXT = "#F9F9FB";

export const pct = (v, digits = 2) => `${v.toFixed(digits).replace(/\.?0+$/, "")}%`;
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
  <div role="img" aria-label={`${label}. ${items.map(([name, , text]) => `${name}: ${text}`).join(". ")}.`} style={{ margin: "16px 0" }}>
    <div className="chart-track">
      {items.map(([name, value, , color]) => value > 0 && <i key={name} style={{ width: `${(value / total) * 100}%`, minWidth: 3, background: color }} />)}
    </div>
    <div className="chart-rows">
      {items.map(([name, , text, color]) => <div key={name} className="chart-row"><span>{key(color)}{name}</span><b>{text}</b></div>)}
    </div>
  </div>
);

export const note = (text) => <div className="chart-note">{text}</div>;

// A plot in percent units. x and y are ticks of [position, text]. blocks are bars of { key, x, y, w, h, color }, drawn with the
// app's gap of one pixel. at draws a vertical line, and badge names it Pool Price, with the price if badge is a text. onMove gets how far across the pointer is, from 0 to 1.
export const plot = ({ label, height = 200, left = 44, x = [], y = [], at, badge, dot, blocks = [], onMove, children }) => {
  const follow = (e) => {
    const { left: from, width } = e.currentTarget.getBoundingClientRect();
    onMove(Math.min(1, Math.max(0, (e.clientX - from) / width)));
  };
  return (
    <div role="img" aria-label={label} className="chart-plot" style={{ height: height + (badge ? 38 : 0) }}>
      <div onPointerMove={onMove && follow} onPointerDown={onMove && follow} className="chart-area"
        style={{ left, top: badge ? 46 : 8, bottom: x.length ? 22 : 6, cursor: onMove ? "crosshair" : "default" }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {y.map(([v]) => <path key={v} d={`M0 ${v}H100`} stroke="#2A2A3C" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />)}
          {children}
        </svg>
        {blocks.map(({ key: id, x: from, y: top, w, h, color, radius = "4px 4px 0 0", opacity }) => (
          <i key={id} className="chart-block" style={{ left: `${from}%`, top: `${top}%`, width: `calc(${w}% - 1px)`, height: `calc(${h}% - 1px)`, background: color, borderRadius: radius, opacity }} />
        ))}
        {at !== undefined && <span className={badge ? "chart-line is-price" : "chart-line"} style={{ left: `${at}%` }} />}
        {badge && <span className="chart-badge" style={{ left: `${at}%`, transform: `translateX(-${at}%)` }}><span>Pool Price</span>{badge}</span>}
        {dot && <span className="chart-dot" style={{ left: `${dot[0]}%`, top: `${dot[1]}%`, background: dot[2] ?? ORANGE }} />}
        {y.map(([v, text]) => <span key={v} className="chart-axis" style={{ right: "calc(100% + 8px)", top: `${v}%`, transform: "translateY(-50%)" }}>{text}</span>)}
        {x.map(([v, text]) => <span key={v} className="chart-axis" style={{ left: `${v}%`, top: "calc(100% + 6px)", transform: v > 97 ? "translateX(-100%)" : v > 3 ? "translateX(-50%)" : "none" }}>{text}</span>)}
      </div>
    </div>
  );
};

// With fill, the area under the line gets a light tint. The path then has to start at the left edge.
export const line = (d, color = ORANGE, fill = false) => (
  <g key={color + d.length}>
    {fill && <path d={`${d}V100H0Z`} fill={color} fillOpacity="0.12" />}
    <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
  </g>
);
