import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

const stops = {
  light: ['#ffffff', '#b6bcc6', '#f4f5f7', '#8e96a3'],
  dark: ['#2a2f3a', '#8e96a3', '#0a0c10', '#5b6270'],
};

/** The Z-in-ring monogram, drawn as vector so it stays crisp at any size. */
export function LogoMark({ tone = 'dark', className }) {
  const id = `zq-chrome-${tone}`;
  const [a, b, c, d] = stops[tone];
  return (
    <svg viewBox="0 0 48 48" className={cn('size-10', className)} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={a} />
          <stop offset="0.35" stopColor={b} />
          <stop offset="0.6" stopColor={c} />
          <stop offset="1" stopColor={d} />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="20.5" fill="none" stroke={`url(#${id})`} strokeWidth="3" />
      <path
        fill={`url(#${id})`}
        d="M15 13.5h18.6v2.4L19.6 32.2h13.2l1.4-3.6h1.3l-.6 5.9H14.4v-2.3l14-16.3H17.6l-1.3 3.3H15V13.5Z"
      />
    </svg>
  );
}

export function Logo({ tone = 'dark', className }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-3 rounded-full', className)}
      aria-label="Zorvique Concept and Solutions — home"
    >
      <LogoMark tone={tone} className="size-10 transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-brand text-[1.15rem] font-semibold tracking-[0.16em]',
            tone === 'light' ? 'text-white' : 'text-ink',
          )}
        >
          ZORVIQUE
        </span>
        <span
          className={cn(
            'mt-1 text-[0.62rem] font-medium tracking-[0.2em] uppercase',
            tone === 'light' ? 'text-chrome-300' : 'text-muted',
          )}
        >
          Concepts &amp; Solutions
        </span>
      </span>
    </Link>
  );
}
