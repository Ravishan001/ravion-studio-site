import fs from 'node:fs';
import path from 'node:path';

// Photos in public/img/<folder>/ are picked up automatically at build time.
// A slot only shows when its file exists, so missing photos never leave empty boxes.
const IMAGE_FOLDERS = ['img/hero', 'img/solutions', 'img/industries', 'img/systems'];
function listImages() {
  const found = [];
  for (const dir of IMAGE_FOLDERS) {
    try {
      for (const f of fs.readdirSync(path.join(process.cwd(), 'public', dir))) {
        if (/\.(jpe?g|png|webp|avif)$/i.test(f)) found.push(`/${dir}/${f}`);
      }
    } catch {}
  }
  return found;
}

// Security headers for every page. Analytics is first-party: our SEO engine worker on analytics.ravionstudio.com.
const ANALYTICS = 'https://analytics.ravionstudio.com';
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'production' ? '' : " 'unsafe-eval'"} ${ANALYTICS} https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: https:",
  `connect-src 'self' ${ANALYTICS} https://cloudflareinsights.com`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');
const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: CSP },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  env: { SITE_IMAGES: JSON.stringify(listImages()) },
  async headers() {
    // The blog is served by the SEO engine through a rewrite and keeps its own headers.
    return [{ source: '/((?!blog).*)', headers: SECURITY_HEADERS }];
  },
  // The blog is written and served by the SEO Engine. These rewrites show it at
  // ravionstudio.com/blog on any host (Vercel or Cloudflare), with no Worker route needed.
  async rewrites() {
    const blog = 'https://seo-engine.ravionstudio1.workers.dev/b/ravion-studio';
    return [
      // Founder portfolio: a static page in public/ravishan-tennakoon/ (Cloudflare serves it directly;
      // this rewrite makes the same URL work in `next dev` too).
      { source: '/ravishan-tennakoon', destination: '/ravishan-tennakoon/index.html' },
      { source: '/blog', destination: blog },
      { source: '/blog/:path*', destination: `${blog}/:path*` },
    ];
  },
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings locally.
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();
