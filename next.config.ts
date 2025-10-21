import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/users',
        permanent: true, // true for 308 permanent redirect, false for 307 temporary
      },
    ];
  },
};

export default nextConfig;
