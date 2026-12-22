import type { NextConfig } from "next";

// GitHub Pages serves project sites under /<repo>, so the base path is set only in Actions.
const basePath = process.env.GITHUB_ACTIONS === 'true' ? '/tombola' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['192.168.1.111'],
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
