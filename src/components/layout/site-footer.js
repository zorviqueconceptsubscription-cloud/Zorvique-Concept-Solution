import Link from 'next/link';
import { siteConfig, mainNav } from '@/config/site';
import { serviceCategories, serviceHref } from '@/config/services';
import { Logo } from '@/components/ui/logo';
import { Icon } from '@/components/ui/icon';

export function SiteFooter() {
  const { email, phone } = siteConfig.contact;
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-chrome-200">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-page relative py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 text-[0.95rem] leading-relaxed text-chrome-300">
              Custom software, mobile apps, AI, eCommerce, and business signs for startups and growing businesses across the United States.
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm text-chrome-400">
              <Icon name="mapPin" className="mt-0.5 size-4" />
              Remote-first, serving Texas, California, Florida, and businesses nationwide.
            </p>
          </div>

          <FooterColumn title="Services">
            {serviceCategories.map((c) => (
              <FooterLink key={c.id} href={serviceHref(c.title)}>{c.title}</FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            <FooterLink href="/">Home</FooterLink>
            {mainNav.map((item) => (
              <FooterLink key={item.href} href={item.href}>{item.label}</FooterLink>
            ))}
            {email && <FooterLink href={`mailto:${email}`}>{email}</FooterLink>}
            {phone && <FooterLink href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</FooterLink>}
          </FooterColumn>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-8 text-sm text-chrome-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          {socials.length > 0 && (
            <ul className="flex gap-5">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} className="capitalize hover:text-white" target="_blank" rel="noopener noreferrer">{name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">{title}</h2>
      <ul className="mt-5 space-y-1">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }) {
  return (
    <li>
      <Link href={href} className="inline-flex min-h-10 items-center text-[0.95rem] text-chrome-300 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
