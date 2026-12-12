import { ImageResponse } from "next/og";

// Next serves this at /opengraph-image and wires the <meta> tags automatically.
// Satori (the renderer) supports a subset of CSS: any element with more than
// one child needs an explicit display:flex, and there is no cascade.
export const alt =
  "NoctFinance — lend and borrow on-chain, without broadcasting your balance sheet";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050706",
          backgroundImage:
            "radial-gradient(1100px 420px at 50% 112%, rgba(52,211,120,0.2), transparent 70%)",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              background: "linear-gradient(135deg, #22d3ee, #a3e635)",
            }}
          />
          <div style={{ fontSize: 34, color: "#fafafa", letterSpacing: -0.5 }}>
            NoctFinance
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              lineHeight: 1.12,
              color: "#fafafa",
              letterSpacing: -2,
            }}
          >
            <div>Lend and borrow</div>
            <div style={{ display: "flex", gap: 16 }}>
              <span>on-chain</span>
              <span style={{ color: "#a3e635" }}>without broadcasting</span>
            </div>
            <div>your balance sheet.</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 24,
            color: "rgba(250,250,250,0.55)",
          }}
        >
          <div>confidential positions</div>
          <div style={{ color: "rgba(250,250,250,0.25)" }}>·</div>
          <div>attested execution</div>
          <div style={{ color: "rgba(250,250,250,0.25)" }}>·</div>
          <div>built on Vela</div>
        </div>
      </div>
    ),
    size,
  );
}
