import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@gym/ui",
    "@gym/types",
    "three",
    "@react-three/fiber",
    "@react-three/drei",
    "@react-three/postprocessing",
  ],
};

export default nextConfig;
