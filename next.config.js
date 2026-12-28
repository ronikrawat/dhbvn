/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactCompiler: true,
  experimental: {
    agentUpgrade: 'security',
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'dhbvn.powercutstatus.in' }],
        destination: 'https://www.dhbvnpowercut.in/:path*',
        permanent: true,
      },
      {
        source: '/rohtak',
        destination: '/',
        permanent: true,
      },
      {
        source: '/gurgaon',
        destination: '/gurugram',
        permanent: true,
      },
      {
        source: '/gurgaon/history',
        destination: '/gurugram/history',
        permanent: true,
      },
      {
        source: '/gurgaon/:sector',
        destination: '/gurugram/:sector',
        permanent: true,
      },
      {
        source: '/ballabgarh',
        destination: '/faridabad/ballabgarh',
        permanent: true,
      },
      {
        source: '/dharuhera',
        destination: '/rewari/dharuhera',
        permanent: true,
      },
      {
        source: '/narnaul',
        destination: '/mahendargarh/narnaul',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // Rewrites for .well-known paths (Next.js dot-prefixed route workaround)
      {
        source: '/.well-known/api-catalog',
        destination: '/api/well-known/api-catalog',
      },
      {
        source: '/.well-known/agent-skills/index.json',
        destination: '/api/well-known/agent-skills',
      },
      {
        source: '/.well-known/mcp/server-card.json',
        destination: '/api/well-known/mcp/server-card',
      },
      // Existing analytics rewrites
      {
        source: '/api/data/:match*',
        destination: 'https://dhbvn.vercel.app/_vercel/insights/:match*',
      },
    ];
  },

  async headers() {
    return [
      {
        // Link headers for the homepage (RFC 8288)
        source: '/',
        headers: [
          {
            key: 'Link',
            value:
              '</.well-known/api-catalog>; rel="api-catalog", </.well-known/mcp/server-card.json>; rel="mcp-server-card", </robots.txt>; rel="service-meta", </sitemap.xml>; rel="sitemap"',
          },
        ],
      },
      {
        source: '/data/feeders/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
      {
        source: '/icon.png',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, must-revalidate' }],
      },
      {
        source: '/manifest.webmanifest',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, must-revalidate' }],
      },
    ];
  },
};

module.exports = nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
