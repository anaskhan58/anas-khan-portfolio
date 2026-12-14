import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Shared social-card renderer (1200×630). Uses the bundled default font, so
 * no network request is made at build time.
 */
export function renderOgImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0b0e",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, rgba(123,147,255,0.28), transparent 45%), radial-gradient(circle at 100% 100%, rgba(167,139,250,0.22), transparent 40%)",
          color: "#e8e9ed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #7b93ff, #a78bfa)",
              color: "#0a0b0e",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            AK
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 600 }}>{siteConfig.name}</div>
            <div style={{ fontSize: 22, color: "#a1a6b1" }}>Engineering Portfolio</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, color: "#7b93ff", letterSpacing: 4, textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 48 ? 58 : 72, fontWeight: 700, lineHeight: 1.08, marginTop: 16, maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 28, color: "#a1a6b1", marginTop: 22, maxWidth: 980, lineHeight: 1.35 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8a909c" }}>
          <div>{`${siteConfig.education.institutionShort} · ${siteConfig.education.graduationYear}`}</div>
          <div>AI and Software Engineering</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
