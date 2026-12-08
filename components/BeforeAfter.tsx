"use client";
import { memo, useRef, useState } from "react";
import { business as b, DEMO_MODE } from "@/config/business";
import { gsap, useLazyInit, prefersReduced } from "@/lib/gsap";

const WALL = "color-mix(in srgb, var(--c-primary) 24%, var(--c-paper))";

function Scene({ id, after }: { id: string; after: boolean }) {
  if (id === "wall") {
    return after ? (
      <g>
        <rect width="600" height="400" fill={WALL} />
        <rect y="352" width="600" height="48" fill="#f7f1e4" />
        <rect y="346" width="600" height="8" fill="#e6dcc6" />
        {[96, 188, 280].map((y, i) => (
          <g key={y}>
            <rect x="90" y={y} width="420" height="12" rx="2" fill="var(--kraft-dark)" />
            <path d={`M130 ${y + 12} V${y + 36} M470 ${y + 12} V${y + 36}`} stroke="#4a4036" strokeWidth="5" />
            {i === 0 && <g><rect x="120" y={y - 46} width="18" height="46" fill="var(--c-accent)" /><rect x="140" y={y - 38} width="16" height="38" fill="var(--c-primary)" /><rect x="158" y={y - 42} width="20" height="42" fill="#f7f1e4" stroke="#4a4036" strokeWidth="2" /><circle cx="400" cy={y - 24} r="22" fill="#f7f1e4" stroke="#4a4036" strokeWidth="3" /></g>}
            {i === 1 && <g><path d={`M300 ${y} l6 -34 h32 l6 34 Z`} fill="var(--c-accent)" /><path d={`M322 ${y - 34} q-24 -26 -10 -48 M322 ${y - 34} q26 -22 14 -46`} stroke="#3c6e47" strokeWidth="5" fill="none" /></g>}
            {i === 2 && <g><rect x="150" y={y - 50} width="90" height="50" fill="#f7f1e4" stroke="#4a4036" strokeWidth="3" /><rect x="160" y={y - 40} width="70" height="30" fill="var(--c-primary)" /><rect x="360" y={y - 30} width="60" height="30" fill="var(--c-accent)" /></g>}
          </g>
        ))}
      </g>
    ) : (
      <g>
        <rect width="600" height="400" fill="#b8ac96" />
        <ellipse cx="120" cy="90" rx="90" ry="60" fill="#9d8f74" opacity=".5" />
        <ellipse cx="470" cy="260" rx="110" ry="50" fill="#a1937a" opacity=".45" />
        <path d="M380 30 l70 12 l-12 46 l-46 -10 Z" fill="#d9d1bf" stroke="#847859" strokeWidth="2" />
        <path d="M60 220 l50 -8 l10 36 l-52 8 Z" fill="#d9d1bf" stroke="#847859" strokeWidth="2" />
        <path d="M250 0 L264 60 L240 112 L260 176 L246 230" stroke="#645a44" strokeWidth="3" fill="none" />
        <rect y="352" width="600" height="48" fill="#8d8167" />
        <g transform="rotate(-6 100 190)">
          <rect x="100" y="188" width="380" height="12" rx="2" fill="#7a6648" />
          <path d="M140 200 V226" stroke="#4a4036" strokeWidth="5" />
        </g>
        <rect x="360" y="322" width="70" height="24" fill="var(--c-accent)" opacity=".8" transform="rotate(-12 395 334)" />
        {[[70, 120], [520, 90], [300, 300]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="#4a4036" />)}
      </g>
    );
  }
  // tap scene
  return after ? (
    <g>
      <rect width="600" height="400" fill="#f4eee0" />
      {[0, 1, 2, 3, 4, 5, 6].map((c) => [0, 1, 2, 3].map((r) => <rect key={`${c}${r}`} x={c * 90 - 20} y={r * 70 - 10} width="86" height="66" fill="#fbf8ef" stroke="#d8cfb9" strokeWidth="3" />))}
      <rect y="300" width="600" height="100" fill="var(--c-primary)" />
      <rect y="290" width="600" height="16" fill="#e8e1ce" />
      <path d="M0 288 H600" stroke="#fff" strokeWidth="5" />
      <path d="M300 290 V200 Q300 160 260 160 V190" stroke="#cdd5da" strokeWidth="18" strokeLinecap="round" fill="none" />
      <rect x="326" y="168" width="30" height="12" rx="4" fill="var(--c-accent)" />
      <path d="M200 90 l8 -22 l8 22 l22 8 l-22 8 l-8 22 l-8 -22 l-22 -8 Z" fill="#fff" opacity=".9" />
    </g>
  ) : (
    <g>
      <rect width="600" height="400" fill="#d9d0ba" />
      {[0, 1, 2, 3, 4, 5, 6].map((c) => [0, 1, 2, 3].map((r) => <rect key={`${c}${r}`} x={c * 90 - 20} y={r * 70 - 10} width="86" height="66" fill="#e4dcc7" stroke="#9b8f72" strokeWidth="3" />))}
      <path d="M380 20 L360 90 L392 130 L350 200 L376 270" stroke="#4a4036" strokeWidth="4" fill="none" />
      <ellipse cx="120" cy="120" rx="60" ry="40" fill="#8a7d60" opacity=".35" />
      <rect y="300" width="600" height="100" fill="#5d6b75" />
      <rect y="290" width="600" height="16" fill="#b9ae93" />
      <path d="M300 290 V200 Q300 160 260 160 V190" stroke="#9aa2a6" strokeWidth="18" strokeLinecap="round" fill="none" />
      {[[296, 240], [304, 260], [296, 276]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="4" fill="#e9efe9" />)}
      <path d="M260 214 q-8 20 0 28 q8 -8 0 -28" fill="var(--c-primary)" stroke="#2b3a45" strokeWidth="2" />
      <ellipse cx="260" cy="294" rx="34" ry="6" fill="var(--c-primary)" opacity=".5" />
    </g>
  );
}
const Memo = memo(Scene);

