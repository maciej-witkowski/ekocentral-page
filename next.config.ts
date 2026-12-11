import type { NextConfig } from "next";

const pages = process.env.DEPLOY_TARGET === 'pages';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: pages ? '/ekocentral-page' : '',
  images: pages
    ? { loader: 'custom', loaderFile: './imageLoader.ts' }
    : { unoptimized: true },
  env: { NEXT_PUBLIC_PAGES_PREVIEW: String(pages) },
};

export default nextConfig;
