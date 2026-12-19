import { networkInterfaces } from 'node:os';
import type { NextConfig } from 'next';

const basePath = process.env.MEC_TARGET === 'linode' ? '/dummy/dummy-home' : '';

const localNetworkAddresses = Object.values(networkInterfaces())
  .flatMap(interfaces => interfaces ?? [])
  .filter(address => address.family === 'IPv4' && !address.internal)
  .map(address => address.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: localNetworkAddresses,
  basePath,
  output: 'standalone',
  env: { NEXT_PUBLIC_MEC_BASE_PATH: basePath },
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', 'motion', 'recharts'],
    inlineCss: false,
  },
  async headers() {
    return [
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/icons/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }],
      },
      {
        source: '/company-logos/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }],
      },
      {
        source: '/awards/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }],
      },
      {
        source: '/career-paths/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }],
      },
      {
        source: '/:asset(mec-shield\\.png|footer-logo\\.png|og\\.png|hero-poster\\.webp|student-[0-9]+\\.webp|student-[0-9]+\\.png|mec-animated-steps\\.mp4|mec-animated-steps-mobile\\.mp4|mec-animated-steps-poster\\.webp|mec-campus-hero-desktop\\.mp4|mec-campus-hero-mobile\\.mp4)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }],
      },
    ];
  },
  images: {
    formats: ['image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'www.madrascollege.ac.in', pathname: '/bucket/**' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.21st.dev', pathname: '/assets/**' },
      { protocol: 'https', hostname: 'images.pexels.com', pathname: '/photos/**' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
};

export default nextConfig;
