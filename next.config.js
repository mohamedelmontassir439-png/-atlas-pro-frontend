/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    API_URL: process.env.API_URL || 'https://web-production-b4ae4.up.railway.app',
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.API_URL || 'https://web-production-b4ae4.up.railway.app'}/api/:path*`,
      },
    ]
  },
}
module.exports = nextConfig
