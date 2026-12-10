/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/blog/business',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['radix-ui', 'lucide-react', 'fumadocs-core'],
  },
};

export default nextConfig;
