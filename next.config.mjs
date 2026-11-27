/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep production builds from overwriting files served by the dev server.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  // Keep the server DOM parser in Node.js; bundling its DOM dependencies breaks them.
  serverExternalPackages: ['linkedom'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cms.viator.com.ua',
      },
    ],
  },
  devIndicators: false,
};

export default nextConfig;
