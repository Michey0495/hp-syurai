import { ImageResponse } from "next/og";

export const alt = "衆來 - 北海道帯広市のラーメン";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0C0A08",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 120,
            color: "#F5F0E8",
            letterSpacing: "0.15em",
            marginBottom: 20,
          }}
        >
          衆來
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#C4A24E",
            letterSpacing: "0.3em",
          }}
        >
          名店の味を、この地で継ぐ
        </div>
        <div
          style={{
            fontSize: 18,
            color: "#A09888",
            letterSpacing: "0.2em",
            marginTop: 30,
          }}
        >
          北海道帯広市 | 自家製麺・豚骨魚介ラーメン
        </div>
      </div>
    ),
    { ...size }
  );
}
