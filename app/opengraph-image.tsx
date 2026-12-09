import { ImageResponse } from "next/og";

export const alt =
  "Karthikeyan R. — Aspiring Data Engineer & Full Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          color: "#F5F0E8",
          padding: "56px 64px",
          border: "1px solid #1C1C1C",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.2em",
            color: "#D4B483",
          }}
        >
          <span>KARTHIKEYAN®</span>
          <span style={{ color: "#A69F94" }}>PORTFOLIO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.2em",
              color: "#D4B483",
            }}
          >
            ASPIRING DATA ENGINEER &amp; FULL STACK DEVELOPER
          </div>
          <div
            style={{
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#F5F0E8",
            }}
          >
            KARTHIKEYAN R.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#A69F94",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Building my future through data, code and meaningful digital
            experiences.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245, 240, 232, 0.14)",
            paddingTop: 24,
            fontSize: 20,
            color: "#A69F94",
          }}
        >
          <span>Coimbatore, Tamil Nadu, India</span>
          <span style={{ color: "#F5F0E8" }}>
            SNS College of Technology • B.E. ECE
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
