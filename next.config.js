/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  // Two general articles made way for the project notes.
  redirects: async () => ['building-scalable-fastapi', 'ml-model-deployment-production'].map((slug) => ({ source: `/blog/${slug}`, destination: '/blog', permanent: false })),
};

module.exports = nextConfig;
