/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/notifications',
        destination: 'http://20.207.122.201/evaluation-service/notifications',
      },
      {
        source: '/api/logs',
        destination: 'http://20.207.122.201/evaluation-service/logs',
      },
      {
        source: '/api/register',
        destination: 'http://20.207.122.201/evaluation-service/register',
      },
      {
        source: '/api/auth',
        destination: 'http://20.207.122.201/evaluation-service/auth',
      },
    ];
  },
};

export default nextConfig;
