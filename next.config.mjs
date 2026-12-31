/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimisations de performances
  compress: true,
  reactStrictMode: true,
  devIndicators: false,

  // Les deux langues ont chacune un document racine et partagent la page 404.
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  
  // Optimisation des images
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  
  // Headers de sécurité et performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
        ],
      },
      {
        source: '/:folder(strasbourg|captures)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/:file(Paul_Claus_CV|Paul_Claus_CV_ATS).pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  
  // Les anciennes cartes Twitter et Open Graph partagent la même illustration.
  async rewrites() {
    return [{ source: '/twitter-image', destination: '/opengraph-image' }];
  },

  async redirects() {
    return [
      {
        source: '/cv',
        destination: '/Paul_Claus_CV.pdf',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
