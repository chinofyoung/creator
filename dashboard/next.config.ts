import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['trash'],
  experimental: { agentUpgrade: false },
};

export default nextConfig;
