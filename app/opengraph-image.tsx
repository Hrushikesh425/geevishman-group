import { ImageResponse } from "next/og";
import { SITE_BRAND_NAME } from "@/lib/site";

export const alt = `${SITE_BRAND_NAME} | Building Businesses. Empowering Industries.`;
export const size = { width: 1200, height: 630 };
export const runtime = "edge";
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #f8fbff 0%, #ffffff 55%, #eefaf5 100%)", color: "#102a43" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", width: 58, height: 58, alignItems: "center", justifyContent: "center", borderRadius: 18, background: "#0b3d91", color: "white", fontSize: 30, fontWeight: 700 }}>G</div>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>{SITE_BRAND_NAME}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3 }}>Building Businesses.</div>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3, color: "#0b3d91" }}>Empowering Industries.</div>
        <div style={{ fontSize: 30, color: "#52677d" }}>Nine sectors. One standard of care.</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: "#0e9f6e", fontWeight: 600 }}>geevishman.com</div>
    </div>,
    size,
  );
}
