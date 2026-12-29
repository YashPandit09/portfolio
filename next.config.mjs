import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Preserve links to the former standalone competitor case study and its sharing image.
  async redirects() {
    // An empty wildcard adds a trailing slash and an extra redirect on Amplify.
    return ['', '/opengraph-image'].map((suffix) => ({
      source: '/projects/ai-competitor-analysis' + suffix,
      destination: '/projects/ai-product-intelligence' + suffix,
      permanent: true,
    }));
  },
  // Pin the project root so stray lockfiles in parent folders can't
  // confuse Turbopack's root inference (breaks the client manifest).
  turbopack: { root: __dirname },
};

export default nextConfig;
