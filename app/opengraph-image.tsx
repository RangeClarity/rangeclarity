import { ImageResponse } from "next/og";

/**
 * Open Graph / social share image (served at /opengraph-image, used for
 * Twitter too). Nocturnal Market Intelligence brand: near-black base,
 * amber fox-eye accent, geometric fox seal. 1200x630 standard OG size.
 */
export const alt = "RangeClarity — Most charts do not deserve attention today.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const AMBER = "#E8A13D";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0B0D10",
          color: "#F2F5F9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "36px" }}>
          <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 11 L15 4 L8 21 L14 35 L32 57 L50 35 L56 21 L49 4 Z"
              stroke="#5F6673"
              strokeWidth="2.6"
            />
            <path d="M22 32 L32 45 L42 32" stroke="#5F6673" strokeWidth="2.6" />
            <path d="M23 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill={AMBER} />
            <path d="M41 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill={AMBER} />
          </svg>
          <div style={{ display: "flex", fontSize: "28px", letterSpacing: "0.14em", color: "#9AA3B4" }}>
            RANGECLARITY
          </div>
        </div>
        <div style={{ display: "flex", fontSize: "68px", fontWeight: 800, lineHeight: 1.06, letterSpacing: "-0.02em", maxWidth: "980px" }}>
          Most charts do not deserve
        </div>
        <div style={{ display: "flex", fontSize: "68px", fontWeight: 800, lineHeight: 1.06, letterSpacing: "-0.02em" }}>
          <span style={{ color: AMBER }}>attention</span>
          <span>&nbsp;today.</span>
        </div>
        <div style={{ display: "flex", fontSize: "28px", color: "#9AA3B4", marginTop: "34px", maxWidth: "940px" }}>
          Chart triage for TradingView. Attention context — never trade instructions.
        </div>
        <div
          style={{
            display: "flex",
            gap: "14px",
            marginTop: "42px",
            fontSize: "20px",
            letterSpacing: "0.16em",
            color: "#5F6673",
          }}
        >
          <span style={{ padding: "8px 16px", border: "1px solid #1E2330", borderRadius: "3px" }}>SKIP</span>
          <span style={{ padding: "8px 16px", border: "1px solid #1E2330", borderRadius: "3px" }}>WATCH</span>
          <span style={{ padding: "8px 16px", border: `1px solid ${AMBER}`, borderRadius: "3px", color: AMBER }}>
            CLEAR · RARE
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
