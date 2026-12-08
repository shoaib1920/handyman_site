"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { business as b } from "@/config/business";
import { gsap, usePinProgress, prefersReduced } from "@/lib/gsap";
import { sendPrefill } from "@/lib/prefill";
import { RealTool, ToolDefs } from "./RealTool";

export function Pegboard() {
  const wrap = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const lastType = useRef("mouse");
  const n = b.services.length;

  usePinProgress(wrap, (p) => {
    const count = Math.min(n, Math.max(0, Math.floor((p - 0.04) / 0.12) + 1));
    setShown((s) => (s === count ? s : count));
  });

  // Tools sway towards the pointer, like they're hanging on real pegs.
  useEffect(() => {
    const ul = list.current;
    if (!ul || prefersReduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const els = [...ul.querySelectorAll<HTMLElement>(".sway")];
    const setters = els.map((el) => gsap.quickTo(el, "rotation", { duration: 0.9, ease: "elastic.out(1, 0.35)" }));
    const move = (e: PointerEvent) => {
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / 260;
        const dy = Math.min(1, Math.abs(e.clientY - (r.top + r.height / 2)) / 360);
        setters[i](Math.max(-9, Math.min(9, dx * 9 * (1.15 - dy))));
      });
    };
    const leave = () => setters.forEach((s) => s(0));
    ul.addEventListener("pointermove", move, { passive: true });
    ul.addEventListener("pointerleave", leave);
    return () => {
      ul.removeEventListener("pointermove", move);
      ul.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section id="services" ref={wrap} data-cursor="wrench" className="pin-wrap relative h-[260svh]" aria-labelledby="services-title">
      <ToolDefs />
      <div className="pin-stick pegboard-dark on-dark text-paper">
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col px-4 pb-[4.5rem] pt-[4.4rem] md:px-8 md:pb-10 md:pt-28">
          <header className="mb-1 shrink-0 md:mb-8">
            <p className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent md:text-xs">01 / The toolbox</p>
            <h2 id="services-title" className="text-[clamp(1.55rem,6.2vw,4rem)] font-black leading-[0.95]">
              Pick a tool. <span className="text-accent">We&apos;ll do the job.</span>
            </h2>
            <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper/60 md:text-xs">
              <span className="md:hidden">Tap a tool</span>
              <span className="hidden md:inline">Hover or focus a tool for details</span>
            </p>
          </header>

          <ul ref={list} className="peg-grid grid min-h-0 flex-1 grid-cols-2 grid-rows-3 gap-x-2 md:grid-cols-3 md:grid-rows-2 md:gap-x-6 md:gap-y-4">
            {b.services.map((s, i) => {
              const visible = i < shown;
              const isOpen = open === i;
              return (
                <li key={s.id} className="relative min-h-0">
                  <div className={`tool-wrap absolute inset-0 ${visible ? "" : "invisible"}`} style={visible ? { animation: "dropIn 1s var(--ease-out) both" } : undefined}>
                    {/* swaying tool, hanging from the peg at its hole */}
                    <div className="sway absolute left-1/2 top-2 aspect-[120/230] h-[70%] md:h-[72%] -translate-x-1/2" style={{ transformOrigin: "50% 7.8%" }}>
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
                        className="absolute inset-0 outline-offset-4"
                        style={{ transformOrigin: "50% 7.8%", animation: isOpen || !visible ? "none" : `swing ${4.8 + (i % 3) * 0.8}s ease-in-out ${i * -0.9}s infinite` }}
                      >
                        <span className={`block h-full w-full transition-transform duration-300 ease-out ${isOpen ? "-translate-y-2 scale-[1.07] drop-shadow-[10px_22px_14px_rgba(0,0,0,.55)]" : "drop-shadow-[5px_12px_8px_rgba(0,0,0,.5)]"}`}>
                          <RealTool name={s.tool} className="h-full w-full" />
                        </span>
                      </button>
                      {/* the peg */}
                      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[7.8%] z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-white via-zinc-400 to-zinc-700 shadow-[0_2px_3px_rgba(0,0,0,.7)]" />
                    </div>

                    {/* hang tag */}
                    <p className={`absolute inset-x-1 bottom-1 mx-auto w-fit max-w-full rounded-sm bg-paper px-2.5 py-1 text-center font-mono text-[10px] font-bold uppercase leading-tight tracking-wide text-ink shadow-[0_3px_0_rgba(0,0,0,.5)] transition-opacity md:text-xs ${isOpen ? "opacity-0" : "opacity-100"}`}>
                      {s.title}
                    </p>

                    {/* service card */}
                    <div
                      aria-hidden={!isOpen}
                      className={`absolute inset-x-0 bottom-0 z-20 overflow-hidden rounded-xl bg-paper text-ink shadow-[0_18px_40px_rgba(0,0,0,.6)] transition duration-300 ${isOpen ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-4 opacity-0"}`}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen((o) => (o === i ? null : o))}
                    >
                      <div className="relative hidden aspect-[16/8] w-full md:block">
                        <Image src={s.photo} alt={s.photoAlt} fill sizes="360px" className="object-cover" />
                        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                        <span className="absolute bottom-2 left-3 font-mono text-[10px] font-bold uppercase tracking-wider text-paper">Sample photo</span>
                      </div>
                      <div className="p-2.5 md:p-4">
                        <h3 className="text-xl font-black leading-none md:text-3xl">{s.title}</h3>
                        <p className="mt-1 line-clamp-3 text-[12px] leading-snug md:mt-2 md:text-sm">{s.description}</p>
                        <div className="mt-1.5 flex items-center justify-between gap-2 md:mt-3">
                          <p className="font-mono text-[11px] font-bold md:text-sm">
                            from <span className="font-display text-2xl font-black md:text-3xl">{b.currency}{s.from}</span>
                          </p>
                          <Link href="/contact#quote" tabIndex={isOpen ? 0 : -1} onClick={() => sendPrefill({ job: s.id })} className="whitespace-nowrap rounded-full bg-accent px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-ink">
                            Quote it
                          </Link>
                        </div>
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
