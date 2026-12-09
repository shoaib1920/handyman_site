import { ImageResponse } from "next/og";
import { business as b } from "@/config/business";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the brand "screw" in the accent colour. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: b.colors.ink, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: b.colors.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 30, height: 7, background: b.colors.ink, transform: "rotate(-35deg)", borderRadius: 3 }} />
        </div>
      </div>
    ),
    size,
  );
}
