import { siteConfig } from '@/config/site';

/** Per-page metadata with canonical URL, Open Graph and Twitter card. */
export function pageMetadata({ title, description, path = '/' }) {
  const url = `${siteConfig.url}${path === '/' ? '' : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export const absoluteUrl = (path = '/') => `${siteConfig.url}${path === '/' ? '' : path}`;

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
