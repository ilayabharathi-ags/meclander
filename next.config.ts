import type { NextConfig } from 'next';

const nextConfig: NextConfig = process.env.MEC_TARGET === 'linode'
  ? { basePath: '/dummy/dummy-home', output: 'standalone', images: { unoptimized: true } }
  : { images: { unoptimized: true } };

export default nextConfig;
