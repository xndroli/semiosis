/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@semiosis/shared'],

  // Environment variables
  env: {
    KERNEL_URL: process.env.KERNEL_URL || 'http://localhost:8000',
  },

  // Development settings
  webpack: (config) => {
    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 300,
    };
    return config;
  },
};

module.exports = nextConfig;
