/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // enables `next export` for GitHub Pages
  trailingSlash: true,
  images: { unoptimized: true },
};

module.exports = nextConfig;
