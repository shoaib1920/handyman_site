import type { ToolName } from "@/config/business";

/** Shared gradients for the pegboard tools. Render once per page section. */
export function ToolDefs() {
  const st = (o: number, c: string, a?: number) => <stop offset={o} stopColor={c} stopOpacity={a} />;
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pt-steel" x1="0" x2="1">{st(0, "#79838d")}{st(0.22, "#eef1f3")}{st(0.5, "#aab3bb")}{st(0.78, "#6c7681")}{st(1, "#aeb6bd")}</linearGradient>
        <linearGradient id="pt-steelV" x1="0" x2="0" y1="0" y2="1">{st(0, "#f4f6f8")}{st(0.5, "#a9b2ba")}{st(1, "#667079")}</linearGradient>
        <linearGradient id="pt-wood" x1="0" x2="1">{st(0, "#7b4c22")}{st(0.35, "#c78f55")}{st(0.7, "#a56f3b")}{st(1, "#6a4120")}</linearGradient>
        <linearGradient id="pt-rubber" x1="0" x2="1">{st(0, "#0e0f11")}{st(0.3, "#3d4046")}{st(0.62, "#1b1c1f")}{st(1, "#0b0c0d")}</linearGradient>
        <linearGradient id="pt-brass" x1="0" x2="1">{st(0, "#8a6a2c")}{st(0.3, "#f0d58c")}{st(0.6, "#c2a052")}{st(1, "#7b5d25")}</linearGradient>
        <linearGradient id="pt-shade" x1="0" x2="1">{st(0, "#000", 0.38)}{st(0.3, "#000", 0)}{st(0.55, "#fff", 0.3)}{st(0.8, "#000", 0)}{st(1, "#000", 0.35)}</linearGradient>
        <radialGradient id="pt-glass" cx="0.38" cy="0.35" r="0.75">{st(0, "#ffffff", 0.95)}{st(0.45, "#ffe3c4", 0.55)}{st(1, "#ffb06a", 0.35)}</radialGradient>
        <radialGradient id="pt-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="var(--c-accent)" stopOpacity="0.55" /><stop offset="1" stopColor="var(--c-accent)" stopOpacity="0" /></radialGradient>
        <linearGradient id="pt-bristle" x1="0" x2="1">{st(0, "#b79d6a")}{st(0.5, "#f0e2bb")}{st(1, "#a68c58")}</linearGradient>
      </defs>
    </svg>
  );
}

const edge = { stroke: "rgba(0,0,0,.55)", strokeWidth: 1.2, strokeLinejoin: "round" } as const;
const HOLE = "#16171a";

function teeth() {
  let d = "M84 76";
  for (let i = 0; i < 15; i++) d += ` l7 5 l-7 5`;
  return d;
}

