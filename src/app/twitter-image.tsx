import { PROFILE_CONFIG } from "@/data/portfolio";

export { default } from "./opengraph-image";
export const alt = `${PROFILE_CONFIG.name} — ${PROFILE_CONFIG.role.es}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
