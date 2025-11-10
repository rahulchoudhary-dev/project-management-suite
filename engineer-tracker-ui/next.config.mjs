/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactCompiler: true,
  images: {
    domains: ['glu-agents-pm-attachments.s3.us-east-1.amazonaws.com'],
  },
};

export default nextConfig;
