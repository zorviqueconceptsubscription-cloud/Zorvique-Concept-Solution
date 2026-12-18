import Link from 'next/link';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

export const buttonVariants = cva(
  'group inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-accent text-white shadow-[0_8px_24px_-10px_rgb(47_91_234/0.7)] hover:bg-accent-600',
        dark: 'bg-ink text-white hover:bg-graphite',
        light: 'bg-white text-ink hover:bg-chrome-100',
        outline: 'border border-line bg-surface/60 text-ink hover:border-ink/30 hover:bg-surface',
        ghostDark: 'border border-white/15 bg-white/5 text-white hover:border-white/35 hover:bg-white/10',
      },
      size: {
        sm: 'px-4 text-sm',
        md: 'px-6 text-[0.95rem]',
        lg: 'min-h-13 px-7 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

/** Renders a Next.js Link when `href` is provided, otherwise a <button>. */
export function Button({ href, variant, size, className, children, ...props }) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
