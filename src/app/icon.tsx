import { ImageResponse } from "next/og";
import { PROFILE_CONFIG } from "@/data/portfolio";

export const size = {
  width: 32,
  height: 32,
};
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
          backgroundColor: "#0C0F12",
          color: "#2DC096",
          borderRadius: "7px",
          border: "1px solid #24303B",
          fontSize: "14px",
          fontWeight: 700,
          letterSpacing: "0.04em",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {PROFILE_CONFIG.monogram}
      </div>
    ),
    { ...size }
  );
}
