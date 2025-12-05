import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["prisma", "mongodb", "@prisma/client"],
  transpilePackages: [".prisma"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bhamashastorage.blob.core.windows.net",
        pathname: "/images/**",
      },
    ],
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
