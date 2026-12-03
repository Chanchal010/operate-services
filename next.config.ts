import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  experimental: {
    cpus: 1,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },

  async redirects() {
    return [
      {
        source: "/procurement/gem-security-tender-checklist",
        destination: "/procurement/gem-manpower-tender-checklist",
        permanent: true,
      },
      {
        source: "/procurement/security-minimum-wages-west-bengal",
        destination: "/procurement/industrial-minimum-wages-west-bengal",
        permanent: true,
      },
      {
        source: "/procurement/security-minimum-wages-maharashtra",
        destination: "/procurement/industrial-minimum-wages-maharashtra",
        permanent: true,
      },
      {
        source: "/procurement/security-minimum-wages-karnataka",
        destination: "/procurement/industrial-minimum-wages-karnataka",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  trailingSlash: false,
};

export default nextConfig;
