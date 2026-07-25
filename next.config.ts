import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow local placeholder SVGs to render via next/image.
    // Replace with real JPG/PNG/WEBP assets in production for best performance.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
