import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

type Stage = { name: string; num: string; img: string; facts: [string, string][] };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function PortalHero({ stages, book, map, eyebrow }: { stages: Stage[]; book: string; map: string; eyebrow: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portalRef = useRef<HTMLButtonElement>(null);
  const imgs = useRef<HTMLImageElement[]>([]);
  const st = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, e: 0, s: 0, busy: false });
  const [cur, setCur] = useState(0);
  const [reveal, setReveal] = useState(0);
  const curRef = useRef(0);
  const next = (cur + 1) % stages.length;
  const nextRef = useRef(next);
  nextRef.current = next;
  curRef.current = cur;

  const anim = (set: (v: number) => void, ms: number) =>
    new Promise<void>((res) => {
      const t0 = performance.now();
      const f = (n: number) => {
        const t = Math.min(1, (n - t0) / ms);
        set(ease(t));
        t < 1 ? requestAnimationFrame(f) : res();
      };
      requestAnimationFrame(f);
    });

  useEffect(() => {
    imgs.current = stages.map((s) => { const i = new Image(); i.src = s.img; return i; });
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0, last = performance.now();
    const resize = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      c.width = innerWidth * d; c.height = innerHeight * d;
      c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px";
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const cover = (m: HTMLImageElement) => {
      if (!m.naturalWidth) return;
      const sc = Math.max(innerWidth / m.naturalWidth, innerHeight / m.naturalHeight);
      const w = m.naturalWidth * sc, h = m.naturalHeight * sc;
      ctx.drawImage(m, (innerWidth - w) / 2, (innerHeight - h) / 2, w, h);
    };
    const draw = (n: number) => {
      const dt = Math.min(40, n - last); last = n;
      const s = st.current;
      s.rx += (s.tx - s.rx) * Math.min(1, dt * 0.009);
      s.ry += (s.ty - s.ry) * Math.min(1, dt * 0.009);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const el = portalRef.current;
      if (el) {
        const r0 = el.getBoundingClientRect(), e = s.e;
        const cr = c.getBoundingClientRect();
        const rcx = r0.left - cr.left + r0.width / 2, rcy = r0.top - cr.top + r0.height / 2;
        const cx = rcx + (innerWidth / 2 - rcx) * e, cy = rcy + (innerHeight / 2 - rcy) * e;
        const sc = e ? 1 : s.s;
        const w = (r0.width + (innerWidth - r0.width) * e) * sc;
        const h = (r0.height + (innerHeight - r0.height) * e) * sc;
        const r = Math.min(90 * (1 - e) * sc, w / 2, h / 2);
        const ax = (s.rx * (1 - e) * Math.PI) / 180, ay = (s.ry * (1 - e) * Math.PI) / 180;
        if (w > 1 && h > 1) {
          const corners: [number, number, number][] = [[w / 2 - r, -h / 2 + r, -Math.PI / 2], [w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI]];
          ctx.save(); ctx.beginPath();
          let first = true;
          for (const [ox, oy, a0] of corners) for (let i = 0; i <= 10; i++) {
            const a = a0 + (i / 10) * (Math.PI / 2);
            const x = ox + Math.cos(a) * r, y = oy + Math.sin(a) * r;
            const z = x * Math.sin(ay) - y * Math.sin(ax), p = 850 / (850 + z);
            const X = cx + x * Math.cos(ay) * p, Y = cy + y * Math.cos(ax) * p;
            first ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); first = false;
          }
          ctx.closePath(); ctx.clip();
          const m = imgs.current[nextRef.current];
          if (m) cover(m);
          ctx.restore();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    const move = (ev: PointerEvent) => {
      if (st.current.busy) return;
      st.current.ty = (ev.clientX / innerWidth - 0.5) * 37.4;
      st.current.tx = (ev.clientY / innerHeight - 0.5) * -33;
    };
    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(draw);
    anim((v) => (st.current.s = v), 1050).then(() => setReveal((r) => r + 1));
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const travel = async () => {
    const s = st.current;
    if (s.busy) return;
    s.busy = true; s.tx = 0; s.ty = 0;
    setReveal(-1);
    await anim((v) => (s.e = v), 1100);
    setCur(nextRef.current);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    s.e = 0; s.s = 0;
    await anim((v) => (s.s = v), 1050);
    setReveal((r) => Math.abs(r) + 1);
    s.busy = false;
  };

  const stage = stages[cur]!;
  const nextStage = stages[next]!;
  const shown = reveal > 0;
  return (
    <section className="ph relative h-[calc(100svh-73px)] min-h-[560px] overflow-hidden bg-foreground text-background">
      <img src={stage.img} alt={stage.name} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-transparent to-foreground/85" />
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[3]" style={{ position: "absolute" }} aria-hidden />
      <p className="absolute left-1/2 top-6 z-[4] -translate-x-1/2 ed-label text-background/90">{eyebrow}</p>
      <aside className="absolute left-6 top-1/2 z-[4] hidden -translate-y-1/2 flex-col gap-2 md:flex">
        {stages.map((s, i) => (
          <span key={s.num} className={`flex items-center gap-2 text-sm transition-all ${i === cur ? "text-base font-bold" : "opacity-70"}`}>
            {i === cur && <span className="h-3 w-3 rounded-full bg-background" />}{s.name}
          </span>
        ))}
      </aside>
      <div className="absolute left-1/2 top-[44%] z-[4] w-[min(300px,62vw)] -translate-x-1/2 -translate-y-1/2">
        <div className={`mb-3 flex justify-between text-sm transition-all duration-700 ${shown ? "opacity-100" : "translate-y-4 opacity-0 blur-sm"}`}>
          <span>Next:</span><span>{nextStage.num} <strong className="ml-1">{nextStage.name}</strong></span>
        </div>
        <button ref={portalRef} type="button" onClick={travel} aria-label={`Go to ${nextStage.name}`} className="block aspect-[320/350] w-full cursor-pointer rounded-[90px] bg-transparent" />
      </div>
      <div className={`absolute inset-x-5 bottom-24 z-[4] flex flex-col gap-6 transition-all duration-700 md:inset-x-10 md:flex-row md:items-end md:justify-between ${shown ? "opacity-100" : "translate-y-6 opacity-0 blur-md"}`}>
        <h1 className="ed-display text-[16vw] leading-[0.8] md:text-[10vw]">{stage.name}</h1>
        <dl className="w-full text-sm md:w-[min(420px,36vw)]">
          {stage.facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[110px_1fr] gap-4 border-b border-background/40 py-2 last:border-0">
              <dt className="font-bold">{k}</dt><dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="absolute inset-x-0 bottom-6 z-[5] flex flex-wrap justify-center gap-3">
        <Link to="/book" className="ed-btn ed-btn-solid">{book} →</Link>
        <Link to="/location" className="ed-btn">● {map}</Link>
      </div>
    </section>
  );
}
