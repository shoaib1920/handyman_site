import type { ToolName } from "@/config/business";

const S = { stroke: "var(--c-ink)", strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const WOOD = "var(--kraft-dark)";
const STEEL = "color-mix(in srgb, var(--c-primary) 35%, #cfd4d8)";

/** Pegboard tools. viewBox 0 0 100 140, each with a hanging hole near (50,16). */
export function ToolIcon({ name, className }: { name: ToolName; className?: string }) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      {name === "hammer" && (
        <g {...S}>
          <rect x="43" y="8" width="14" height="86" rx="6" fill={WOOD} />
          <rect x="18" y="90" width="64" height="26" rx="4" fill={STEEL} />
          <path d="M18 98 Q6 100 4 114 Q14 110 18 108" fill={STEEL} />
          <circle cx="50" cy="20" r="3.5" fill="var(--c-paper)" />
        </g>
      )}
      {name === "brush" && (
        <g {...S}>
          <rect x="44" y="8" width="12" height="62" rx="6" fill={WOOD} />
          <rect x="37" y="68" width="26" height="20" rx="3" fill={STEEL} />
          <path d="M36 88 H64 L66 126 Q50 134 34 126 Z" fill="var(--c-accent)" />
          <path d="M42 96 V124 M50 96 V128 M58 96 V124" strokeWidth="2" />
          <circle cx="50" cy="19" r="3.5" fill="var(--c-paper)" />
        </g>
      )}
      {name === "drill" && (
        <g {...S}>
          <rect x="41" y="8" width="18" height="62" rx="7" fill="var(--c-ink)" />
          <rect x="30" y="66" width="40" height="30" rx="8" fill="var(--c-accent)" />
          <rect x="43" y="96" width="14" height="12" fill={STEEL} />
          <path d="M46 108 H54 L51 134 Z" fill={STEEL} strokeWidth="2.5" />
          <circle cx="50" cy="19" r="3.5" fill="var(--c-paper)" />
        </g>
      )}
      {name === "wrench" && (
        <g {...S}>
          <path d="M44 8 H56 V88 H44 Z" fill={STEEL} />
          <path d="M34 92 Q30 112 42 128 H58 Q70 112 66 92 Z M44 104 V124 H56 V104 Z" fill={STEEL} fillRule="evenodd" />
          <circle cx="50" cy="18" r="3.5" fill="var(--c-paper)" />
        </g>
      )}
      {name === "bulb" && (
        <g {...S}>
          <path d="M50 4 V34" strokeWidth="3" />
          <rect x="41" y="34" width="18" height="16" rx="3" fill={STEEL} />
          <circle cx="50" cy="80" r="27" fill="color-mix(in srgb, var(--c-accent) 35%, var(--c-paper))" />
          <path d="M40 92 L44 72 L50 84 L56 72 L60 92" strokeWidth="2.5" fill="none" stroke="var(--c-accent)" />
          <path d="M42 54 Q36 62 38 70" strokeWidth="2" fill="none" opacity=".4" />
        </g>
      )}
      {name === "saw" && (
        <g {...S}>
          <rect x="34" y="6" width="32" height="40" rx="12" fill={WOOD} />
          <rect x="43" y="14" width="14" height="14" rx="7" fill="var(--c-paper)" />
          <path d="M34 46 H66 L66 118 L54 134 L34 124 Z" fill={STEEL} />
          <path d="M66 54 l7 4 l-7 4 l7 4 l-7 4 l7 4 l-7 4 l7 4 l-7 4 l7 4 l-7 4" strokeWidth="2.2" fill="none" />
        </g>
      )}
    </svg>
  );
}

export function Screw({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14" fill="var(--c-accent)" stroke="var(--c-ink)" strokeWidth="2.5" />
      <path d="M7 16 H25" stroke="var(--c-ink)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export const PhoneIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

export const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5L3 21Z" />
    <path d="M9 9.5c.3 2.5 2.6 4.8 5.5 5.5l1.3-1.3-2-1-.8.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.8-1-2Z" fill="currentColor" stroke="none" />
  </svg>
);

export const QuoteIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3h10l4 4v14H5Z" /><path d="M14 3v5h5M8 13h8M8 17h5" />
  </svg>
);

export const Star = ({ filled = true }: { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z" fill={filled ? "var(--c-accent)" : "none"} stroke="var(--c-ink)" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);
