'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { serviceCategories, serviceHref } from '@/config/services';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils/cn';

const HOVER_CLOSE_DELAY = 180;

/**
 * Desktop services mega-menu (lg and up).
 * Category sidebar = vertical tablist; service cards = tabpanel.
 * Opens on click, keyboard, or mouse hover. Esc / outside click close it.
 */
export function ServicesMegaMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(serviceCategories[0].id);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const tabRefs = useRef({});
  const closeTimer = useRef(null);
  // True while the menu is open because of hover, so the follow-up click
  // (users often click what they just hovered) doesn't immediately close it.
  const openedByHover = useRef(false);
  const baseId = useId();
  const panelId = `${baseId}-panel`;

  const close = useCallback((returnFocus = false) => {
    openedByHover.current = false;
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close(true);
    const onPointer = (e) => !wrapperRef.current?.contains(e.target) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, close]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const onPointerEnter = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    if (!open) openedByHover.current = true;
    setOpen(true);
  };
  const onPointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = setTimeout(close, HOVER_CLOSE_DELAY);
  };

  const onTabKeyDown = (e) => {
    const ids = serviceCategories.map((c) => c.id);
    const i = ids.indexOf(active);
    const next = {
      ArrowDown: ids[(i + 1) % ids.length],
      ArrowUp: ids[(i - 1 + ids.length) % ids.length],
      Home: ids[0],
      End: ids[ids.length - 1],
    }[e.key];
    if (!next) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const category = serviceCategories.find((c) => c.id === active);

  return (
    <div ref={wrapperRef} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          setOpen((v) => !v);
        }}
        className={cn(
          'inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[0.95rem] font-medium transition-colors',
          open ? 'bg-ink/5 text-ink' : 'text-graphite hover:text-ink',
        )}
      >
        Services
        <Icon name="chevronDown" className={cn('size-4 transition-transform duration-300', open && 'rotate-180')} />
      </button>

      {/* Centred on the header bar with a viewport-based width, so the panel stays full size
          even when the bar has shrunk into the floating pill on scroll. */}
      {open && (
        <div id={panelId} className="absolute top-full left-1/2 w-[min(1180px,calc(100vw-5rem))] -translate-x-1/2 pt-3">
          <div className="animate-menu mx-auto grid max-h-[calc(100dvh-7rem)] max-w-[1180px] grid-cols-[17rem_1fr] gap-6 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-paper p-3 shadow-menu xl:grid-cols-[19rem_1fr]">
            {/* Category sidebar */}
            <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-accent to-accent-700 p-4 text-white">
              <p className="px-3 pt-2 pb-3 text-[0.7rem] font-semibold tracking-[0.2em] text-white/70 uppercase">
                Services
              </p>
              <div role="tablist" aria-orientation="vertical" aria-label="Service categories" onKeyDown={onTabKeyDown} className="relative z-10 flex flex-col gap-1">
                {serviceCategories.map((c) => {
                  const selected = c.id === active;
                  return (
                    <button
                      key={c.id}
                      ref={(el) => (tabRefs.current[c.id] = el)}
                      type="button"
                      role="tab"
                      id={`${baseId}-tab-${c.id}`}
                      aria-selected={selected}
                      aria-controls={`${baseId}-tabpanel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(c.id)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(c.id)}
                      className={cn(
                        'rounded-xl px-3 py-2.5 text-left text-[0.95rem] font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-white',
                        selected ? 'bg-white text-accent shadow-sm' : 'text-white/90 hover:bg-white/10',
                      )}
                    >
                      {c.title}
                    </button>
                  );
                })}
              </div>
              <span aria-hidden="true" className="pointer-events-none absolute -right-14 -bottom-16 size-48 rounded-full border-[22px] border-white/[0.07]" />
            </div>

            {/* Service cards */}
            <div
              role="tabpanel"
              id={`${baseId}-tabpanel`}
              aria-labelledby={`${baseId}-tab-${active}`}
              className="flex min-h-0 flex-col overflow-y-auto py-3 pr-3"
            >
              <div className="flex items-end justify-between gap-6 pb-4">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-ink">{category.title}</h2>
                  <p className="mt-1 max-w-xl text-sm text-muted">{category.summary}</p>
                </div>
                <Link
                  href={serviceHref(category.title)}
                  onClick={() => close()}
                  className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-700 xl:inline-flex"
                >
                  Discuss a project <Icon name="arrowRight" className="size-4" />
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-2.5 xl:grid-cols-3">
                {category.items.map((item) => (
                  <li key={item}>
                    <Link
                      href={serviceHref(category.title, item)}
                      onClick={() => close()}
                      className="group flex min-h-[4.25rem] items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-[0.95rem] leading-snug text-ink transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-card"
                    >
                      {item}
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-50 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                        <Icon name="arrowRight" className="size-4" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
