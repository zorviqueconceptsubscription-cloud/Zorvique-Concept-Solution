import Image from 'next/image';
import Link from 'next/link';
import { images } from '@/config/images';
import { serviceCategories, serviceHref } from '@/config/services';
import { caseStudies } from '@/config/case-studies';
import { pageMetadata } from '@/lib/utils/seo';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { JsonLd } from '@/components/seo/json-ld';
import { SectionHeading } from '@/components/sections/section-heading';
import { ProcessSteps } from '@/components/sections/process-steps';
import { AiShowcase } from '@/components/sections/ai-showcase';
import { CaseStudyCard } from '@/components/sections/case-study-card';
import { CtaBand } from '@/components/sections/cta-band';
import { Faq, faqJsonLd } from '@/components/sections/faq';

export const metadata = pageMetadata({
  title: 'Custom Software, App & AI Development for US Businesses',
  description:
    'Zorvique Concept and Solutions builds custom software, mobile apps, AI tools, eCommerce stores, and custom business signs for startups and growing businesses in Texas, California, Florida, and across the US.',
  path: '/',
});

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const serviceCount = serviceCategories.length;
// The "Not sure?" card fills whatever is left of the last grid row (2 cols on sm, 3 on lg).
const ctaSpan = {
  sm: serviceCount % 2 === 0 ? 'sm:col-span-2' : '',
  lg: ['lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][serviceCount % 3],
};

const commitments = ['Plain-English proposals', 'A working demo every week', 'You own the code'];

const audiences = [
  {
    icon: 'rocket',
    title: 'Founders & startups',
    problem: 'You have an idea and a deadline, but no technical co-founder.',
    answer: 'We help you decide what the first version really needs, build it properly, and leave you with something investors and users can try.',
  },
  {
    icon: 'users',
    title: 'Small & mid-sized businesses',
    problem: 'Your team is buried in spreadsheets, double entry, and tools that don’t talk to each other.',
    answer: 'We build or connect the software that removes the busywork, sized to your budget — not an enterprise system you will never fully use.',
  },
  {
    icon: 'layers',
    title: 'Enterprise teams',
    problem: 'You need extra senior hands on a product, integration, or AI initiative.',
    answer: 'We slot into your process, follow your security and review standards, and document everything so your team can own it after handoff.',
  },
];

const plainEnglish = [
  ['We explain trade-offs in business terms', 'Cost, time, and risk — not framework names. You make the decisions; we make sure they are informed ones.'],
  ['You see progress every week', 'A link you can click and test, not a status report. Feedback goes in while it is still cheap to change.'],
  ['Everything is yours', 'Source code, hosting accounts, and documentation sit in accounts you control from day one.'],
];

const regions = [
  {
    state: 'Texas',
    zone: 'Central & Mountain time',
    note: 'For Austin startups and established firms in Dallas, Houston, and San Antonio — practical software that keeps pace with a fast-growing market.',
  },
  {
    state: 'California',
    zone: 'Pacific time',
    note: 'Product-minded engineering for teams in Los Angeles, San Diego, and the Bay Area who expect polished design and clean code.',
  },
  {
    state: 'Florida',
    zone: 'Eastern & Central time',
    note: 'Web, mobile, and eCommerce builds for businesses in Miami, Tampa, Orlando, and Jacksonville, with schedules that respect your season.',
  },
];

const faqs = [
  {
    q: 'I’m not technical. Can I still work with you?',
    a: 'Yes. “I’m not sure what I need” is a perfectly good place to start. We ask about your business, sketch options in plain language, and recommend the simplest approach that solves the problem. You never need to know which programming language we use.',
  },
  {
    q: 'How much does a custom software project cost?',
    a: 'It depends on scope, integrations, and how polished the first version needs to be. After an initial call we send a written estimate with a clear range and explain what drives it, so you can adjust scope to fit your budget before anything is signed.',
  },
  {
    q: 'How long does it take to build an app or platform?',
    a: 'A focused MVP is usually measured in weeks, while larger platforms are delivered in phases over several months. We break the work into milestones so you get something usable early instead of waiting for one big launch.',
  },
  {
    q: 'Who owns the code and the accounts?',
    a: 'You do. Code repositories, cloud hosting, app store listings, and domains are set up under your accounts, and we hand over documentation so any developer can pick up the work later.',
  },
  {
    q: 'Do you work with businesses outside Texas, California, and Florida?',
    a: 'Yes. We work remotely with businesses anywhere in the United States. Texas, California, and Florida are our focus markets, and we schedule calls in your local time zone.',
  },
  {
    q: 'Can you take over or fix an existing app?',
    a: 'Often, yes. We start with a short code and infrastructure review, then tell you honestly whether it makes sense to improve what you have or rebuild specific parts.',
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      {/* ───── Hero ───── */}
      <section className="px-3 pt-2 sm:px-5 lg:px-6">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
          <Image
            src={images.heroChrome.src}
            alt=""
            fill
            priority
            quality={80}
            sizes="(max-width: 767px) 340vw, (max-width: 1023px) 180vw, 100vw"
            className="-z-20 object-cover object-[70%_center] opacity-80"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
          <div aria-hidden="true" className="ai-aurora -z-10 opacity-45 mix-blend-screen" />
          <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_20%_40%,black,transparent_70%)]" />

          <div className="container-page grid min-h-[min(88svh,52rem)] items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:py-24">
            <div>
              {/* <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] py-1.5 pr-4 pl-2 text-xs font-semibold tracking-wide text-chrome-200 backdrop-blur">
                <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-accent via-[#7c5cff] to-[#22c8ee] text-white">
                  <Icon name="sparkles" className="size-3.5" />
                </span>
                AI-ready software for US businesses
              </p> */}
              <h1 className="display-xl animate-rise mt-6 max-w-[14ch] [animation-delay:80ms]">
                Software that fits the way your business{' '}
                <em className="text-ai pr-1 italic">actually</em> works.
              </h1>
              <p className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-chrome-300 [animation-delay:160ms] sm:text-xl">
                Zorvique Concept and Solutions designs and builds web platforms, mobile apps, and AI tools for
                startups and growing companies across the United States — with clear plans, honest timelines,
                and code you own.
              </p>
              <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
                <Button href="/contact" size="lg">
                  Book a free consultation
                  <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button href="/case-studies" size="lg" variant="ghostDark">
                  See how we work
                </Button>
              </div>
              <ul className="animate-rise mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-chrome-200 [animation-delay:320ms]">
                {commitments.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="grid size-5 place-items-center rounded-full bg-white/10">
                      <Icon name="check" className="size-3" strokeWidth={2.5} />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {/* Glass card: what the first month looks like */}
            <div className="animate-rise hidden [animation-delay:360ms] lg:block">
              <div className="ai-border ml-auto max-w-sm rounded-[1.5rem] p-6 backdrop-blur-xl [--ai-fill:rgb(18_21_28/0.82)]">
                <p className="text-xs font-semibold tracking-[0.18em] text-chrome-300 uppercase">Your first month</p>
                <ol className="mt-5 space-y-4">
                  {[
                    ['Week 1', 'Discovery call & goals'],
                    ['Week 2', 'Clickable prototype'],
                    ['Week 3', 'Fixed-scope proposal'],
                    ['Week 4', 'First build sprint'],
                  ].map(([week, label], i) => (
                    <li key={week} className="flex items-center gap-4">
                      <span className="grid size-9 place-items-center rounded-full border border-white/15 font-display text-lg text-white">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block text-xs text-chrome-400">{week}</span>
                        <span className="text-[0.95rem] font-medium text-white">{label}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-chrome-400">
                  A typical start. Every project is planned around your goals and timeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Who we help ───── */}
      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow="Who we work with"
          title="Built for the people who have to live with the software."
          intro="Whether you are a first-time founder or leading an IT team, the goal is the same: technology that solves a real business problem and is easy to keep running."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => (
            <article
              key={a.title}
              data-reveal
              style={{ '--reveal-delay': `${i * 90}ms` }}
              className="flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-7 shadow-card"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white">
                <Icon name={a.icon} />
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{a.title}</h3>
              <p className="mt-3 font-medium text-graphite">{a.problem}</p>
              <p className="mt-3 leading-relaxed text-muted">{a.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───── Services overview ───── */}
      <section className="border-y border-line bg-surface py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we build"
              title={`${NUMBER_WORDS[serviceCount] ?? serviceCount} ways we can help — one team accountable for all of it.`}
              intro="Pick the area closest to your problem. If it spans several, that is normal; most projects do."
            />
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((c, i) => (
              <li key={c.id} data-reveal style={{ '--reveal-delay': `${(i % 3) * 70}ms` }}>
                <Link
                  href={serviceHref(c.title)}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-surface hover:shadow-lift"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-accent-50 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon name={c.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{c.summary}</p>
                  <p className="mt-5 text-sm text-subtle">{c.items.slice(0, 3).join(' · ')}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Discuss this <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
            <li data-reveal style={{ '--reveal-delay': '140ms' }} className={`${ctaSpan.sm} ${ctaSpan.lg}`}>
              <Link
                href="/contact"
                className="group flex h-full flex-col justify-between rounded-[var(--radius-card)] bg-ink p-6 text-white transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-white/10">
                  <Icon name="compass" />
                </span>
                <div className="mt-8">
                  <h3 className="font-display text-3xl leading-tight">Not sure where it fits?</h3>
                  <p className="mt-3 text-[0.95rem] text-chrome-300">Describe the problem. We’ll suggest the approach.</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                  Talk it through <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ───── AI ───── */}
      <AiShowcase />

      {/* ───── Plain English ───── */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-20">
          <div data-reveal className="relative lg:h-full">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] bg-chrome-100 lg:aspect-auto lg:h-full lg:min-h-[30rem]">
              <Image
                src={images.whiteboard.src}
                alt={images.whiteboard.alt}
                fill
                quality={75}
                sizes="(min-width: 1024px) 1050px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-2 -bottom-6 max-w-[16rem] rounded-2xl border border-line bg-surface p-5 shadow-lift sm:right-6">
              <p className="font-display text-2xl leading-tight text-ink">“So what does that mean for us?”</p>
              <p className="mt-2 text-sm text-muted">The question every recommendation we make should answer.</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Not technical? Good."
              title="You don’t need to speak developer to build great software."
              intro="Most business owners are experts in their field, not in code — and that’s exactly how it should be. Our job is to translate — and to make sure nothing important gets lost along the way."
            />
            <ul className="mt-10 space-y-6">
              {plainEnglish.map(([title, text], i) => (
                <li key={title} data-reveal style={{ '--reveal-delay': `${i * 80}ms` }} className="flex gap-4">
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Icon name="check" className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───── Process ───── */}
      <ProcessSteps />

      {/* ───── Case studies teaser ───── */}
      <section className="container-page py-20 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Case studies"
            title="The problems we like to solve."
            intro="Representative scenarios that show how we think through a business problem — from first conversation to launch."
          />
          <Button href="/case-studies" variant="outline" className="shrink-0 self-start md:self-auto">
            View all case studies <Icon name="arrowRight" className="size-4" />
          </Button>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {caseStudies.slice(0, 2).map((cs, i) => (
            <CaseStudyCard key={cs.slug} study={cs} delay={i * 100} />
          ))}
        </div>
      </section>

      {/* ───── Regions ───── */}
      <section className="border-y border-line bg-surface py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where we work"
            title="Serving businesses across the US, with a focus on Texas, California, and Florida."
            intro="We work remotely, so location is never a barrier, and we plan meetings around your time zone."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {regions.map((r, i) => (
              <article
                key={r.state}
                data-reveal
                style={{ '--reveal-delay': `${i * 90}ms` }}
                className="rounded-[var(--radius-card)] border border-line bg-paper p-7"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-4xl text-ink">{r.state}</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <Icon name="clock" className="size-3.5" /> {r.zone}
                  </span>
                </div>
                <p className="mt-4 leading-relaxed text-muted">{r.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions, straight answers."
            intro="Something else on your mind? Ask us directly — there is no such thing as a basic question here."
          />
          <div data-reveal>
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
