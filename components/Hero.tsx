"use client";
import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { business as b } from "@/config/business";
import { gsap, useGSAP, usePinProgress, prefersReduced, hasSeenLoader } from "@/lib/gsap";
import { PhoneIcon } from "./icons";
import "./hero.css";

const PROBLEMS = [
  { id: "drip", label: "Dripping tap", at: [398, 296] },
  { id: "crack", label: "Cracked tile", at: [458, 232] },
  { id: "shelf", label: "Loose shelf", at: [198, 268] },
  { id: "bulb", label: "Flickering light", at: [346, 238] },
  { id: "door", label: "Squeaky door", at: [270, 286] },
] as const;
const THRESH = [0.1, 0.28, 0.46, 0.64, 0.82];

function Badge({ i, onToggle, fixed }: { i: number; onToggle: (i: number) => void; fixed: boolean }) {
  const [x, y] = PROBLEMS[i].at;
  return (
    <g transform={`translate(${x} ${y})`} className={`badge pre ${fixed ? "is-fixed" : ""}`} aria-hidden="true">
      <circle className="ring" r="12" fill="var(--c-accent)" stroke="none" />
      <g className="pop">
        <circle className="dot" r="12" fill="var(--c-accent)" stroke="var(--c-ink)" strokeWidth="2.5" />
        <path className="bang" d="M0 -5 V2 M0 6.5 V6.6" strokeWidth="3" />
        <path className="tick" d="M-5 0.5 L-1.5 4.5 L5.5 -4" stroke="var(--c-paper)" strokeWidth="3" />
      </g>
      <g className="spark" stroke="var(--c-accent)" strokeWidth="2.5">
        <path d="M0 -26 V-18 M0 26 V18 M-26 0 H-18 M26 0 H18 M-18 -18 l5 5 M18 18 l-5 -5 M18 -18 l-5 5 M-18 18 l5 -5" />
      </g>
      <circle className="hit" r="36" fill="transparent" stroke="none" onClick={() => onToggle(i)} />
    </g>
  );
}

