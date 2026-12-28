/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  experimental: {
    partialPrefetching: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "commons.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "vivekanandahouse.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.indianexpress.com",
        pathname: "/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "@tailwindcss/turbopack": {
        loaders: [],
      },
    },
  },
};

export default nextConfig;