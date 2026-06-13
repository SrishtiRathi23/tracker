/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true
  },
  experimental: {
    cpus: 1,
    webpackBuildWorker: false,
    workerThreads: true
  }
};

export default nextConfig;
