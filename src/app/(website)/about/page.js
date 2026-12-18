import Image from 'next/image';
import { images } from '@/config/images';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/utils/seo';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { JsonLd } from '@/components/seo/json-ld';
import { PageHero } from '@/components/sections/page-hero';
import { SectionHeading } from '@/components/sections/section-heading';
import { ProcessSteps } from '@/components/sections/process-steps';
import { CtaBand } from '@/components/sections/cta-band';

export const metadata = pageMetadata({
  title: 'About Us — A Software Partner That Speaks Plain English',
  description:
    'Learn how Zorvique Concept and Solutions works: clear proposals, weekly demos, and software you fully own. Serving startups and businesses in Texas, California, Florida, and nationwide.',
  path: '/about',
});

const principles = [
  {
    icon: 'message',
    title: 'Clarity over jargon',
    text: 'If we can’t explain a recommendation in plain English, we haven’t thought it through. Every decision comes with the “why” and the trade-offs.',
  },
  {
    icon: 'shield',
    title: 'Built to be owned',
    text: 'Your code, data, and accounts belong to you. We document as we go so you are never locked in — to us or anyone else.',
  },
  {
    icon: 'compass',
    title: 'Honest estimates',
    text: 'We would rather tell you something will take longer than promise a date we can’t hit. Scope changes are discussed before they’re billed.',
  },
  {
    icon: 'wrench',
    title: 'The unglamorous parts matter',
    text: 'Testing, security, accessibility, and performance don’t show up in a demo, but they decide whether software still works a year later.',
  },
];

const engagements = [
  {
    title: 'Fixed-scope project',
    best: 'Best for MVPs, websites, and clearly defined builds.',
    text: 'One agreed scope, timeline, and price. We start with discovery and a prototype so the estimate is grounded in reality.',
  },
  {
    title: 'Dedicated team',
    best: 'Best for evolving products and ongoing roadmaps.',
    text: 'A consistent team working as an extension of yours, with a monthly plan you can adjust as priorities shift.',
  },
  {
    title: 'Support & maintenance',
    best: 'Best for software that is already live.',
    text: 'Updates, monitoring, bug fixes, and small improvements, so your app keeps pace with new devices, browsers, and security patches.',
  },
];

const expectations = [
  'A single point of contact who knows your project',
  'Written proposals with scope, timeline, and cost',
  'A shared board where you can see what’s in progress',
  'NDAs signed before you share sensitive details',
  'Secure handling of your data and credentials',
  'Full documentation and a clean handoff at the end',
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'About', path: '/about' }])} />

      <PageHero
        eyebrow="About Zorvique"
        title="A technology partner that explains itself."
        intro="Zorvique Concept and Solutions is a software development company for businesses that want dependable technology without the jargon. We design, build, and support custom software, mobile apps, AI tools, online stores, and custom business signs for businesses across the United States."
        image={images.planning}
      >
        <Button href="/contact" size="lg">
          Start a conversation <Icon name="arrowRight" className="size-4" />
        </Button>
      </PageHero>

      {/* ───── Principles ───── */}
      <section className="border-y border-line bg-surface py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we believe"
            title="Good software starts with being straight with people."
            intro="These aren’t slogans on a wall. They are the habits that shape how we scope, build, and communicate on every project."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {principles.map((p, i) => (
              <article
                key={p.title}
                data-reveal
                style={{ '--reveal-delay': `${(i % 2) * 90}ms` }}
                className="flex gap-5 rounded-[var(--radius-card)] border border-line bg-paper p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-50 text-accent">
                  <Icon name={p.icon} />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Engagement models ───── */}
      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow="Ways to work together"
          title="Choose the setup that fits your stage — not ours."
          intro="Start small and change course later. A common path is a fixed-scope project first, then ongoing support once the product is live."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {engagements.map((e, i) => (
            <article
              key={e.title}
              data-reveal
              style={{ '--reveal-delay': `${i * 90}ms` }}
              className="flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-7 shadow-card"
            >
              <span className="font-display text-5xl leading-none text-chrome-dark">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{e.title}</h3>
              <p className="mt-2 text-sm font-semibold text-accent">{e.best}</p>
              <p className="mt-4 leading-relaxed text-muted">{e.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───── Expectations ───── */}
      <section className="container-page pb-20 lg:pb-28">
        <div className="grid items-center gap-12 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface lg:grid-cols-2">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[32rem]">
            <Image
              src={images.analytics.src}
              alt={images.analytics.alt}
              fill
              quality={75}
              sizes="(min-width: 1024px) 840px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="px-6 pb-12 sm:px-10 lg:py-14 lg:pr-14 lg:pl-0">
            <SectionHeading
              eyebrow="What you can expect"
              title="No black boxes."
              intro="You should always know what is being built, why, and how it is going."
            />
            <ul className="mt-8 grid gap-3">
              {expectations.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Icon name="check" className="size-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-graphite">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessSteps />

      <CtaBand
        title="Let’s see if we’re a good fit."
        intro="A short call is the easiest way to find out. Bring your idea, your problem, or your half-finished project."
      />
    </>
  );
}