/** Realistic-ish shaded tool. viewBox 120×230; the hang-hole is at (60,18). */
export function RealTool({ name, className }: { name: ToolName; className?: string }) {
  return (
    <svg viewBox="0 0 120 230" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      {name === "hammer" && (
        <g {...edge}>
          <rect x="52" y="8" width="16" height="176" rx="8" fill="url(#pt-wood)" />
          <path d="M55 20 V180 M60 20 V180 M65 20 V180" stroke="rgba(60,30,10,.28)" strokeWidth=".8" fill="none" />
          <rect x="50" y="56" width="20" height="92" rx="8" fill="url(#pt-rubber)" />
          <path d="M52 66 H68 M52 74 H68 M52 82 H68 M52 90 H68 M52 98 H68 M52 106 H68 M52 114 H68 M52 122 H68 M52 130 H68 M52 138 H68" stroke="rgba(255,255,255,.14)" strokeWidth="1" fill="none" />
          <circle cx="60" cy="19" r="4.5" fill={HOLE} />
          <path d="M44 160 H96 Q105 160 105 169 V184 Q105 193 96 193 H44 Z" fill="url(#pt-steelV)" />
          <path d="M44 162 C 32 162 22 172 14 200 C 24 192 34 190 44 190 Z" fill="url(#pt-steelV)" />
          <rect x="92" y="160" width="13" height="33" rx="5" fill="url(#pt-steel)" />
          <path d="M44 168 H92" stroke="rgba(255,255,255,.7)" strokeWidth="1.6" fill="none" />
          <path d="M44 160 H96 Q105 160 105 169 V184 Q105 193 96 193 H44 Z" fill="url(#pt-shade)" stroke="none" opacity=".35" />
        </g>
      )}
      {name === "brush" && (
        <g {...edge}>
          <path d="M60 6 C 74 6 76 30 71 62 L68 112 H52 L49 62 C44 30 46 6 60 6 Z" fill="url(#pt-wood)" />
          <path d="M56 24 L55 104 M64 24 L65 104" stroke="rgba(60,30,10,.25)" strokeWidth=".8" fill="none" />
          <circle cx="60" cy="22" r="4.5" fill={HOLE} />
          <path d="M46 112 H74 L76 148 H44 Z" fill="url(#pt-steel)" />
          <path d="M48 122 H72 M47 132 H73" stroke="rgba(0,0,0,.35)" strokeWidth="1.1" fill="none" />
          <path d="M44 148 H76 L82 214 Q60 226 38 214 Z" fill="url(#pt-bristle)" />
          <path d="M42 196 H78 L82 214 Q60 226 38 214 Z" fill="var(--c-accent)" />
          <path d="M42 196 H78 L82 214 Q60 226 38 214 Z" fill="url(#pt-shade)" stroke="none" opacity=".5" />
          <path d="M50 152 L47 206 M58 152 V212 M66 152 L68 212 M73 152 L77 206" stroke="rgba(0,0,0,.18)" strokeWidth=".9" fill="none" />
        </g>
      )}
      {name === "drill" && (
        <g {...edge}>
          <path d="M44 8 H76 Q82 8 82 15 V92 Q82 100 74 100 H46 Q38 100 38 92 V15 Q38 8 44 8 Z" fill="url(#pt-rubber)" />
          <path d="M42 36 H78 M42 44 H78 M42 52 H78 M42 60 H78 M42 68 H78 M42 76 H78 M42 84 H78" stroke="rgba(255,255,255,.13)" strokeWidth="1" fill="none" />
          <circle cx="60" cy="21" r="4.5" fill={HOLE} />
          <path d="M26 100 H94 V156 Q94 166 84 166 H36 Q26 166 26 156 Z" fill="var(--c-accent)" />
          <path d="M26 100 H94 V156 Q94 166 84 166 H36 Q26 166 26 156 Z" fill="url(#pt-shade)" stroke="none" />
          <path d="M34 112 H86 M34 120 H86 M34 128 H86" stroke="rgba(0,0,0,.28)" strokeWidth="2" fill="none" />
          <rect x="42" y="166" width="36" height="30" rx="3" fill="url(#pt-steel)" />
          <path d="M44 174 H76 M44 182 H76 M44 190 H76" stroke="rgba(0,0,0,.3)" strokeWidth="1" fill="none" />
          <path d="M54 196 H66 L62 226 H58 Z" fill="url(#pt-steelV)" />
          <path d="M56 204 l6 4 M56 212 l6 4" stroke="rgba(0,0,0,.4)" strokeWidth="1" fill="none" />
        </g>
      )}
      {name === "wrench" && (
        <g {...edge}>
          <path d="M51 8 H69 Q71 8 71 10 V152 H49 V10 Q49 8 51 8 Z" fill="url(#pt-steel)" />
          <circle cx="60" cy="20" r="5" fill={HOLE} />
          <path d="M36 150 H84 Q98 168 88 192 Q84 204 74 210 L72 184 H48 L46 210 Q36 204 32 192 Q22 168 36 150 Z" fill="url(#pt-steel)" />
          <path d="M48 184 H72 V212 H48 Z" fill={HOLE} stroke="none" opacity=".55" />
          <path d="M52 40 V140" stroke="rgba(255,255,255,.75)" strokeWidth="1.6" fill="none" />
          <path d="M56 100 q0 -6 4 -6 h6 M54 112 h12" stroke="rgba(0,0,0,.4)" strokeWidth="1" fill="none" />
        </g>
      )}
      {name === "bulb" && (
        <g {...edge}>
          <circle cx="60" cy="118" r="62" fill="url(#pt-glow)" stroke="none" />
          <path d="M60 0 V48" stroke="#222" strokeWidth="3" fill="none" />
          <circle cx="60" cy="19" r="4.5" fill={HOLE} stroke="none" />
          <path d="M48 48 H72 V80 H48 Z" fill="url(#pt-brass)" />
          <path d="M48 56 H72 M48 63 H72 M48 70 H72" stroke="rgba(0,0,0,.35)" strokeWidth="1.2" fill="none" />
          <path d="M50 80 C 26 100 20 128 36 154 C 46 172 74 172 84 154 C 100 128 94 100 70 80 Z" fill="url(#pt-glass)" stroke="rgba(0,0,0,.25)" />
          <path d="M52 84 V118 M68 84 V118" stroke="rgba(0,0,0,.45)" strokeWidth="1.1" fill="none" />
          <path d="M52 118 q4 -12 8 0 q4 12 8 0" stroke="var(--c-accent)" strokeWidth="2.2" fill="none" />
          <path d="M40 110 Q38 128 46 146" stroke="rgba(255,255,255,.85)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      )}
      {name === "saw" && (
        <g {...edge}>
          <path d="M40 6 H80 Q92 6 92 18 V56 Q92 68 80 68 H40 Q28 68 28 56 V18 Q28 6 40 6 Z" fill="url(#pt-wood)" />
          <rect x="46" y="22" width="28" height="26" rx="13" fill={HOLE} />
          <circle cx="60" cy="60" r="0.1" fill="none" />
          <path d="M36 68 H84 V212 L36 230 Z" fill="url(#pt-steelV)" />
          <path d="M36 68 H84 V212 L36 230 Z" fill="url(#pt-shade)" stroke="none" opacity=".4" />
          <path d={teeth()} fill="url(#pt-steelV)" />
          <circle cx="44" cy="76" r="3" fill="url(#pt-brass)" />
          <circle cx="44" cy="96" r="3" fill="url(#pt-brass)" />
          <path d="M44 120 H78 M44 140 H70" stroke="rgba(0,0,0,.18)" strokeWidth="1" fill="none" />
        </g>
      )}
    </svg>
  );
}
