"use client";
import { useRef, useState } from "react";
import { business as b } from "@/config/business";
import { useLazyInit, useRise } from "@/lib/gsap";

type Area = (typeof b.areas)[number];

export function ServiceArea() {
  const root = useRef<HTMLElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<Area>(b.areas[0]);
  const [pc, setPc] = useState("");
  const [result, setResult] = useState<null | { ok: boolean; text: string }>(null);
  useRise(root);

  useLazyInit(map, (el) => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("map-in"); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  });

  const check = (ev: React.FormEvent) => {
    ev.preventDefault();
    const n = pc.toUpperCase().replace(/\s+/g, "");
    if (n.length < 2) { setResult({ ok: false, text: "Enter your postcode or zip first." }); return; }
    const hit = b.areas.find((a) => a.prefixes.some((p) => n.startsWith(p)));
    if (hit) {
      setSel(hit);
      setResult({ ok: true, text: `Yes, we cover ${hit.name}. Typically about ${hit.minutes} minutes from our base.` });
    } else {
      setResult({ ok: false, text: "That one is not on our list yet. Message us and we will tell you straight." });
    }
  };

  const home = b.areaHomeBase;
  return (
    <section id="area" ref={root} className="relative bg-paper px-4 py-16 md:px-8 md:py-24" aria-labelledby="area-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-14">
        <div>
          <p className="rise font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:text-xs">05 / Where we work</p>
          <h2 id="area-title" className="rise text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">
            Close to you. <span className="text-accent-deep">Probably.</span>
          </h2>
          <p className="rise mt-4 max-w-md text-lg">
            Based in {b.city}, covering {b.region}. Pick a pin, or type your postcode to see if you are on the map.
          </p>

          <form onSubmit={check} className="rise mt-6 max-w-md" noValidate>
            <label htmlFor="pc" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Check your postcode</label>
            <div className="flex gap-2">
              <input id="pc" value={pc} onChange={(e) => setPc(e.target.value)} placeholder="e.g. BF2 4AB" autoComplete="postal-code" className="min-w-0 flex-1 rounded-lg border-2 border-ink bg-paper-hi px-4 py-3 font-mono text-base uppercase" />
              <button className="rounded-lg bg-ink px-5 font-mono text-sm font-bold uppercase tracking-wider text-paper">Check</button>
            </div>
            <p aria-live="polite" className={`mt-3 min-h-14 rounded-lg border-2 px-4 py-3 text-sm font-semibold ${result ? (result.ok ? "border-ink bg-accent text-ink" : "border-ink bg-paper-hi") : "border-transparent"}`}>
              {result?.text}
            </p>
          </form>

          <ul className="rise mt-2 flex flex-wrap gap-2" aria-label="Areas covered">
            {b.areas.map((a) => (
              <li key={a.name}>
                <button type="button" onClick={() => setSel(a)} aria-pressed={sel.name === a.name} className={`rounded-full border-2 border-ink px-3 py-1.5 font-mono text-xs font-bold ${sel.name === a.name ? "bg-ink text-paper" : "bg-paper-hi"}`}>
                  {a.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div ref={map} className="rise relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-2xl border-[3px] border-ink bg-paper-hi paper-grid shadow-[0_8px_0_var(--c-ink)]">
          <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label={`Stylised map of ${b.region} showing areas we cover`}>
            {/* land & water */}
            <path d="M-5 80 C 18 62, 30 92, 52 74 S 90 62, 105 38" fill="none" stroke="var(--c-primary)" strokeOpacity=".45" strokeWidth="6" strokeLinecap="round" />
            <rect x="8" y="10" width="20" height="14" rx="3" fill="var(--c-primary)" fillOpacity=".14" />
            <rect x="66" y="78" width="22" height="14" rx="3" fill="var(--c-primary)" fillOpacity=".14" />
            <g stroke="var(--c-ink)" strokeOpacity=".28" strokeWidth=".7" fill="none" strokeDasharray="2 1.6">
              <path d="M0 52 H100 M50 0 V100 M0 22 L100 88 M20 100 L90 0" />
            </g>
            {/* coverage radius */}
            <circle className="map-ring" cx={home.x} cy={home.y} r="40" fill="var(--c-accent)" fillOpacity=".08" stroke="var(--c-accent)" strokeWidth=".9" strokeDasharray="3 2" />
            {/* route to selected */}
            <path key={sel.name} className="map-route" pathLength={1} d={`M${home.x} ${home.y} L${sel.x} ${sel.y}`} stroke="var(--c-ink)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            {/* base */}
            <g transform={`translate(${home.x} ${home.y})`}>
              <rect x="-3.4" y="-3.4" width="6.8" height="6.8" rx="1.2" fill="var(--c-ink)" />
              <path d="M-1.8 0 H1.8 M0 -1.8 V1.8" stroke="var(--c-paper)" strokeWidth=".8" />
            </g>
            {/* pins */}
            {b.areas.map((a) => {
              const on = a.name === sel.name;
              return (
                <g key={a.name} transform={`translate(${a.x} ${a.y})`} role="button" tabIndex={0} aria-label={`${a.name}, about ${a.minutes} minutes`} className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-ink" onClick={() => setSel(a)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(a))}>
                  <circle r="7" fill="transparent" stroke="none" strokeWidth="1" />
                  <circle className="map-pulse" r="3" fill="var(--c-accent)" />
                  <circle r={on ? 3.6 : 2.8} fill={on ? "var(--c-accent)" : "var(--c-paper)"} stroke="var(--c-ink)" strokeWidth="1" />
                  <text y="-5" textAnchor="middle" fontSize="2.7" fontWeight="700" fill="var(--c-ink)" style={{ fontFamily: "var(--font-mono)", paintOrder: "stroke", stroke: "var(--paper-hi)", strokeWidth: 1.2 }}>{a.name}</text>
                </g>
              );
            })}
          </svg>
          <div className="absolute bottom-3 left-3 right-3 rounded-lg border-2 border-ink bg-paper px-3 py-2" aria-live="polite">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">{sel.name}</p>
            <p className="font-display text-3xl font-black leading-none md:text-4xl">
              About <span className="text-accent-deep">{sel.minutes} min</span> from our base
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
