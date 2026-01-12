import type { NextConfig } from "next";
// @ts-ignore
import withPWA from "next-pwa";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // aktifkan ini agar error Turbopack hilang
  turbopack: {},

  // tetap gunakan webpack agar next-pwa berjalan
  webpack: (config) => {
    return config;
  },
};

// bungkus dengan PWA
export default withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
})(nextConfig);