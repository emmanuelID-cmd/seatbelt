import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['172.29.160.1'],
  experimental: {
    // Vercel restores .next/cache between deployments; a reused Turbopack build
    // cache shipped a stale globals.css on 2026-12-08, so always compile fresh.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
