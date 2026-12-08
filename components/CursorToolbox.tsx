"use client";
import { useEffect, useRef, useState } from "react";

type Tool = "hammer" | "wrench" | "tape";
const INTERACTIVE = "a,button,input,textarea,select,label,summary,[role=slider],[role=button]";

function ToolGlyph({ tool }: { tool: Tool }) {
  const s = { stroke: "var(--c-ink)", strokeWidth: 2.4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false" className="drop-shadow-[0_2px_0_rgba(0,0,0,.25)]">
      {tool === "hammer" && (
        <g {...s}>
          <path d="M33 33 L14 14" strokeWidth="6" stroke="var(--kraft-dark)" />
          <path d="M33 33 L14 14" strokeWidth="2.4" opacity=".0" />
          <g transform="rotate(-45 10 10)"><rect x="-2" y="3" width="24" height="12" rx="2" fill="#cfd4d8" /><rect x="-2" y="3" width="7" height="12" fill="var(--c-accent)" /></g>
        </g>
      )}
      {tool === "wrench" && (
        <g {...s}>
          <path d="M34 34 L15 15" strokeWidth="6" stroke="#cfd4d8" />
          <path d="M34 34 L15 15" strokeWidth="2.4" stroke="var(--c-ink)" opacity=".0" />
          <path d="M3 8 L9 8 L9 3 L17 3 L17 9 L22 9 L22 17 L16 17 L16 21 L8 21 L8 15 L3 15 Z" fill="#cfd4d8" transform="rotate(-35 12 12) translate(-4 -4)" />
        </g>
      )}
      {tool === "tape" && (
        <g {...s}>
          <circle cx="20" cy="20" r="14" fill="var(--c-accent)" />
          <circle cx="20" cy="20" r="6" fill="var(--c-paper)" />
          <rect x="3" y="26" width="14" height="6" rx="1" fill="#cfd4d8" />
        </g>
      )}
    </svg>
  );
}

/** Desktop: context-aware tool cursor. Touch: tap ripples only.
 *  The native cursor is hidden ONLY while a tool is showing, never over
 *  links, buttons or form fields. */
export function CursorToolbox() {
  const root = useRef<HTMLDivElement>(null);
  const glyph = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<Tool>("hammer");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ring = (x: number, y: number) => {
      const r = document.createElement("span");
      r.style.cssText = `position:fixed;left:0;top:0;z-index:9998;pointer-events:none;transform:translate(${x}px,${y}px)`;
      const inner = document.createElement("span");
      inner.className = "tb-ring";
      r.appendChild(inner);
      document.body.appendChild(r);
      inner.addEventListener("animationend", () => r.remove());
    };

    const onDown = (e: PointerEvent) => {
      if (!reduced) ring(e.clientX, e.clientY);
      if (fine && glyph.current) {
        const g = glyph.current;
        g.classList.remove("tb-tap");
        void g.offsetWidth;
        g.classList.add("tb-tap");
      }
    };
    window.addEventListener("pointerdown", onDown, { passive: true });

    if (!fine) return () => window.removeEventListener("pointerdown", onDown);

    const el = root.current!;
    const html = document.documentElement;
    let tx = -100, ty = -100, x = -100, y = -100, raf = 0, shown = false, cur: Tool = "hammer";
    const loop = () => {
      x += (tx - x) * 0.35;
      y += (ty - y) * 0.35;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const show = (v: boolean) => {
      if (v === shown) return;
      shown = v;
      el.style.opacity = v ? "1" : "0";
      html.classList.toggle("tb-hide-native", v);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as Element | null;
      const interactive = t?.closest(INTERACTIVE);
      const zone = t?.closest<HTMLElement>("[data-cursor]");
      const hideTool = !!interactive && !interactive.hasAttribute("data-cursor");
      const next = ((zone?.dataset.cursor as Tool) || "hammer") as Tool;
      if (next !== cur) {
        cur = next;
        setTool(next);
      }
      show(!hideTool);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => show(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("pointerleave", onLeave);
      html.classList.remove("tb-hide-native");
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 transition-opacity duration-150 [@media(hover:none)]:hidden" style={{ willChange: "transform" }}>
      <div ref={glyph} className="tb-glyph relative -ml-1 -mt-1" style={{ transformOrigin: "8px 8px" }}>
        {tool === "tape" && (
          <div className="absolute left-5 top-4 h-3 w-24 origin-left border-y-2 border-ink bg-[#f4d35e] tape-ticks" style={{ animation: "tapeOut .35s var(--ease-out) both" }} />
        )}
        <ToolGlyph tool={tool} />
      </div>
    </div>
  );
}
