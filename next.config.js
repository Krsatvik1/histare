/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dev-histare.netlify.app',
      },
    ],
  },
  async redirects() {
    return [
      // Terms page moved from /term to /terms; Privacy Policy now has its own page.
      { source: '/term', destination: '/terms', permanent: true },
      // The All Works gallery was removed (revision C3). Artwork detail pages stay.
      { source: '/works', destination: '/', permanent: false },
    ];
  },
};

module.exports = nextConfig;
