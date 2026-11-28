import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days cache
  },
  allowedDevOrigins: ['192.168.29.78', '172.20.10.8', '192.168.52.63'],
  // Old numbered project URLs → named slugs, so existing links keep working
  async redirects() {
    return [
      { source: '/work/project-01', destination: '/work/planefold', permanent: true },
      { source: '/work/project-02', destination: '/work/klenzaa', permanent: true },
      { source: '/work/project-03', destination: '/work/saheli', permanent: true },
    ];
  },
};

export default nextConfig;
