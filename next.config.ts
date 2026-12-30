import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["firebase-admin", "@google-cloud/firestore"],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
