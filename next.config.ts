import type { NextConfig } from "next";

const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

const nextConfig: NextConfig = {
  // Força webpack (necessário para next-pwa no Next.js 16)
  turbopack: {},
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

module.exports = withPWA(nextConfig);
