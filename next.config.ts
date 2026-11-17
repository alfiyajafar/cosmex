
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "https://gibraltar-seasonal-sip-lancaster.trycloudflare.com",
  ],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gmzvhpzfyjmxkxaxlvno.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
