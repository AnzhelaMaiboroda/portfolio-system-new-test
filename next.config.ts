import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub-вхід Keystatic у розробці повертає на 127.0.0.1, а не на localhost
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  // Storybook використовує відносні шляхи (./sb-manager/...), тому відкривати
  // його треба з /storybook/index.html, інакше ресурси шукаються від кореня.
  async redirects() {
    return [
      { source: "/storybook", destination: "/storybook/index.html", permanent: false },
    ];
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
