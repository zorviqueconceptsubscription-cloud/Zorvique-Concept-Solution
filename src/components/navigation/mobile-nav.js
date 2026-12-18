'use client';

import { useState } from 'react';
import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { mainNav } from '@/config/site';
import { serviceCategories, serviceHref } from '@/config/services';
import { Icon } from '@/components/ui/icon';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';
import { cn } from '@/lib/utils/cn';

/** Mobile & tablet navigation drawer (below lg). Radix Dialog handles focus trap, Esc and scroll lock. */
export function MobileNav({ pathname }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const closeMenu = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink lg:hidden"
          aria-label="Open menu"
        >
          <Icon name="menu" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm data-[state=open]:animate-fade" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-paper shadow-menu data-[state=open]:animate-drawer focus:outline-none">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Logo />
            <Dialog.Close asChild>
              <button type="button" className="grid size-11 place-items-center rounded-full border border-line bg-surface" aria-label="Close menu">
                <Icon name="close" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
          <Dialog.Description className="sr-only">Browse services and pages</Dialog.Description>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <p className="eyebrow mb-3">Services</p>
            <ul className="space-y-2">
              {serviceCategories.map((c) => {
                const isOpen = expanded === c.id;
                const listId = `m-svc-${c.id}`;
                return (
                  <li key={c.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={listId}
                      onClick={() => setExpanded(isOpen ? null : c.id)}
                      className="flex min-h-13 w-full items-center justify-between gap-3 px-4 py-3 text-left font-semibold"
                    >
                      <span className="flex items-center gap-3">
                        <span className={cn('grid size-9 place-items-center rounded-xl transition-colors', isOpen ? 'bg-accent text-white' : 'bg-accent-50 text-accent')}>
                          <Icon name={c.icon} className="size-[1.1rem]" />
                        </span>
                        {c.title}
                      </span>
                      <Icon name="chevronDown" className={cn('size-4 text-muted transition-transform', isOpen && 'rotate-180')} />
                    </button>
                    {isOpen && (
                      <ul id={listId} className="grid gap-1 border-t border-line px-2 py-2 sm:grid-cols-2">
                        {c.items.map((item) => (
                          <li key={item}>
                            <Link
                              href={serviceHref(c.title, item)}
                              onClick={closeMenu}
                              className="flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 py-2 text-[0.95rem] text-graphite hover:bg-accent-50 hover:text-accent"
                            >
                              {item}
                              <Icon name="arrowRight" className="size-4 text-accent" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <ul className="mt-8 space-y-1 border-t border-line pt-6">
              {[{ label: 'Home', href: '/' }, ...mainNav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className="flex min-h-12 items-center justify-between rounded-xl px-3 text-lg font-semibold aria-[current=page]:text-accent"
                  >
                    {item.label}
                    <Icon name="arrowUpRight" className="size-4 text-subtle" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-line p-5">
            <Button href="/contact" size="lg" className="w-full" onClick={closeMenu}>
              Book a free consultation
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
