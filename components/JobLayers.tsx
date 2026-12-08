"use client";
import { useRef, useState } from "react";
import { business as b } from "@/config/business";
import { usePinProgress, useLazyInit, prefersReduced } from "@/lib/gsap";

const clamp = (v: number, a = 0, z = 1) => Math.min(z, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);

// helpers: draw (stroke) and fade items belonging to stage s
type PP = { s: number; d?: number; d_?: string; stroke?: string; sw?: number; fill?: string };
const P = ({ s, d = 0, d_, stroke, sw, fill }: PP) => (
  <path className="bp" pathLength={1} data-s={s} data-d={d} d={d_} stroke={stroke} strokeWidth={sw} fill={fill ?? "none"} />
);
const T = ({ s, x, y, children, anchor = "middle", rot, fill, size = 20, x_ }: { x_?: number; s: number; x: number; y: number; children: React.ReactNode; anchor?: "start" | "middle" | "end"; rot?: number; fill?: string; size?: number }) => (
  <text className="bpf" data-s={s} data-d={0.3} data-x={x_} x={x} y={y} textAnchor={anchor} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} fill={fill ?? "var(--c-paper)"} stroke="none" fontSize={size} fontWeight={700} style={{ fontFamily: "var(--font-mono)" }}>
    {children}
  </text>
);

