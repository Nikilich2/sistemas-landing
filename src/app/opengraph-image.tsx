import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE_CONFIG } from "@/data/portfolio";

export const alt = `${PROFILE_CONFIG.name} — ${PROFILE_CONFIG.role.es}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getKhipuMarkDataUri(): string | null {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "brand",
      "khipu-mark-128.png"
    );
    const buf = fs.readFileSync(filePath);
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const displayDomain = (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || PROFILE_CONFIG.siteUrl
  )
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
  const logoSrc = getKhipuMarkDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F5F5F7",
          color: "#1D1D1F",
          padding: "56px 68px",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {logoSrc ? (
              <img
                src={logoSrc}
                width={52}
                height={52}
                alt="Khipu"
                style={{ width: "52px", height: "52px" }}
              />
            ) : (
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "999px",
                  backgroundColor: "#1D1D1F",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "17px",
                  fontWeight: 600,
                }}
              >
                {PROFILE_CONFIG.monogram}
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 700, color: "#1D1D1F" }}>
                {PROFILE_CONFIG.name}
              </span>
              <span style={{ fontSize: "15px", color: "#5C5C60" }}>
                {PROFILE_CONFIG.role.es}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(0,0,0,0.08)",
              color: "#424245",
              fontSize: "15px",
              fontWeight: 500,
            }}
          >
            React · Firebase · Vercel
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            backgroundColor: "#FFFFFF",
            borderRadius: "28px",
            padding: "44px 48px",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#1D1D1F",
            }}
          >
            Sistemas simples a medida para ordenar tu negocio.
          </div>
          <div
            style={{
              fontSize: "23px",
              lineHeight: 1.4,
              color: "#5C5C60",
            }}
          >
            Casos reales: Calu · Aurora · Valora
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: "16px", color: "#5C5C60" }}>
            Diseño claro · Resultados medibles · Contacto directo
          </span>
          <span style={{ fontSize: "17px", color: "#0071E3", fontWeight: 600 }}>
            {displayDomain}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
