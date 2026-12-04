import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack is disabled here. We use Webpack because Turbopack
  // panics with Tailwind v4 on Windows. It will be re-enabled once
  // Next.js stabilizes the integration.
};

export default nextConfig;