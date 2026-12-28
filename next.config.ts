import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A small folder with only what the server needs, for the Dockerfile.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
