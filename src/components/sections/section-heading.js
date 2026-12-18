import { cn } from '@/lib/utils/cn';

export function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'dark', as: Tag = 'h2', className }) {
  const light = tone === 'light';
  return (
    <div data-reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className={cn('eyebrow', light && 'text-chrome-300')}>
          <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
          {eyebrow}
        </p>
      )}
      <Tag className={cn('display-lg mt-4', light ? 'text-white' : 'text-ink')}>{title}</Tag>
      {intro && (
        <p className={cn('mt-5 text-lg leading-relaxed', light ? 'text-chrome-300' : 'text-muted')}>{intro}</p>
      )}
    </div>
  );
}
