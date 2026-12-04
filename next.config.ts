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

const nextConfig: NextConfig = {
  allowedDevOrigins: lanAddresses,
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
