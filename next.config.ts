import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // A cover never changes once saved, so browsers can keep it for a month.
  headers: async () => [
    {
      source: "/covers/:file*",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    },
  ],
};

export default nextConfig;
