"use client";
import { useRef, useState } from "react";
import { business as b } from "@/config/business";
import { usePinProgress } from "@/lib/gsap";
import { ToolIcon } from "./icons";

function prefill(job: string) {
  window.dispatchEvent(new CustomEvent("nh:prefill", { detail: { job } }));
}

export function Pegboard() {
  const wrap = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const lastType = useRef("mouse");
  const n = b.services.length;

  usePinProgress(wrap, (p) => {
    const count = Math.min(n, Math.max(0, Math.floor((p - 0.04) / 0.12) + 1));
    setShown((s) => (s === count ? s : count));
  });

  return (
    <section id="services" ref={wrap} data-cursor="wrench" className="pin-wrap relative h-[260svh]" aria-labelledby="services-title">
      <div className="pin-stick pegboard-bg grain">
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col px-4 pb-[4.5rem] pt-[3.9rem] md:px-8 md:pb-6">
          <header className="mb-2 shrink-0 md:mb-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:text-xs">01 / The toolbox</p>
              <h2 id="services-title" className="text-[clamp(1.55rem,6.2vw,4.2rem)] font-black leading-[0.95]">
                Pick a tool. <span className="bg-ink px-2 text-accent">We&apos;ll do the job.</span>
              </h2>
            </div>
            <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-muted md:text-xs">
              <span className="md:hidden">Tap a tool</span>
              <span className="hidden md:inline">Hover or focus a tool for details</span>
            </p>
          </header>

          <ul className="grid min-h-0 flex-1 grid-cols-2 grid-rows-3 gap-x-2 gap-y-1 md:grid-cols-3 md:grid-rows-2 md:gap-x-6 md:gap-y-3">
            {b.services.map((s, i) => {
              const visible = i < shown;
              const isOpen = open === i;
              return (
                <li key={s.id} className="relative min-h-0">
                  <div className={`tool-wrap absolute inset-0 ${visible ? "" : "invisible"}`} style={visible ? { animation: "dropIn 1s var(--ease-out) both" } : undefined}>
                    <span aria-hidden="true" className="absolute left-1/2 top-0 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[3px] border-ink bg-paper shadow-[0_2px_0_rgba(0,0,0,.3)]" />
                    <button
                      type="button"
                      data-cursor="wrench"
                      aria-expanded={isOpen}
                      aria-label={`${s.title}, from ${b.currency}${s.from}`}
                      onPointerDown={(e) => (lastType.current = e.pointerType)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen((o) => (o === i ? null : o))}
                      onFocus={() => setOpen(i)}
                      onBlur={() => setOpen((o) => (o === i ? null : o))}
                      onClick={() => (lastType.current === "mouse" ? setOpen(i) : setOpen((o) => (o === i ? null : i)))}
                      className="group absolute inset-x-0 top-1 flex h-[78%] flex-col items-center justify-start outline-offset-2"
                      style={{ transformOrigin: "50% 6px", animation: isOpen || !visible ? "none" : `swing ${4.6 + (i % 3) * 0.7}s ease-in-out ${i * -0.8}s infinite` }}
                    >
                      <span className={`mt-2 block h-[calc(100%-0.5rem)] w-full transition-transform duration-300 ease-out ${isOpen ? "-translate-y-1.5 scale-[1.08] drop-shadow-[6px_12px_0_rgba(0,0,0,.22)]" : "drop-shadow-[3px_6px_0_rgba(0,0,0,.18)]"}`}>
                        <ToolIcon name={s.tool} className="h-full w-full" />
                      </span>
                    </button>

                    {/* hang tag (always visible) */}
                    <p className={`absolute inset-x-1 bottom-0 mx-auto w-fit max-w-full rounded-sm border-2 border-ink bg-paper-hi px-2 py-0.5 text-center font-mono text-[10px] font-bold uppercase leading-tight tracking-wide transition-opacity md:text-xs ${isOpen ? "opacity-0" : "opacity-100"}`}>
                      {s.title}
                    </p>

                    {/* service card */}
                    <div
                      aria-hidden={!isOpen}
                      className={`absolute inset-x-0 bottom-0 z-20 rounded-lg border-2 border-ink bg-paper-hi p-2.5 shadow-[0_5px_0_var(--c-ink)] transition duration-300 md:p-4 ${isOpen ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-3 opacity-0"}`}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen((o) => (o === i ? null : o))}
                    >
                      <h3 className="text-xl font-black leading-none md:text-3xl">{s.title}</h3>
                      <p className="mt-1 line-clamp-3 text-[12px] leading-snug md:mt-2 md:text-sm">{s.description}</p>
                      <div className="mt-1.5 flex items-center justify-between gap-2 md:mt-3">
                        <p className="font-mono text-[11px] font-bold md:text-sm">
                          from <span className="font-display text-2xl font-black md:text-3xl">{b.currency}{s.from}</span>
                        </p>
                        <a
                          href="#quote"
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => prefill(s.id)}
                          className="whitespace-nowrap rounded-full bg-accent px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-ink"
                        >
                          Quote it
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
