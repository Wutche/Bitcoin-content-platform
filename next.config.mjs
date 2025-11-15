/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Turbopack configuration (Next.js 16+ default)
  turbopack: {
    // Empty config to silence the warning
    // Native modules are handled automatically by Turbopack
  },
  // For webpack mode (when using --webpack flag)
  webpack: (config, { isServer }) => {
    // Exclude native modules from webpack bundling
    // x402 native module should only run on server
    if (isServer) {
      config.externals = config.externals || []
      config.externals.push({
        'lightning-x402': 'commonjs lightning-x402'
      })
    }

    return config
  },
  // Server-only packages (for Turbopack)
  serverExternalPackages: ['lightning-x402'],
}

export default nextConfig