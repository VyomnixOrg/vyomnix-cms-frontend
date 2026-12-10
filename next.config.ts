import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  distDir: process.env.VINYAS_LOCAL_NEXT_DIST_DIR || ".next",
  async rewrites() {
    const api = (process.env.CMS_API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");
    return [
      { source: "/api/:path*", destination: `${api}/api/:path*` },
      { source: "/graphql", destination: `${api}/graphql` },
      { source: "/public/:path*", destination: `${api}/public/:path*` },
    ];
  },
};

export default nextConfig;
