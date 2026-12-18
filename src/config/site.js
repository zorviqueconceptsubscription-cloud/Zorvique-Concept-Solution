export const siteConfig = {
  name: 'Zorvique Concept and Solutions',
  shortName: 'Zorvique',
  tagline: 'Concepts and Solutions',
  description:
    'Zorvique Concept and Solutions designs and builds custom software, mobile apps, AI tools, eCommerce stores, and custom business signs for startups and growing businesses across the United States.',
  // Explicit URL wins; on Vercel fall back to the deployment's own domain so
  // canonical / Open Graph links never point at localhost on staging.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    'http://localhost:3000'
  ).replace(/\/$/, ''),
  locale: 'en_US',
  // Search-engine indexing is OFF until launch. Set NEXT_PUBLIC_ALLOW_INDEXING=true
  // in the production environment (and rebuild) to allow indexing and link following.
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true',
  // Priority markets. We work remotely — these are not office locations.
  focusStates: ['Texas', 'California', 'Florida'],
  // TODO(owner): add real public contact details. Anything left null is hidden.
  contact: {
    email: null,
    phone: null,
  },
  // TODO(owner): add real profile URLs. Empty entries are hidden.
  social: {
    linkedin: null,
    x: null,
    github: null,
  },
};

export const mainNav = [
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
