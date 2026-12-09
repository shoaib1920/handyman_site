import { ImageResponse } from "next/og";
import { business as b } from "@/config/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon: the brand "screw" in the accent colour. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: b.colors.ink, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 0 }}>
        <div style={{ width: 124, height: 124, borderRadius: 62, background: b.colors.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 86, height: 20, background: b.colors.ink, transform: "rotate(-35deg)", borderRadius: 8 }} />
        </div>
      </div>
    ),
    size,
  );
}
