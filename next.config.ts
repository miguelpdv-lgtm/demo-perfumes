import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root (a stray lockfile lives in the parent Downloads dir).
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Transpile the 3D stack for clean ESM interop.
  transpilePackages: ["three"],
};

export default nextConfig;
