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
          backgroundColor: "#1D1D1F",
          color: "#FFFFFF",
          borderRadius: "999px",
          fontSize: "15px",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        {PROFILE_CONFIG.monogram}
      </div>
    ),
    { ...size }
  );
}
