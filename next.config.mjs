/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["192.168.0.138", "localhost:3000"],
};

export default nextConfig;
