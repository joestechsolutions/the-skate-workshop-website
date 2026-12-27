// Security headers on every page and API response (security audit 2026-12-12, item 4).
// Tested in src/test/security-headers.test.ts.
//
// The content security policy is REPORT-ONLY: browsers log what it would block, and block
// nothing. Next.js writes inline <script> tags into every page, so script-src needs
// 'unsafe-inline' (nonces would make every page dynamic). The sources below are what the
// code and the live pages load as of 2026-12-12: same-origin scripts, styles, fonts
// (next/font self-hosts) and images, plus data:/blob: images and Twemoji's CDN for the
// about page's emoji. Watch the browser console on each page before switching the key
// to Content-Security-Policy.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.jsdelivr.net",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Content-Security-Policy-Report-Only', value: contentSecurityPolicy },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // The second reader's page tells no other site where somebody comes from. The rule above would win over what the route
      // itself sends; for the same header the last rule that matches counts.
      { source: '/second-reader', headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }] },
    ]
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    scrollRestoration: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'gunkypvebhqlnjxmgexn.supabase.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'theresandiego.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'imgs.search.brave.com',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 56, 64, 80, 96, 128, 256, 384],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    minimumCacheTTL: 31536000, // 1 year cache
    // Next 16 only accepts quality=75 unless listed here; the logo uses 100
    // (Navigation, Footer) and the coach photo 90 — without these they 400.
    qualities: [75, 90, 100],
    loader: 'default',
    // Next 16 rejects query strings on local images unless localPatterns
    // explicitly allows them. The tsw-logo.png?v=4 cache-buster (Navigation,
    // Footer) needs a pattern that permits a search string.
    localPatterns: [
      // All local images WITHOUT a query string (about, features, home pages).
      { pathname: '**', search: '' },
      // Cache-busted logo served with ?v=4 (src/components/Navigation.tsx,
      // src/components/Footer.tsx). search matches url.search exactly,
      // including the leading "?".
      { pathname: '/images/logo/**', search: '?v=4' },
    ],
  },
  poweredByHeader: false,
  compress: true,
}

module.exports = nextConfig
