import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Placeholder touch icon — replace with brand guidelines. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#3A3C3E",
          color: "#FFFFFF",
          fontSize: 48,
          fontWeight: 600,
        }}
      >
        CH
      </div>
    ),
    { ...size },
  );
}
