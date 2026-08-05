import type { NextConfig } from "next";

/**
 * Next.js configuration.
 *
 * Notes for whoever inherits this file:
 * - `reactStrictMode` stays on; the 3D scene and animation providers are
 *   written to be strict-mode-safe (idempotent mount/unmount).
 * - Security headers implement the brief's "CSP headers" / "Security"
 *   requirements (section 11) at the edge, so every route gets them without
 *   each page having to think about it.
 * - Image remote patterns are intentionally empty. Add your CMS/media host
 *   here once section 8 (CMS) is wired to real storage (e.g. S3, Cloudinary).
 */
const contentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval';
  style-src 'self' 'unsafe-inline' fonts.googleapis.com;
  img-src 'self' data: blob:;
  font-src 'self' data: fonts.gstatic.com;
  media-src 'self' d8j0ntlcm91z4.cloudfront.net;
  connect-src 'self';
  frame-ancestors 'none';
`
  .replace(/\s{2,}/g, " ")
  .trim();

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
