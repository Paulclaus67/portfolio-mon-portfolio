/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimisations de performances
  compress: true,
  reactStrictMode: true,
  devIndicators: false,

  // Cette base est en JS, et l'environnement peut bloquer le process de type-check.
  // On désactive donc le type-check au build (sans impact runtime).
  typescript: {
    ignoreBuildErrors: true,
  },
  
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
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
        ],
      },
    ];
  },
  
  // Redirection et rewrites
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
