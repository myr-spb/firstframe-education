/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export the app as static HTML (to `out/`)
  output: "export",
  // Ensure paths resolve cleanly on static hosts
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
