import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      { hostname: "res.cloudinary.com" },
      { hostname: "img.freepik.com" },
    ],
  },
};

export default nextConfig;
