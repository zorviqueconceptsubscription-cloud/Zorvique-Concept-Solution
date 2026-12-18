import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/icon';

export function CaseStudyCard({ study, delay = 0 }) {
  return (
    <article data-reveal style={{ '--reveal-delay': `${delay}ms` }} className="group">
      <Link href={`/case-studies#${study.slug}`} className="block rounded-[var(--radius-panel)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-panel)] bg-chrome-100">
          <Image
            src={study.image.src}
            alt={study.image.alt}
            fill
            quality={75}
            sizes="(min-width: 1240px) 580px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">{study.industry}</span>
            <span className="rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{study.region}</span>
          </div>
          <span className="absolute bottom-4 left-4 rounded-full bg-ink/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            Representative scenario
          </span>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6 px-1">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{study.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{study.summary}</p>
          </div>
          <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
            <Icon name="arrowUpRight" className="size-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