export function JobLayers() {
  const wrap = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const rulerP = useRef<HTMLDivElement>(null);
  const els = useRef<{ el: SVGElement; s: number; d: number; draw: boolean; x: number }[]>([]);
  const [stage, setStage] = useState(0);
  const st = b.jobStory;

  useLazyInit(wrap, () => {
    els.current = [...(svg.current?.querySelectorAll<SVGElement>("[data-s]") ?? [])].map((el) => ({
      el,
      x: el.dataset.x ? Number(el.dataset.x) : 99,
      s: Number(el.dataset.s),
      d: Number(el.dataset.d),
      draw: el.classList.contains("bp"),
    }));
  });

  usePinProgress(wrap, (p) => {
    if (prefersReduced()) return;
    const t = p * 5;
    setStage((s) => {
      const n = Math.min(4, Math.floor(t));
      return s === n ? s : n;
    });
    rulerP.current?.style.setProperty("--p", String(clamp(p)));
    for (const { el, s, d, draw, x } of els.current) {
      const local = clamp(t - s);
      const e = ease(clamp((local - d) / (0.85 - d)));
      /* eslint-disable react-hooks/immutability */
      if (draw) el.style.strokeDashoffset = String(1 - e);
      else el.style.opacity = String(e * (1 - clamp(t - x)));
    }
  });

  const C = "var(--c-paper)";
  const A = "var(--c-accent)";
  return (
    <section id="process" ref={wrap} className="pin-wrap relative h-[430svh]" aria-labelledby="process-title">
      <div ref={rulerP} className="pin-stick blueprint-bg on-dark text-paper">
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col gap-1 px-4 pb-[4.5rem] pt-[3.9rem] md:flex-row md:gap-8 md:px-8 md:pb-8">
          {/* vertical ruler (desktop) */}
          <div aria-hidden="true" className="relative hidden w-9 shrink-0 md:block">
            <div className="ruler-v-ticks absolute inset-y-0 left-0 w-5 bg-paper/25" />
            <div className="absolute inset-y-0 left-0 w-5 overflow-hidden">
              <div className="rfill-y h-full w-full bg-accent/80" />
            </div>
            {st.stages.map((s, i) => (
              <span key={s.key} className={`absolute -left-0.5 flex h-6 w-9 -translate-y-1/2 items-center justify-end font-mono text-[11px] font-bold transition-colors ${i <= stage ? "text-accent" : "text-paper/50"}`} style={{ top: `${(i / 4) * 92 + 4}%` }}>
                0{i + 1}
              </span>
            ))}
          </div>

          <div className="flex min-h-0 flex-1 flex-col md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:items-center md:gap-8">
            {/* copy */}
            <div className="shrink-0">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-paper/70 md:text-xs">02 / A job in layers</p>
              <h2 id="process-title" className="text-[clamp(1.7rem,5.5vw,3.6rem)] font-black leading-[0.95]">{st.title}</h2>
              <p className="mt-1 hidden text-sm text-paper/80 md:mt-3 md:block md:text-base">{st.intro}</p>

              <div className="mt-2 grid motion-reduce:hidden md:mt-8" aria-live="polite">
                {st.stages.map((s, i) => (
                  <div key={s.key} aria-hidden={i !== stage} className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === stage ? "opacity-100" : "opacity-0"}`}>
                    <p className="flex items-baseline gap-3">
                      <span className="font-display text-5xl font-black leading-none text-accent md:text-8xl">0{i + 1}</span>
                      <span className="font-display text-3xl font-black leading-none md:text-6xl">{s.key}</span>
                    </p>
                    <p className="mt-1 max-w-md text-[13px] leading-snug text-paper/90 md:mt-3 md:text-lg">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* blueprint */}
            <div className="relative min-h-0 flex-1 md:h-full md:max-h-[560px]">
              <svg ref={svg} viewBox="0 0 640 380" className="h-full w-full" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
                <g fill="none" stroke={C} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  {/* Stage 1 · Measure */}
                  <P s={0} d_="M70 330 V40 H570 V330" />
                  <P s={0} d_="M30 330 H610" sw={3} />
                  <P s={0} d={0.1} d_="M44 330 V170 M36 330 H52 M36 170 H52" stroke={A} />
                  <T s={0} x={26} y={250} rot={-90} fill={A}>1400 mm</T>
                  <P s={0} d={0.2} d_="M170 100 H470 M170 90 V110 M470 90 V110" stroke={A} />
                  <T s={0} x={320} y={86} fill={A}>900 mm</T>
                  <path className="bpf" data-s={0} data-d={0.3} d="M170 110 V170 M470 110 V170" strokeDasharray="4 6" strokeWidth="1.5" opacity=".7" />

                  {/* Stage 2 · Mark */}
                  <P s={1} d_="M154 170 H186 M170 154 V186 M454 170 H486 M470 154 V186" stroke={A} sw={3} />
                  <P s={1} d={0.1} d_="M170 160 a10 10 0 1 0 0.01 0 M470 160 a10 10 0 1 0 0.01 0" stroke={A} />
                  <path className="bpf" data-s={1} data-d={0.25} data-x={3} d="M110 170 H530" strokeDasharray="10 8" strokeWidth="1.8" />
                  <g className="bpf" data-s={1} data-d={0.4} data-x={3}>
                    <rect x="288" y="150" width="64" height="22" rx="11" fill="var(--c-primary)" />
                    <circle cx="320" cy="161" r="5.5" fill={A} stroke="none" />
                  </g>
                  <T s={1} x={320} y={142} size={16} x_={3}>LEVEL</T>

                  {/* Stage 3 · Drill */}
                  <P s={2} d_="M170 138 V148 M170 192 V202 M138 170 H148 M192 170 H202 M147 147 l7 7 M193 193 l-7 -7 M193 147 l-7 7 M147 193 l7 -7" stroke={A} />
                  <P s={2} d={0.15} d_="M470 138 V148 M470 192 V202 M438 170 H448 M492 170 H502 M447 147 l7 7 M493 193 l-7 -7 M493 147 l-7 7 M447 193 l7 -7" stroke={A} />
                  <P s={2} d={0.1} d_="M170 160 a10 10 0 1 0 0.01 0 M470 160 a10 10 0 1 0 0.01 0" sw={4} />
                  <T s={2} x={150} y={234} size={17} fill={A} x_={3} anchor="end">{"Ø6 × 40"}</T>
                  <T s={2} x={490} y={234} size={17} fill={A} x_={3} anchor="start">{"Ø6 × 40"}</T>

                  {/* Stage 4 · Fix */}
                  <P s={3} d_="M130 170 H510 V186 H130 Z" fill="color-mix(in srgb, var(--c-accent) 0%, transparent)" sw={3} />
                  <P s={3} d={0.2} d_="M170 186 V256 M170 238 L216 186 M470 186 V256 M470 238 L424 186" sw={3.5} />
                  <P s={3} d={0.5} d_="M170 208 a6 6 0 1 0 0.01 0 M166 208 H174 M470 208 a6 6 0 1 0 0.01 0 M466 208 H474" stroke={A} sw={2.5} />

                  {/* Stage 5 · Finish */}
                  <g opacity=".16"><path className="bpf" data-s={4} data-d={0.3} d="M150 190 H490 L530 300 H110 Z" fill={A} stroke="none" /></g>
                  <P s={4} d_="M150 194 H490" stroke={A} sw={5} />
                  <P s={4} d={0.15} d_="M490 194 Q548 194 548 244 V296" stroke={A} sw={3} />
                  <P s={4} d={0.3} d_="M526 296 h44 v34 h-44 Z M540 308 v6 M556 308 v6" />
                  <P s={4} d={0.1} d_="M228 170 L234 146 H258 L264 170 M246 146 Q226 124 236 104 M246 146 Q268 122 258 100 M246 146 V94" />
                  <P s={4} d={0.2} d_="M300 170 V130 H314 V170 M318 170 V138 H330 V170 M334 170 V126 H350 V170" />
                  <P s={4} d={0.3} d_="M386 170 V120 H436 V170 M394 128 H428 V162 H394 Z" />
                  <g className="bpf" data-s={4} data-d={0.5} transform="rotate(-7 320 276)">
                    <rect x="236" y="250" width="168" height="48" rx="6" stroke={A} strokeWidth="3" />
                    <text x="320" y="284" textAnchor="middle" fill={A} stroke="none" fontSize="26" fontWeight={700} style={{ fontFamily: "var(--font-mono)" }}>JOB DONE</text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* horizontal ruler (mobile) */}
        <div aria-hidden="true" className="absolute inset-x-4 bottom-[4.1rem] z-10 md:hidden">
          <div className="relative h-4">
            <div className="tape-ticks absolute inset-0 bg-paper/25" />
            <div className="absolute inset-0 overflow-hidden">
              <div className="rfill-x h-full w-full bg-accent/80" />
            </div>
          </div>
          <div className="mt-0.5 flex justify-between font-mono text-[10px] font-bold">
            {st.stages.map((s, i) => (
              <span key={s.key} className={i <= stage ? "text-accent" : "text-paper/50"}>{s.key}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Reduced motion: static, fully readable list instead of the scrubbed sequence */}
      <ol className="on-dark hidden gap-3 bg-ink px-4 py-8 text-paper motion-reduce:grid md:grid-cols-5 md:px-8">
        {st.stages.map((s, i) => (
          <li key={s.key} className="border-l-2 border-accent pl-3">
            <p className="font-display text-3xl font-black text-accent">0{i + 1} <span className="text-paper">{s.key}</span></p>
            <p className="mt-1 text-sm text-paper/85">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
