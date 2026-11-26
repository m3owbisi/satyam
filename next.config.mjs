import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {import('next').NextConfig} */
const nextConfig = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    output: 'export',
    // Directory indexes work on conventional hosts without route rewrites.
    trailingSlash: true,
    // Serve bundled originals; a static host has no Next.js image optimizer.
    images: { unoptimized: true },
    // Relative asset paths only for the static production export; dev uses default paths.
    ...(isDev
      ? { allowedDevOrigins: ['192.168.0.20'] }
      : { assetPrefix: '.' }),
    turbopack: { root: process.cwd() },
  };
};

export default nextConfig;