export function BeforeAfter() {
  const box = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLElement>(null);
  const pos = useRef(50);
  const [pair, setPair] = useState(0);
  const touched = useRef(false);

  const set = (v: number) => {
    pos.current = Math.min(100, Math.max(0, v));
    box.current?.style.setProperty("--pos", `${pos.current}%`);
    handle.current?.setAttribute("aria-valuenow", String(Math.round(pos.current)));
  };
  const fromEvent = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };

  useLazyInit(wrap, (el) => {
    if (prefersReduced()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || touched.current) return;
        io.disconnect();
        const o = { v: 50 };
        gsap.timeline({ delay: 0.4 })
          .to(o, { v: 22, duration: 0.9, ease: "power2.inOut", onUpdate: () => !touched.current && set(o.v) })
          .to(o, { v: 78, duration: 1.2, ease: "power2.inOut", onUpdate: () => !touched.current && set(o.v) })
          .to(o, { v: 50, duration: 0.8, ease: "power2.inOut", onUpdate: () => !touched.current && set(o.v) });
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  });

  const cur = b.beforeAfter[pair];
  return (
    <section id="results" ref={wrap} className="relative bg-paper px-4 py-16 md:px-8 md:py-24" aria-labelledby="ba-title">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:text-xs">03 / Before &amp; after</p>
        <div className="mt-1 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="ba-title" className="text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">Drag it. <span className="text-accent-deep">See the difference.</span></h2>
          <div role="tablist" aria-label="Choose a job" className="flex gap-2">
            {b.beforeAfter.map((p, i) => (
              <button key={p.id} role="tab" aria-selected={i === pair} onClick={() => { setPair(i); set(50); }} className={`rounded-full border-2 border-ink px-3.5 py-2 font-mono text-xs font-bold ${i === pair ? "bg-ink text-paper" : "bg-paper"}`}>
                {p.title.split("→")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={box}
          className="relative mt-6 aspect-[3/2] w-full select-none overflow-hidden rounded-xl border-[3px] border-ink shadow-[0_8px_0_var(--c-ink)] md:aspect-[2/1]"
          style={{ "--pos": "50%", touchAction: "pan-y" } as React.CSSProperties}
          data-cursor="hammer"
          onPointerDown={(e) => { touched.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); fromEvent(e); }}
          onPointerMove={(e) => { if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) fromEvent(e); }}
        >
          <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
            <Memo id={cur.id} after />
          </svg>
          <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }} aria-hidden="true" focusable="false">
            <Memo id={cur.id} after={false} />
          </svg>
          <span className="pointer-events-none absolute left-3 top-3 rounded bg-ink px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper">Before</span>
          <span className="pointer-events-none absolute right-3 top-3 rounded bg-accent px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">After</span>
          {DEMO_MODE && <span className="pointer-events-none absolute bottom-3 left-3 rounded bg-paper/90 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">Sample photo (illustrated placeholder)</span>}

          <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-paper shadow-[0_0_0_2px_var(--c-ink)]" style={{ left: "var(--pos)" }} />
          <div
            ref={handle}
            role="slider"
            tabIndex={0}
            aria-label="Before and after divider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
            aria-valuetext="Showing before and after"
            onKeyDown={(e) => {
              const k: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 };
              if (e.key in k) { e.preventDefault(); touched.current = true; set(pos.current + k[e.key]); }
              if (e.key === "Home") { e.preventDefault(); set(0); }
              if (e.key === "End") { e.preventDefault(); set(100); }
            }}
            className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border-[3px] border-ink bg-accent shadow-[0_4px_0_var(--c-ink)]"
            style={{ left: "var(--pos)" }}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="var(--c-ink)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
          </div>
        </div>
        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-muted">{cur.title}. {cur.caption}</p>
      </div>
    </section>
  );
}
