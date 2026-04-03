import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,
  images: {
    unoptimized: true,
  },
  output: "standalone",
};

export default nextConfig;
