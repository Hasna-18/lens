/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: [
        ...(Array.isArray(config.watchOptions?.ignored) ? config.watchOptions.ignored : []),
        '**/data/**',
        '**/public/uploads/**',
        '**/.git/**',
      ],
    };
    return config;
  },
  async redirects() {
    return [
      {
        source: '/admin/register',
        destination: '/admin/login',
        permanent: false,
      },
      {
        source: '/admin/forgot-password',
        destination: '/admin/login',
        permanent: false,
      },
      {
        source: '/admin/reset-password',
        destination: '/admin/login',
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
