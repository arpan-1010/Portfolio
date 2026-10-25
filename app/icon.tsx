import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #14a38f 0%, #0f6b63 100%)",
        color: "#ffffff",
        fontSize: 230,
        fontWeight: 700,
        letterSpacing: -8,
        borderRadius: 112,
      }}
    >
      AM
    </div>,
    { ...size },
  );
}