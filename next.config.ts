import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// IPv4 addresses of this machine on the local network (Wi-Fi, hotspot). Next 16 blocks dev-only
// resources for any hostname other than localhost, so a phone opening http://<laptop-ip>:3000
// would get the HTML but no working JavaScript (e.g. the mobile menu button does nothing).
// Read at startup: restart `npm run dev` after switching networks. Ignored by production builds.
const lanAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((a) => a !== undefined && a.family === "IPv4" && !a.internal)
  .map((a) => a!.address);

const isDev = process.env.NODE_ENV !== "production";

// Content-Security-Policy: what this site may load. Kept to what it actually uses:
// - scripts: own files plus Next's inline bootstrap scripts ('unsafe-inline', since the pages are
//   static and cannot carry a per-request nonce); 'wasm-unsafe-eval' for the Draco and meshopt
//   WebAssembly decoders of the 3D viewer; 'unsafe-eval' only in dev (React dev tooling).
// - workers: blob: for the Draco decoder worker. GLB textures are blob: URLs that three.js reads
//   with fetch() (connect-src) and shows as images (img-src).
// - frames: the Google Maps embed on /contact. No one may frame this site (clickjacking).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' blob: data:${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Older browsers' equivalent of frame-ancestors 'none'.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: lanAddresses,
  // HTTPS and HSTS come from the host (Vercel).
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
