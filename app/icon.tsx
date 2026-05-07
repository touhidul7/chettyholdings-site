import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Placeholder favicon — replace with brand asset from design guidelines. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#171717",
          color: "#fafafa",
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        CH
      </div>
    ),
    { ...size },
  );
}
