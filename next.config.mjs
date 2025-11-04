/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    outputFileTracingRoot: undefined,
  },
  
  // Security: Disable source maps in production
  productionBrowserSourceMaps: false,
  
  // Security: Disable telemetry
  telemetry: false,
  
  // Security: Headers configuration
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none';",
          },
        ],
      },
    ]
  },
  
  // Security: Redirects for common attack paths
  async redirects() {
    return [
      {
        source: '/.env',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/phpinfo.php',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/xmlrpc.php',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/wp-admin',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/wp-login',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/admin',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/config',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/backup',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/test',
        destination: '/404',
        permanent: true,
      },
      {
        source: '/.git',
        destination: '/404',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
