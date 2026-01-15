/** @type {import("next").NextConfig} */ 
const nextConfig = { 
  basePath: '', 
  output: 'export', 
  assetPrefix: '', 
  typescript: { 
    ignoreBuildErrors: true, 
  }, 
  images: { 
    unoptimized: true, 
  }, 
} 
export default nextConfig 
