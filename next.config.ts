import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    domains: ["localhost"],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;