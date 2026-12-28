/** @type {import('next').NextConfig} */
// Deployed on GitHub Pages under /zebis-site, so basePath is set here.
// next/image does not prepend basePath to unoptimized local images, hence
// NEXT_PUBLIC_BASE_PATH is exposed for manual image prefixes (see Cover).
// Remove basePath + this env when moving to the zebis.org custom domain.
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/zebis-site",
  env: { NEXT_PUBLIC_BASE_PATH: "/zebis-site" },
  images: { unoptimized: true },
};

export default nextConfig;
