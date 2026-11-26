/** @type {import('next').NextConfig} */
// BASE_PATH is only needed when the site is served from a sub-path,
// e.g. https://<user>.github.io/creaf-ics  ->  BASE_PATH=/creaf-ics
// For an organization site (https://creaf-ics.github.io) leave it empty.
const basePath = process.env.BASE_PATH || '';

const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

module.exports = nextConfig;
