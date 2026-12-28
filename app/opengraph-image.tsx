import { ImageResponse } from "next/og";
import { logoFullName } from "./data/logoFullName";

export const alt = "Elijah Opeyemi, UI/UX Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The logo as an image address the share image can draw
const logo = `data:image/svg+xml;base64,${Buffer.from(logoFullName).toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0b0b0c",
          color: "#f2f0eb",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        {/* Top: label */}
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#9a9893" }}>
          PORTFOLIO
        </div>

        {/* Middle: the full name logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={1040} height={194} alt="" />

        {/* Bottom: role (PLACEHOLDER, change when you decide your label) */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 16,
              height: 16,
              background: "#ff4d1f",
              borderRadius: 8,
            }}
          />
          <div style={{ marginLeft: 20, fontSize: 36, color: "#f2f0eb" }}>
            UI/UX Designer
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}