import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@quantflow/ui", "@quantflow/db"]
};

export default nextConfig;
