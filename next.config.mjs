// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   cacheComponents: false,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },

//   images: {
//     remotePatterns: [
//       { protocol: 'https', hostname: '**' }
//     ]
//   },
//   async rewrites() {
//     return [
//       {
//         source: '/uploads/:path*',
//         destination: '/api/uploads/:path*'
//       }
//     ]
//   }
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: false,

  // middleware.js buffers /api bodies and cuts them at 10 MB by default,
  // which would damage a 10 MB CV sent with the application form
  experimental: {
    proxyClientMaxBodySize: '11mb'
  },

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' }
    ]
  },

  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: '/api/uploads/:path*'
      }
    ]
  }
};

export default nextConfig;
