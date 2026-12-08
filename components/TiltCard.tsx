"use client";
import { useRef } from "react";

/** Pointer-tracked 3D tilt with a soft spotlight. Disabled on touch and reduced motion. */
export function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = () => window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
  const move = (e: React.PointerEvent) => {
    if (!ok() || e.pointerType !== "mouse") return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => {
    const el = ref.current!;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="h-full [perspective:1000px]">
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt-card relative ${className}`}>
        {children}
        <span aria-hidden="true" className="tilt-glow pointer-events-none absolute inset-0 rounded-[inherit]" />
      </div>
    </div>
  );
}
