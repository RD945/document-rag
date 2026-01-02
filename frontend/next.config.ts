import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable CORS for API requests to backend
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8000/:path*',
      },
    ];
  },
};

export default nextConfig;
