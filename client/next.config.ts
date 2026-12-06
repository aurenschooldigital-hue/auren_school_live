import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,

  // /sitemap.xml -> backend sitemap (browser/Google ku URL maaraadhu)
  async rewrites() {
    const apiUrl = (
      process.env.API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      ""
    ).replace(/\/+$/, "");
    if (!apiUrl) return [];

    return [
      {
        source: "/sitemap.xml",
        destination: `${apiUrl}/api/auren/sitemap.xml`,
      },
    ];
  },

  images: {
    loaderFile: "./image-loader.ts",
    formats: ["image/webp"],
    qualities: [90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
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