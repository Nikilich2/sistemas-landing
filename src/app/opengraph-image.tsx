import { ImageResponse } from "next/og";
import { PROFILE_CONFIG } from "@/data/portfolio";

export const alt = `${PROFILE_CONFIG.name} — ${PROFILE_CONFIG.role.es}`;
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0C0F12",
          color: "#EDF1F5",
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          border: "1px solid #222B35",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #202933",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#13181E",
                border: "1px solid #2DC096",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#2DC096",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              {PROFILE_CONFIG.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "20px", fontWeight: 600, color: "#EDF1F5" }}>
                {PROFILE_CONFIG.name}
              </span>
              <span style={{ fontSize: "14px", color: "#8B99A8" }}>
                {PROFILE_CONFIG.role.es}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              borderRadius: "999px",
              backgroundColor: "#13181E",
              border: "1px solid #26313D",
              color: "#A2AEBB",
              fontSize: "14px",
              letterSpacing: "0.08em",
            }}
          >
            PORTFOLIO · ES / EN
          </div>
        </div>

        {/* Center editorial block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              width: "64px",
              height: "5px",
              borderRadius: "3px",
              backgroundColor: "#2DC096",
            }}
          />
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#EDF1F5",
            }}
          >
            Sistemas de gestión a medida para operaciones reales.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#9AA7B5",
            }}
          >
            ERP modular · Control de stock multi-depósito · Facturación electrónica · CRM B2B
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #202933",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "12px", color: "#6F7D8C", letterSpacing: "0.08em" }}>
                ESPECIALIDAD
              </span>
              <span style={{ fontSize: "16px", color: "#D7E0E8", fontWeight: 500 }}>
                ERP · Stock · CRM · Facturación
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "12px", color: "#6F7D8C", letterSpacing: "0.08em" }}>
                ARQUITECTURA
              </span>
              <span style={{ fontSize: "16px", color: "#D7E0E8", fontWeight: 500 }}>
                Next.js · TypeScript · Firebase · Vercel
              </span>
            </div>
          </div>

          <span style={{ fontSize: "16px", color: "#2DC096", fontWeight: 600 }}>
            {(
              process.env.NEXT_PUBLIC_SITE_URL?.trim() || PROFILE_CONFIG.siteUrl
            )
              .replace(/^https?:\/\//, "")
              .replace(/\/$/, "")}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
