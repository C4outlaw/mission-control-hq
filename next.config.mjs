/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
  // Serverless functions must not drag the whole repo into their bundle: the
  // Beach Bucket build and public assets alone are ~3 GB, which blew past
  // Vercel's 250 MB function limit. Only the download/webhook routes need the
  // (tiny) paid pack files.
  outputFileTracingExcludes: {
    '*': ['beachbucket-site/**', 'public/**', 'branding/**', 'posts/**', '.git/**'],
  },
  outputFileTracingIncludes: {
    '/api/download': ['packs-enc/**'],
  },
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|gif|ico|woff|woff2)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Baseline hardening. SAMEORIGIN keeps the portfolio's own iframe
        // embeds working; microphone stays self-only for Luna/transcribe.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=(self)' },
          // Security audit 2026-10-23: no script/style/connect restrictions (Stripe, analytics and
          // inline Next.js bootstraps keep working); this only blocks clickjacking from other
          // origins, plugin objects, <base> hijacking, and forces https for mixed content.
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; upgrade-insecure-requests" },
        ],
      },
    ];
  },
  // myriehq.com opens straight on the store (Myrie, 2026-09-30). Temporary (307), not
  // permanent, so browsers don't cache it forever if the home page comes back.
  async redirects() {
    return [
      { source: '/', destination: '/store', permanent: false },
      // One host only: the bare domain served a full duplicate of the site.
      // Send every apex request to the www host the canonicals already name.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'myriehq.com' }],
        destination: 'https://www.myriehq.com/:path*',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // Serve the static Beach Bucket Vite build under /beach-bucket-live
      { source: '/beach-bucket-live', destination: '/beach-bucket-live/index.html' },
      // Yard Knowledge daily Jamaica quiz: one static page in public/
      { source: '/quiz', destination: '/quiz.html' },
    ];
  },
};

export default nextConfig;
