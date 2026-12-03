import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath = "/atelier-furniture-studio";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isPages
    ? {
        output: "export",
        basePath: pagesBasePath,
        assetPrefix: pagesBasePath,
        trailingSlash: true,
      }
    : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
