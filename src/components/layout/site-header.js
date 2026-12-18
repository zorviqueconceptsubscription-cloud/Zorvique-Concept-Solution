'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNav } from '@/config/site';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { ServicesMegaMenu } from '@/components/navigation/services-mega-menu';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { cn } from '@/lib/utils/cn';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-colors duration-500',
        scrolled ? 'bg-transparent' : 'bg-paper',
      )}
    >
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      {/* The outer row keeps full width and a fixed height (the mega-menu panel is positioned
          against it, and the page never jumps). On scroll, only the inner bar shrinks into a
          centred floating pill. */}
      <div className="container-page relative flex h-[4.5rem] items-center lg:h-20">
        <div
          className={cn(
            'mx-auto flex w-full items-center justify-between gap-4 rounded-[2.5rem] border transition-[max-width,height,padding,background-color,border-color,box-shadow] duration-500 ease-[var(--ease-out-soft)]',
            scrolled
              ? 'h-14 max-w-[62rem] border-line/80 bg-paper/90 pr-2 pl-3 shadow-[0_12px_40px_-18px_rgb(10_12_16/0.35)] backdrop-blur-xl lg:h-16 lg:pl-4'
              : 'h-full max-w-full border-transparent bg-transparent px-0',
          )}
        >
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <ServicesMegaMenu key={pathname} />
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-medium text-graphite transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button href="/contact" size="sm" className="hidden min-h-11 sm:inline-flex">
              Start a project
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <MobileNav key={pathname} pathname={pathname} />
          </div>
        </div>
      </div>
    </header>
  );
}
