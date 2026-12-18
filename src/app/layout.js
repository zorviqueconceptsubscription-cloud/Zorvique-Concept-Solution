import { Manrope, Instrument_Serif, Cinzel } from 'next/font/google';
import NextTopLoader from 'nextjs-toploader';
import { siteConfig } from '@/config/site';
import { serviceCategories } from '@/config/services';
import { JsonLd } from '@/components/seo/json-ld';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});
const cinzel = Cinzel({ subsets: ['latin'], weight: ['600'], variable: '--font-cinzel', display: 'swap' });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Custom Software & App Development`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'custom software development',
    'mobile app development',
    'AI development',
    'eCommerce development',
    'software development company Texas',
    'app developers California',
    'software development Florida',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  formatDetection: { telephone: false, email: false, address: false },
  robots: siteConfig.allowIndexing
    ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport = {
  themeColor: '#f7f7f5',
  width: 'device-width',
  initialScale: 1,
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: siteConfig.shortName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/icon.svg`,
      description: siteConfig.description,
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        ...siteConfig.focusStates.map((name) => ({ '@type': 'State', name })),
      ],
      knowsAbout: serviceCategories.map((c) => c.title),
      ...(siteConfig.contact.email && { email: siteConfig.contact.email }),
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: { '@id': `${siteConfig.url}/#organization` },
      inLanguage: 'en-US',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-US"
      className={`${manrope.variable} ${instrument.variable} ${cinzel.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Enables scroll-reveal styles before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <NextTopLoader color="#2f5bea" height={2} showSpinner={false} shadow={false} />
        {children}
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
