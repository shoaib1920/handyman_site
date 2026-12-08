"use client";
import { useEffect, useRef } from "react";

/** Light, fast section transition: a paint-roller or wood-grain wipe that
 *  runs once when scrolled into view. `from` / `to` are CSS colours. */
export function Wipe({ from, to, kind = "roller" }: { from: string; to: string; kind?: "roller" | "wood" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--wipe-w", `${el.clientWidth}px`);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="wipe"
      style={{ "--wipe-from": from, "--wipe-to": to } as React.CSSProperties}
    >
      <div className={`wipe-fill ${kind === "wood" ? "wood-grain" : ""}`} style={kind === "roller" ? undefined : { background: undefined }} />
      {kind === "roller" && <div className="roller" />}
    </div>
  );
}
