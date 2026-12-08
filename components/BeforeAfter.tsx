"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { business as b, DEMO_MODE } from "@/config/business";
import { gsap, useLazyInit, prefersReduced } from "@/lib/gsap";

/** Real-photo before/after comparison. Drag, tap or use arrow keys. */
export function BeforeAfter({ compact = false }: { compact?: boolean }) {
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
        const upd = () => !touched.current && set(o.v);
        gsap.timeline({ delay: 0.5 })
          .to(o, { v: 18, duration: 0.9, ease: "power2.inOut", onUpdate: upd })
          .to(o, { v: 82, duration: 1.3, ease: "power2.inOut", onUpdate: upd })
          .to(o, { v: 50, duration: 0.8, ease: "power2.inOut", onUpdate: upd });
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  });

  const cur = b.beforeAfter[pair];
  return (
    <section ref={wrap} className="relative">
      <div role="tablist" aria-label="Choose a job" className="mb-4 flex flex-wrap gap-2">
        {b.beforeAfter.map((p, i) => (
          <button key={p.id} role="tab" aria-selected={i === pair} onClick={() => { setPair(i); set(50); }} className={`rounded-full border-2 px-4 py-2 font-mono text-xs font-bold transition ${i === pair ? "border-accent bg-accent text-ink" : "border-current opacity-80 hover:opacity-100"}`}>
            {p.title.split("→")[0].trim()}
          </button>
        ))}
      </div>

      <div
        ref={box}
        className={`relative w-full select-none overflow-hidden rounded-2xl border border-current/20 shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)] ${compact ? "aspect-[3/2]" : "aspect-[3/2] md:aspect-[16/9]"}`}
        style={{ "--pos": "50%", touchAction: "pan-y" } as React.CSSProperties}
        data-cursor="hammer"
        onPointerDown={(e) => { touched.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromEvent(e); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) fromEvent(e); }}
      >
        <Image key={`a-${cur.id}`} src={cur.after} alt={`After: ${cur.alt}`} fill sizes="(min-width:1280px) 1100px, 100vw" className="pointer-events-none object-cover" priority={pair === 0} draggable={false} />
        <div className="pointer-events-none absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}>
          <Image key={`b-${cur.id}`} src={cur.before} alt={`Before: ${cur.alt}`} fill sizes="(min-width:1280px) 1100px, 100vw" className="object-cover" draggable={false} />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper backdrop-blur">Before</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">After</span>
        {DEMO_MODE && <span className="pointer-events-none absolute bottom-3 left-3 max-w-[80%] rounded bg-ink/80 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-paper backdrop-blur">Sample stock photos, not our own jobs.</span>}

        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(0,0,0,.6)]" style={{ left: "var(--pos)" }} />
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
          className="absolute top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border-2 border-white bg-accent shadow-[0_10px_30px_rgba(0,0,0,.5)] transition-transform hover:scale-105"
          style={{ left: "var(--pos)" }}
        >
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="var(--c-ink)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </div>
      </div>
      <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider opacity-80">{cur.title}. {cur.caption}</p>
    </section>
  );
}
