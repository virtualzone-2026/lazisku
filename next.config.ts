// next.config.ts
import type { NextConfig } from "next";
import withPWA from "@ducanh2912/next-pwa";

const nextConfig: NextConfig = {
  async headers(){return [{source:"/thank-you",headers:[{key:"Referrer-Policy",value:"no-referrer"},{key:"Cache-Control",value:"no-store"}]},{source:"/fundraiser/stats",headers:[{key:"Referrer-Policy",value:"no-referrer"},{key:"Cache-Control",value:"no-store"}]}]},
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
  // 🚀 PERBAIKAN: Objek turbopack diletakkan di root sesuai instruksi log eror Next.js 16
  turbopack: {},
};

export default withPWA({
  dest: "public",
  cacheOnFrontEndNav: false,
  aggressiveFrontEndNavCaching: false,
  extendDefaultRuntimeCaching: true,
  workboxOptions: { runtimeCaching: [{
    urlPattern: ({sameOrigin,url}) => sameOrigin && (/^\/(thank-you|pay-qris|fundraiser\/stats|campaign)(\/|$)/.test(url.pathname) || url.pathname === "/api/fundraiser/stats"),
    handler: "NetworkOnly", method:"GET"
  }] },
  reloadOnOnline: true,
  disable: process.env.NODE_ENV === "development",
})(nextConfig);