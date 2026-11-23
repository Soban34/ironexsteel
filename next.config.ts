import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep `import img from './x.jpg'` returning a plain URL string (same as Vite)
  images: { disableStaticImages: true },
};

export default nextConfig;
