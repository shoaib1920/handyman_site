"use client";
import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasSeenLoader = () =>
  typeof document !== "undefined" && document.documentElement.hasAttribute("data-seen");

/** Run `init` once, the first time `ref` is within a viewport of the screen. */
export function useLazyInit(
  ref: RefObject<HTMLElement | null>,
  init: (el: HTMLElement) => void | (() => void),
) {
  const initRef = useRef(init);
  useEffect(() => {
    initRef.current = init;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cleanup: void | (() => void);
    let done = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done) {
          done = true;
          cleanup = initRef.current(el);
          io.disconnect();
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }
      },
      { rootMargin: "120% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (cleanup) cleanup();
    };
  }, [ref]);
}

/** 0→1 progress while a tall `.pin-wrap` scrolls past its sticky child. */
export function usePinProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number) => void,
) {
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  });
  useLazyInit(ref, (el) => {
    if (prefersReduced()) {
      cb.current(1);
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => cb.current(s.progress),
      onRefresh: (s) => cb.current(s.progress),
    });
    return () => st.kill();
  });
}

/** Fade-and-rise children marked `.rise` when the section enters view. */
export function useRise(ref: RefObject<HTMLElement | null>) {
  useLazyInit(ref, (el) => {
    const items = el.querySelectorAll<HTMLElement>(".rise");
    if (prefersReduced() || !items.length) return;
    const tw = ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (b) =>
        gsap.to(b, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", overwrite: true }),
    });
    return () => tw.forEach((t) => t.kill());
  });
}
