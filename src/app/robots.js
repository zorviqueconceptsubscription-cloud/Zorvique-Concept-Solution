import { siteConfig } from '@/config/site';

/**
 * Staging / pre-launch (NEXT_PUBLIC_ALLOW_INDEXING not "true"):
 *   robots.txt blocks all crawling, and every response also carries
 *   noindex/nofollow (meta tags + X-Robots-Tag header) as a second layer.
 * Launch: set NEXT_PUBLIC_ALLOW_INDEXING=true and redeploy to open crawling,
 *   indexing and the sitemap.
 */
export default function robots() {
  if (!siteConfig.allowIndexing) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
