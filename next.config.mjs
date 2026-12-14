/** Configuration Next.js : export 100 % statique (hébergeable gratuitement partout) */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