export function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const [fx, setFx] = useState<boolean[]>([false, false, false, false, false]);
  const latched = useRef<boolean[]>([false, false, false, false, false]);
  const fixedCount = fx.filter(Boolean).length;
  const all = fixedCount === 5;

  const toggle = useCallback((i: number) => {
    latched.current[i] = true;
    setFx((s) => s.map((v, k) => (k === i ? !v : v)));
  }, []);

  usePinProgress(wrap, (p) => {
    THRESH.forEach((t, i) => {
      if (p > t && !latched.current[i]) {
        latched.current[i] = true;
        setFx((s) => (s[i] ? s : s.map((v, k) => (k === i ? true : v))));
      }
    });
  });

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const tl = gsap.timeline({ delay: hasSeenLoader() ? 0.05 : 0.6 });
      tl.to(".scene .draw", { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.045 }, 0.1)
        .to(".scene .pre:not(.badge)", { opacity: 1, duration: 0.6, stagger: 0.04, ease: "power1.out" }, 0.9)
        .set(".badge", { opacity: 1 }, 2.1)
        .from(".badge .pop", { scale: 0, duration: 0.5, ease: "back.out(3)", stagger: 0.12 }, 2.1);
    },
    { scope: wrap },
  );

  return (
    <section id="top" ref={wrap} className="pin-wrap relative h-[250svh]" aria-labelledby="hero-title">
      <div className="pin-stick hero-dark on-dark grain text-paper">
        <Image src="/photos/tools-table.jpg" alt="" fill priority sizes="100vw" className="pointer-events-none object-cover opacity-30 grayscale" />
        <div aria-hidden="true" className="blueprint-lines pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col gap-2 px-4 pb-[4.25rem] pt-[3.9rem] md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-6 md:px-8 md:pb-8 md:pt-16">
          {/* section */}
          <div className="shrink-0">
            <p style={{ "--i": 0 } as React.CSSProperties} className="hero-rise mb-2 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:mb-5 md:text-xs">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {b.city} &amp; {b.region} handyman
            </p>
            <h1 id="hero-title" className="text-[clamp(2.7rem,13vw,5rem)] font-black leading-[0.88] md:text-[clamp(4.5rem,8.6vw,8.6rem)]">
              {b.heroLines.map((line, li) => (
                <span key={li} className="block">
                  {li === b.heroHighlightLine ? (
                    <span className="-ml-1 inline-block -rotate-1 bg-accent px-2 text-ink md:px-3">
                      {line.split(" ").map((w, wi) => (
                        <span key={wi} className="rw"><span style={{ "--i": li * 2 + wi } as React.CSSProperties}>{w}</span></span>
                      ))}
                    </span>
                  ) : (
                    line.split(" ").map((w, wi) => (
                      <span key={wi} className="rw mr-[0.22em]"><span style={{ "--i": li * 2 + wi } as React.CSSProperties}>{w}</span></span>
                    ))
                  )}
                </span>
              ))}
            </h1>
            <p style={{ "--i": 2 } as React.CSSProperties} className="hero-rise mt-3 hidden max-w-md text-lg font-medium leading-snug sm:block md:mt-6 md:text-xl">
              {b.tagline} Honest quotes, tidy work, and a straight answer fast.
            </p>
            <div style={{ "--i": 3 } as React.CSSProperties} className="hero-rise mt-3 flex flex-wrap items-center gap-2.5 md:mt-7 md:gap-3">
              <Link href="/contact#quote" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-sm font-bold uppercase tracking-wider text-ink shadow-[0_4px_0_rgba(0,0,0,.5)] transition active:translate-y-[3px] active:shadow-none md:px-7 md:py-4">
                Get a free quote
              </Link>
              <a href={`tel:${b.phoneHref}`} className="inline-flex items-center gap-2 rounded-full border-2 border-paper/70 bg-ink/40 px-4 py-2.5 font-mono text-sm font-bold backdrop-blur md:px-6 md:py-3.5">
                <PhoneIcon className="h-4 w-4" /> <span className="max-[380px]:sr-only">Call</span> {b.phone}
              </a>
            </div>
          </div>

          {/* section */}
          <div className="scene flex min-h-0 flex-1 flex-col md:h-full md:max-h-[640px]">
            <div className="min-h-0 flex-1">
              <svg
                viewBox="0 0 600 420"
                className={`house h-full w-full ${all ? "all-fixed" : ""}`}
                aria-hidden="true"
                focusable="false"
                preserveAspectRatio="xMidYMid meet"
              >
                <g fill="none" stroke="var(--ln)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {/* sun */}
                  <circle className="pre" cx="92" cy="92" r="24" fill="var(--c-accent)" />
                  <path className="draw" pathLength={1} d="M92 52 V44 M92 132 V140 M52 92 H44 M132 92 H140 M63 63 l-6 -6 M121 121 l6 6 M121 63 l6 -6 M63 121 l-6 6" />
                  {/* chimney + smoke */}
                  <rect className="pre" x="440" y="84" width="46" height="80" fill="var(--roof)" stroke="none" />
                  <path className="draw" pathLength={1} d="M440 140 V84 H486 V152" />
                  <g fill="var(--c-paper)" stroke="var(--ln)" strokeWidth="1.6">
                    <circle className="smoke" cx="463" cy="72" r="9" />
                    <circle className="smoke" cx="463" cy="72" r="9" />
                    <circle className="smoke" cx="463" cy="72" r="9" />
                  </g>
                  {/* roof */}
                  <path className="pre" d="M44 196 L300 62 L556 196 Z" fill="var(--roof)" stroke="none" />
                  <path className="draw" pathLength={1} d="M44 196 L300 62 L556 196 Z" />
                  <path className="draw" pathLength={1} d="M100 168 L300 88 M500 168 L300 88" strokeWidth="2" opacity=".35" />
                  {/* walls */}
                  <rect className="pre" x="80" y="196" width="440" height="204" fill="var(--wall)" stroke="none" />
                  <path className="draw" pathLength={1} d="M80 196 V400 M520 196 V400" />
                  <path className="draw" pathLength={1} d="M20 400 H580" />
                  {/* window */}
                  <rect className="pre" x="105" y="208" width="70" height="44" fill="rgba(140,190,220,.14)" stroke="none" />
                  <rect className="win-glow" x="105" y="208" width="70" height="44" fill="var(--c-accent)" stroke="none" />
                  <path className="draw" pathLength={1} d="M105 208 h70 v44 h-70 Z M140 208 v44 M105 230 h70" />

                  <g className={`fx-door ${fx[4] ? "is-fixed" : ""}`}>
                      <rect className="pre" x="242" y="304" width="56" height="96" fill="#05070a" stroke="none" />
                      <path className="draw" pathLength={1} d="M236 400 V298 H304 V400" />
                      <g className="door-leaf">
                        <rect className="pre" x="242" y="304" width="56" height="96" fill="rgba(210,150,90,.5)" stroke="none" />
                        <path className="draw" pathLength={1} d="M242 400 V304 H298 V400 Z M252 316 H288 V350 H252 Z" strokeWidth="2.5" />
                        <circle className="pre" cx="289" cy="356" r="3.5" fill="var(--c-accent)" strokeWidth="2" />
                      </g>
                      <g className="sq" stroke="var(--c-accent)" strokeWidth="3">
                        <path d="M226 322 l-8 -4 l8 -4 l-8 -4 M226 346 l-10 0 M226 366 l-8 4 l8 4 l-8 4" />
                      </g>
                      <g className="spark" transform="translate(270 350)" stroke="var(--c-accent)" strokeWidth="2.5">
                        <path d="M0 -40 V-30 M-40 0 H-30 M40 0 H30 M-28 -28 l7 7 M28 -28 l-7 7" />
                      </g>
                      <Badge i={4} onToggle={toggle} fixed={fx[4]} />
                    </g>

                  {/* section */}
                  <g className={`fx-shelf ${fx[2] ? "is-fixed" : ""}`}>
                    <path className="draw" pathLength={1} d="M112 300 V338 M112 326 L142 300 M188 300 V338 M188 326 L158 300" strokeWidth="2.5" />
                    <g className="shelf">
                      <rect className="pre" x="100" y="300" width="130" height="9" fill="rgba(210,150,90,.5)" />
                      <g className="books">
                        <rect className="pre" x="112" y="268" width="14" height="32" fill="var(--c-accent)" strokeWidth="2.5" />
                        <rect className="pre" x="128" y="276" width="12" height="24" fill="var(--c-primary)" strokeWidth="2.5" />
                        <rect className="pre" x="142" y="272" width="16" height="28" fill="rgba(242,233,216,.8)" strokeWidth="2" />
                        <path className="pre" d="M180 300 V286 Q180 276 190 276 Q200 276 200 286 V300 Z" fill="rgba(210,170,120,.5)" strokeWidth="2.5" />
                      </g>
                      <g className="level">
                        <rect x="150" y="288" width="52" height="12" rx="2" fill="var(--paper-hi)" strokeWidth="2" transform="translate(0 0)" opacity="0" />
                      </g>
                    </g>
                    <g className="level" stroke="var(--c-accent)" strokeWidth="2.5">
                      <path d="M92 296 H238" strokeDasharray="4 6" />
                    </g>
                    <g className="spark" transform="translate(165 300)" stroke="var(--c-accent)" strokeWidth="2.5">
                      <path d="M0 -50 V-40 M-60 0 H-50 M60 0 H50 M-40 -36 l7 7 M40 -36 l-7 7" />
                    </g>
                    <Badge i={2} onToggle={toggle} fixed={fx[2]} />
                  </g>

                  {/* section */}
                  <g className={`fx-bulb ${fx[3] ? "is-fixed" : ""}`}>
                    <g className="pre"><circle className="glow" cx="300" cy="256" r="48" fill="var(--c-accent)" stroke="none" /></g>
                    <path className="draw" pathLength={1} d="M300 196 V226" />
                    <rect className="pre" x="291" y="224" width="18" height="14" rx="3" fill="var(--c-primary)" strokeWidth="2.5" />
                    <circle className="pre" cx="300" cy="256" r="17" fill="color-mix(in srgb, var(--c-accent) 45%, var(--c-paper))" strokeWidth="2.5" />
                    <path className="pre" d="M292 262 L296 252 L300 260 L304 252 L308 262" stroke="var(--accent-deep)" strokeWidth="2" />
                    <g className="spark" transform="translate(300 256)" stroke="var(--c-accent)" strokeWidth="2.5">
                      <path d="M0 -44 V-34 M-44 0 H-34 M44 0 H34 M-32 -32 l7 7 M32 -32 l-7 7" />
                    </g>
                    <Badge i={3} onToggle={toggle} fixed={fx[3]} />
                  </g>

                  {/* section */}
                  <g className={`fx-crack ${fx[1] ? "is-fixed" : ""}`}>
                    <rect className="pre" x="370" y="206" width="142" height="120" fill="rgba(255,255,255,.05)" stroke="none" />
                    <path className="draw" pathLength={1} d="M370 206 H512 M405 206 V326 M440 206 V326 M475 206 V326 M370 246 H512 M370 286 H512" strokeWidth="1.8" opacity=".55" />
                    <path className="crack draw" pathLength={1} d="M498 208 L486 236 L500 258 L482 288 L492 324" strokeWidth="3" />
                    <path className="seal" pathLength={1} d="M498 208 L486 236 L500 258 L482 288 L492 324" stroke="var(--c-accent)" strokeWidth="5" />
                    <g className="spark" transform="translate(490 266)" stroke="var(--c-accent)" strokeWidth="2.5">
                      <path d="M0 -50 V-40 M-50 0 H-40 M50 0 H40 M-36 -36 l7 7 M36 -36 l-7 7" />
                    </g>
                    <Badge i={1} onToggle={toggle} fixed={fx[1]} />
                  </g>

                  <rect className="pre" x="366" y="326" width="150" height="74" fill="rgba(70,100,125,.55)" />
                  <path className="draw" pathLength={1} d="M366 334 H516 M441 334 V400" strokeWidth="2.5" />
                  <rect className="pre" x="366" y="318" width="150" height="9" fill="rgba(210,150,90,.5)" />

                  <g className={`fx-drip ${fx[0] ? "is-fixed" : ""}`}>
                    <path className="draw" pathLength={1} d="M450 318 V280 Q450 264 430 264 V282" strokeWidth="4" />
                    <g className="pre"><circle className="drop" cx="430" cy="292" r="4" fill="var(--c-primary)" strokeWidth="2" />
                    <ellipse className="puddle" cx="430" cy="316" rx="13" ry="3" fill="var(--roof)" stroke="none" opacity=".6" /></g>
                    <g className="spark" transform="translate(430 290)" stroke="var(--c-accent)" strokeWidth="2.5">
                      <path d="M0 -44 V-34 M-44 0 H-34 M44 0 H34 M-32 -32 l7 7 M32 -32 l-7 7" />
                    </g>
                    <Badge i={0} onToggle={toggle} fixed={fx[0]} />
                  </g>
                </g>
              </svg>
            </div>

            {/* section */}
            <div className="mt-1 shrink-0 md:mt-3">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider md:text-xs" aria-live="polite">
                <span>{all ? "All fixed. Now imagine your list." : "Tap the dots, or just scroll"}</span>
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-ink">{fixedCount}/5 fixed</span>
              </div>
              <div className="-mx-4 flex flex-nowrap gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
                {PROBLEMS.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={fx[i]}
                    onClick={() => toggle(i)}
                    className={`fix-chip shrink-0 rounded-full border-2 px-2.5 py-1 font-mono text-[11px] font-bold ${fx[i] ? "✓ " : "● "}`}
                  >
                    {fx[i] ? "✓ " : "● "}
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

