import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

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
          background: "linear-gradient(135deg, #8b5cf6 0%, #4f46e5 60%, #0ea5e9 100%)",
          color: "#ffffff",
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: -1,
          borderRadius: 16,
        }}
      >
        SS
      </div>
    ),
    size,
  );
}
