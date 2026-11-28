import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
