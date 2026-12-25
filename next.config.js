/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  trailingSlash: true,
  // The server's Traefik rule strips the trailing "/" on admin.drcodezenna.com.
  // Next's own redirect adds it back, which loops forever, so turn that off.
  // Both URL forms are served; links and canonicals still use the "/" form.
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'utfs.io' }],
    unoptimized: true,
  },
  eslint: { ignoreDuringBuilds: true },

  // ⬇️ moved out of `experimental`
  outputFileTracingIncludes: {
    // ensure bcryptjs is copied into .next/standalone
    '/**/*': ['./node_modules/bcryptjs/**'],
  },
};

module.exports = nextConfig;
