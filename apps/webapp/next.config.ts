import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@gym/ui", "@gym/types"],
};

export default nextConfig;
