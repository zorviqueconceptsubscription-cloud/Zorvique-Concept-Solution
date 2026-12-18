import Image from 'next/image';
import { caseStudies } from '@/config/case-studies';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/utils/seo';
import { Icon } from '@/components/ui/icon';
import { JsonLd } from '@/components/seo/json-ld';
import { CtaBand } from '@/components/sections/cta-band';
import { cn } from '@/lib/utils/cn';

export const metadata = pageMetadata({
  title: 'Case Studies — How We Approach Software Projects',
  description:
    'See how Zorvique approaches common business problems: field-service apps, healthcare intake portals, AI demand forecasting, and eCommerce migrations for US businesses.',
  path: '/case-studies',
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Case Studies', path: '/case-studies' }])} />

      {/* ───── Intro ───── */}
      <section className="container-page pt-10 pb-14 sm:pt-14 lg:pt-20 lg:pb-20">
        <div className="animate-rise max-w-4xl">
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            Case studies
          </p>
          <h1 className="display-xl mt-5">
            From a stubborn problem to software people <em className="text-chrome-dark italic">want</em> to use.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Every project starts with how a business actually runs — not with a technology choice. These stories show
            how we work through that, step by step.
          </p>
        </div>

        {/* <div className="animate-rise mt-10 flex max-w-3xl gap-4 rounded-2xl border border-accent/20 bg-accent-50 p-5 [animation-delay:120ms]">
          <Icon name="eye" className="mt-0.5 text-accent" />
          <p className="text-[0.95rem] leading-relaxed text-graphite">
            <strong className="font-semibold text-ink">A note on these examples:</strong> they are representative project
            scenarios that illustrate our process. They don’t name clients or claim specific results. Client-approved
            case studies will be published here as they become available.
          </p>
        </div> */}

        <nav aria-label="Case studies on this page" className="animate-rise mt-10 [animation-delay:200ms]">
          <ul className="flex flex-wrap gap-2">
            {caseStudies.map((cs, i) => (
              <li key={cs.slug}>
                <a
                  href={`#${cs.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-graphite transition-colors hover:border-ink/30 hover:text-ink"
                >
                  <span className="font-display text-base text-subtle">0{i + 1}</span>
                  {cs.industry}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* ───── Stories ───── */}
      <div className="space-y-6 pb-8 lg:space-y-10">
        {caseStudies.map((cs, i) => (
          <CaseStudy key={cs.slug} study={cs} index={i} />
        ))}
      </div>

      <CtaBand
        title="Recognize your business in one of these?"
        intro="Tell us where things get stuck today. We’ll sketch how we would approach it — no obligation."
      />
    </>
  );
}

function CaseStudy({ study, index }) {
  const flipped = index % 2 === 1;
  return (
    <article id={study.slug} aria-labelledby={`${study.slug}-title`} className="scroll-mt-28">
      <div className="container-page">
        <div className="grid gap-10 rounded-[var(--radius-panel)] border border-line bg-surface p-4 sm:p-6 lg:grid-cols-2 lg:gap-14 lg:p-8">
          {/* Image column (sticky on desktop) */}
          <div className={cn(flipped && 'lg:order-2')}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem] bg-chrome-100 lg:sticky lg:top-28 lg:aspect-auto lg:h-[min(calc(100svh-9rem),48rem)]">
              <Image
                src={study.image.src}
                alt={study.image.alt}
                fill
                quality={75}
                sizes="(min-width: 1024px) 1150px, 92vw"
                className="object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-ink/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                Representative scenario
              </span>
            </div>
          </div>

          {/* Story column */}
          <div className="px-1 pb-4 sm:px-2 lg:py-4">
            <div data-reveal className="flex flex-wrap items-center gap-3">
              <span className="font-display text-5xl leading-none text-chrome-dark">0{index + 1}</span>
              <span className="rounded-full bg-chrome-50 px-3 py-1 text-xs font-semibold text-graphite">{study.industry}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-chrome-50 px-3 py-1 text-xs font-semibold text-graphite">
                <Icon name="mapPin" className="size-3.5" /> {study.region}
              </span>
            </div>
            <h2 id={`${study.slug}-title`} data-reveal className="display-md mt-6 text-ink">
              {study.title}
            </h2>
            <p data-reveal className="mt-4 text-lg leading-relaxed text-graphite">{study.summary}</p>

            <StoryBlock label="The challenge">
              <p className="leading-relaxed text-muted">{study.challenge}</p>
            </StoryBlock>

            <StoryBlock label="Our approach">
              <ol className="space-y-4">
                {study.approach.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-xs font-semibold text-graphite">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed text-muted">{step}</span>
                  </li>
                ))}
              </ol>
            </StoryBlock>

            <div data-reveal className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <h3 className="eyebrow">What we’d deliver</h3>
                <ul className="mt-4 space-y-2">
                  {study.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[0.95rem] text-graphite">
                      <Icon name="check" className="mt-0.5 size-4 text-accent" strokeWidth={2.25} /> {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow">Typical stack</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {study.stack.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-graphite">{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div data-reveal className="mt-10 rounded-2xl bg-ink p-6 text-white">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-chrome-300 uppercase">What success looks like</h3>
              <p className="mt-3 font-display text-2xl leading-snug">{study.success}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function StoryBlock({ label, children }) {
  return (
    <div data-reveal className="mt-10">
      <h3 className="eyebrow mb-4">{label}</h3>
      {children}
    </div>
  );
}
