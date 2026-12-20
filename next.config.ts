import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/MasoomehMokhtari78/forge-ai/main/docs/screenshots/**" }],
  },
};
export default nextConfig;
