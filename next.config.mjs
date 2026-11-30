/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.PORTFOLIO_VERIFY_DIR || ".next",
  typescript: { tsconfigPath: process.env.PORTFOLIO_VERIFY_TSCONFIG || "tsconfig.json" },
  images: { domains: ["api.microlink.io"] },
};
export default nextConfig;
