import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

/** Hero for inner pages: headline on the left, framed image on the right. */
export function PageHero({ eyebrow, title, intro, image, children, className }) {
  return (
    <section className={cn('container-page pt-10 pb-16 sm:pt-14 lg:pt-20 lg:pb-24', className)}>
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-stretch lg:gap-16">
        <div className="animate-rise lg:self-center lg:py-6">
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            {eyebrow}
          </p>
          <h1 className="display-xl mt-5 text-ink">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="animate-rise relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] bg-chrome-100 shadow-lift [animation-delay:120ms] lg:aspect-auto lg:min-h-[28rem]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              quality={80}
              sizes="(min-width: 1024px) 950px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
