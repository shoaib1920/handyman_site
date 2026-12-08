import { ImageResponse } from "next/og";
import { business as b } from "@/config/business";

export const alt = b.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: b.colors.ink, color: b.colors.paper, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, letterSpacing: 6 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: b.colors.accent }} />
          {b.logoText} {b.logoSub}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 900, lineHeight: 0.95, textTransform: "uppercase" }}>
          <span>{b.heroLines[0]}</span>
          <span style={{ color: b.colors.accent }}>{b.heroLines[1]} {b.heroLines[2]}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 36 }}>
          <span>{b.city} &amp; {b.region}</span>
          <span style={{ color: b.colors.accent }}>{b.phone}</span>
        </div>
      </div>
    ),
    size,
  );
}
