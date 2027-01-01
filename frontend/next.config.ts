import type { NextConfig } from 'next';

// GitHub Pages can only serve static files, so the export build drops the
// server-only routes (see scripts/export-static.mjs) and is served from a
// project sub-path. Local dev and server deploys keep the full app untouched.
const isStaticExport = process.env.STATIC_EXPORT === 'true';
// A custom domain serves the project site from the domain root (no sub-path),
// while the default github.io URL serves it under the repository name.
const useCustomDomain = process.env.CUSTOM_DOMAIN === 'true';
const basePath = useCustomDomain ? '' : process.env.BASE_PATH || '/adhikaribipul-website';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Inlined into the bundle so `lib/asset.ts` can prefix plain <img> sources.
  // Metadata paths are left unprefixed — Next adds `basePath` to those itself.
  env: {
    NEXT_PUBLIC_BASE_PATH: isStaticExport ? basePath : '',
  },
  ...(isStaticExport
    ? {
        output: 'export' as const,
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
