import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Ship private drawing files with the download route when deployed (never served statically).
  outputFileTracingIncludes: { "/api/downloads/[token]": ["./private-files/**/*"] },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
