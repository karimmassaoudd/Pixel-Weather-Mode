import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    localPatterns: [
      {
        pathname: "/api/preview",
        search: "t=*",
      },
    ],
  },

  webpack: (config, { isServer }) => {
    // Externalize native modules for server-side builds
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push("@napi-rs/canvas");
    }
    return config;
  },
};

export default nextConfig;
