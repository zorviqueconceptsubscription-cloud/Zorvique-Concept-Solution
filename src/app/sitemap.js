import { siteConfig } from '@/config/site';

const routes = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/case-studies', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.9, changeFrequency: 'yearly' },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map(({ path, ...rest }) => ({ url: `${siteConfig.url}${path}`, lastModified, ...rest }));
}
