import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.title}`;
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
          padding: 72,
          color: "#f4f5fb",
          background:
            "radial-gradient(circle at 85% 15%, rgba(139,92,246,0.45), transparent 45%), radial-gradient(circle at 10% 100%, rgba(34,211,238,0.18), transparent 40%), #060814",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
              background: "linear-gradient(135deg, #8b5cf6, #4f46e5)",
            }}
          >
            SS
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#9aa6c4" }}>Available for Opportunities</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 120, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            {profile.firstName}&nbsp;
            <span style={{ color: "#a78bfa" }}>{profile.lastName}</span>
          </div>
          <div style={{ display: "flex", fontSize: 48, marginTop: 24, fontWeight: 600 }}>{profile.title}</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 20, color: "#9aa6c4" }}>
            Angular · React.js · Next.js · TypeScript · 13+ Years
          </div>
        </div>
      </div>
    ),
    size,
  );
}
