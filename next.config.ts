import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This app now lives under the Disha workspace. Pin the Turbopack root to
  // this package so it resolves `next` from the local node_modules instead of
  // walking up to a parent folder that does not have it installed.
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Performance optimizations handled by Next.js 16+ automatically
  productionBrowserSourceMaps: false,
  
  // Image optimization
  images: {
    // Serve originals directly — live host returns 402 on /_next/image for many
    // assets (partners, testimonials), which shows as broken images in the UI.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
        port: '',
        pathname: '/api/portraits/**',
      },
      {
        protocol: 'https',
        hostname: 'hirekarma-hk-migrated.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.s3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.s3.*.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 85],
    minimumCacheTTL: 31536000,
  },

  // Headers for caching
  async headers() {
    return [
      {
        source: '/hirekarma_ui/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
