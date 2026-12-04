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
