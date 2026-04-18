/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // pdfjs-dist declares `canvas` as an optional node-only dep used for
    // server-side rendering. We only run the viewer in the browser
    // (ssr: false), so alias it away to keep Vercel builds from failing.
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default nextConfig;
