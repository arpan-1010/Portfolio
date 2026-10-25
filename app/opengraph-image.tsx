import { ImageResponse } from "next/og";

export const alt = "Arpan Mondal — Full Stack, Web3 & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background:
          "linear-gradient(135deg, #0a2a2d 0%, #11112b 60%, #2a1250 100%)",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 28,
          letterSpacing: 6,
          opacity: 0.6,
        }}
      >
        PORTFOLIO
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 120,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          Arpan Mondal
        </div>
        <div
          style={{ display: "flex", fontSize: 44, marginTop: 24, opacity: 0.8 }}
        >
          Full Stack · Web3 · AI Engineer
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 28, opacity: 0.6 }}>
        M.Tech CSE · IIIT Guwahati
      </div>
    </div>,
    { ...size },
  );
}