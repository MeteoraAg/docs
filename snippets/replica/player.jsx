// Plays an animated replica of the app. Each file next to this one holds the scenes for one part of the app.
//
// A scene is { label, initial, steps, render }. Each step has a title, a caption and actions, and an action can:
//   cam    zoom to the element with that data-r, or "all" for the whole screen
//   to     move the cursor to the element with that data-r, and the camera too when it is off screen
//   click  press the cursor
//   drag   move the pressed cursor sideways by this many pixels
//   set    merge values into the scene state
//   type   [key, text] type text into a state value
//   wait   milliseconds to hold afterwards

// The stage is the app at 1440 by 900.
const W = 1440;
const H = 900;

// The state a step starts from, so a reader can jump to any step.
export const stateBefore = (scene, step) =>
  scene.steps.slice(0, step).flatMap((s) => s.actions).reduce(
    (state, { set, type }) => ({ ...state, ...set, ...(type ? { [type[0]]: type[1] } : {}) }),
    scene.initial,
  );

export const Replica = ({ scene }) => {
  const view = useRef(null);
  const stage = useRef(null);
  const run = useRef({ id: 0, playing: false, visible: false });
  const [state, setState] = useState(scene.initial);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(false);
  const [cam, setCam] = useState({ id: "all" });
  const [box, setBox] = useState({ k: 0.5, x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: W * 0.62, y: H * 0.7, down: false });

  // An element's place on the unscaled stage, whatever the camera is doing.
  const place = (id) => {
    const el = stage.current?.querySelector(`[data-r="${id}"]`);
    if (!el) return null;
    const outer = stage.current.getBoundingClientRect();
    const inner = el.getBoundingClientRect();
    const k = outer.width / W;
    return { x: (inner.left - outer.left) / k, y: (inner.top - outer.top) / k, w: inner.width / k, h: inner.height / k };
  };

  const inView = (target) => {
    const outer = view.current.getBoundingClientRect();
    const inner = stage.current.getBoundingClientRect();
    const k = inner.width / W;
    const x = inner.left - outer.left + (target.x + target.w / 2) * k;
    const y = inner.top - outer.top + (target.y + target.h / 2) * k;
    return x > 16 && x < outer.width - 16 && y > 16 && y < outer.height - 16;
  };

  // Zooms to fit the element, unless a zoom is given.
  const frame = ({ id, zoom }) => {
    const { clientWidth: vw, clientHeight: vh } = view.current;
    const fit = Math.max(vw / W, vh / H);
    const target = id === "all" ? null : place(id);
    const k = zoom ?? (target ? Math.max(fit, Math.min(1.3, vw / (target.w + 48), vh / (target.h + 40))) : fit);
    const center = target ? { x: target.x + target.w / 2, y: target.y + target.h / 2 } : { x: W / 2, y: H / 2 };
    const clamp = (value, size, view) => Math.min(0, Math.max(view - size * k, value));
    setBox({ k, x: clamp(vw / 2 - center.x * k, W, vw), y: clamp(vh / 2 - center.y * k, H, vh) });
  };

  useEffect(() => {
    frame(cam);
    const observer = new ResizeObserver(() => frame(cam));
    observer.observe(view.current);
    return () => observer.disconnect();
  }, [cam]);

  const play = async (from) => {
    const id = ++run.current.id;
    const alive = () => run.current.id === id;
    const sleep = async (ms) => {
      for (let left = ms; left > 0 && alive(); ) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        if (run.current.playing && run.current.visible) left -= 50;
      }
    };
    for (let i = from; alive(); i = (i + 1) % scene.steps.length) {
      setStep(i);
      setState(stateBefore(scene, i));
      await sleep(60);
      for (const action of scene.steps[i].actions) {
        if (!alive()) return;
        const target = action.to && place(action.to);
        const next = action.cam ? { id: action.cam } : target && !inView(target) && { id: action.to, zoom: stage.current.getBoundingClientRect().width / W };
        if (next) {
          setCam(next);
          frame(next);
          await sleep(950);
        }
        if (action.to) {
          if (target) setCursor({ x: target.x + target.w * 0.5, y: target.y + target.h * 0.5, down: false });
          await sleep(700);
        }
        if (action.click) {
          setCursor((c) => ({ ...c, down: true }));
          await sleep(170);
          setCursor((c) => ({ ...c, x: c.x + (action.drag ?? 0), down: Boolean(action.drag) }));
        }
        if (!alive()) return;
        if (action.set) {
          setState((s) => ({ ...s, ...action.set }));
          await sleep(action.drag ? 700 : 50);
        }
        if (action.drag) setCursor((c) => ({ ...c, down: false }));
        if (action.type) {
          const [key, text] = action.type;
          for (let n = 1; n <= text.length && alive(); n++) {
            setState((s) => ({ ...s, [key]: text.slice(0, n) }));
            await sleep(110);
          }
        }
        await sleep(action.wait ?? 0);
      }
      await sleep(900);
    }
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    setPlaying(!reduced);
    run.current.playing = !reduced;
    if (!reduced) play(0);
    const observer = new IntersectionObserver(([entry]) => (run.current.visible = entry.isIntersecting), { threshold: 0.35 });
    observer.observe(view.current);
    return () => {
      run.current.id++;
      observer.disconnect();
    };
  }, []);

  const toggle = () => {
    const next = !playing;
    run.current.playing = next;
    setPlaying(next);
    if (next && still) {
      setStill(false);
      play(step);
    }
  };

  const jump = (i) => {
    if (still) {
      // Without motion, a step shows its result.
      setStep(i);
      setState(stateBefore(scene, i + 1));
      setCam({ id: "all" });
      return;
    }
    run.current.playing = true;
    setPlaying(true);
    play(i);
  };

  return (
    <figure className={`replica not-prose ${still ? "replica-still" : ""}`} aria-label={`${scene.label}, on sample data`}>
      <div className="replica-view" ref={view} aria-hidden="true">
        <div className="replica-stage" ref={stage} style={{ width: W, height: H, transform: `translate(${box.x}px, ${box.y}px) scale(${box.k})` }}>
          {scene.render(state)}
          {!still && <span className={`replica-cursor ${cursor.down ? "is-down" : ""}`} style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.down ? 0.8 : 1})` }} />}
        </div>
      </div>
      <div className="replica-bar">
        {scene.steps.map(({ title }, i) => (
          <button key={title} type="button" className={`replica-chip ${i === step ? "is-on" : ""}`} aria-pressed={i === step} onClick={() => jump(i)}><b>{i + 1}</b>{title}</button>
        ))}
      </div>
      <figcaption className="replica-foot">
        <span className="replica-caption">{scene.steps[step].caption}</span>
        <button type="button" className="replica-play" onClick={toggle}>{playing ? "Pause" : "Play"}</button>
      </figcaption>
    </figure>
  );
};
