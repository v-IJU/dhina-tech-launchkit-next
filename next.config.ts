import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Docker builds set STANDALONE=1 for a small image (see Dockerfile). Amplify / Vercel: leave unset.
  output: process.env.STANDALONE === '1' ? 'standalone' : undefined,
  poweredByHeader: false,
};

export default nextConfig;
