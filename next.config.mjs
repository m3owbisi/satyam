/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Directory indexes work on conventional hosts without route rewrites.
  trailingSlash: true,
  // Serve bundled originals; a static host has no Next.js image optimizer.
  images: { unoptimized: true },
  // Resolve runtime chunks against each exported document's portable base URL.
  assetPrefix: '.',
  turbopack: { root: process.cwd() },
};

export default nextConfig;
