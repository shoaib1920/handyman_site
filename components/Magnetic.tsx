"use client";
import { useEffect } from "react";
import { gsap, prefersReduced } from "@/lib/gsap";

/** Elements with [data-magnetic] lean toward a fine pointer. Transform only; off for touch and reduced motion. */
export function Magnetic() {
  useEffect(() => {
    if (prefersReduced() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cleanups: (() => void)[] = [];
    const attach = (el: HTMLElement) => {
      if (el.dataset.mag) return;
      el.dataset.mag = "1";
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "elastic.out(1,0.5)" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "elastic.out(1,0.5)" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        if (Math.abs(dx) > r.width * 0.9 || Math.abs(dy) > r.height * 1.4) return leave();
        x(dx * 0.22); y(dy * 0.3);
      };
      const leave = () => { x(0); y(0); };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
    };
    const scan = () => document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(attach);
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); cleanups.forEach((c) => c()); };
  }, []);
  return null;
}
