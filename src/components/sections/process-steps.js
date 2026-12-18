import Image from 'next/image';
import { images } from '@/config/images';
import { SectionHeading } from '@/components/sections/section-heading';
import { TimelineProgress } from '@/components/sections/timeline-progress';
import { cn } from '@/lib/utils/cn';

const TIMELINE_ID = 'process-timeline';

const steps = [
  {
    title: 'Discovery & Planning',
    text: 'We start by learning how your business runs today — your customers, your team, and where time or money leaks out. Then we turn that into a written roadmap with priorities, so the first version focuses on what matters most.',
    outcome: 'Project roadmap & priorities',
    image: images.planning,
  },
  {
    title: 'UX & UI Design',
    text: 'We map the screens and user journeys before any code is written, then design an interface that feels obvious to use on every device. You review real layouts, not abstract descriptions.',
    outcome: 'User flows & screen designs',
    image: images.wireframes,
  },
  {
    title: 'Prototype & Validation',
    text: 'A clickable prototype lets you — and ideally a few real users — try the product early. Feedback at this stage is cheap to act on, so we refine until everyone agrees it solves the right problem.',
    outcome: 'Clickable prototype & fixed-scope proposal',
    image: images.prototype,
  },
  {
    title: 'Agile Development',
    text: 'We build in short sprints and show you working software every week — something you can click through, not a slide deck. Priorities can shift as you learn, and you always know what has been finished and what is next.',
    outcome: 'A working demo every week',
    image: images.codeEditor,
  },
  {
    title: 'Testing & Quality Assurance',
    text: 'Automated and hands-on testing runs throughout the build, covering functionality, performance, security, and accessibility across browsers and devices — so most problems are caught well before your customers would ever see them.',
    outcome: 'Thoroughly tested releases',
    image: images.codeReview,
  },
  {
    title: 'Launch & Ongoing Support',
    text: 'We handle deployment, app store submission, and monitoring, then stay on to fix issues, track how people use the product, and plan improvements based on real data.',
    outcome: 'Live product, monitored & improving',
    image: images.analytics,
  },
];

/**
 * Zig-zag process timeline: a centre spine fills as you scroll and each
 * numbered marker lights up when reached. On small screens the spine moves
 * to the left and steps stack. Content is server-rendered; only the scroll
 * progress runs on the client (TimelineProgress).
 */
export function ProcessSteps() {
  return (
    <section className="border-y border-line bg-surface py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title={
            <>
              Our development <em className="text-chrome-dark italic">process</em>
            </>
          }
          intro="A clear, step-by-step path from first conversation to a live product — with something you can see and test at every stage."
        />

        <ol id={TIMELINE_ID} className="relative mt-16 lg:mt-24" style={{ '--progress': 0 }}>
          {/* Spine: dotted track + accent fill driven by --progress */}
          <div aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-0.5 -translate-x-1/2 lg:left-1/2">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,var(--color-chrome-300)_0_5px,transparent_5px_11px)]" />
            <div className="absolute inset-x-0 top-0 h-[calc(var(--progress)*100%)] bg-accent">
              <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_5px_rgb(47_91_234/0.18)]" />
            </div>
          </div>

          {steps.map((step, i) => {
            const flipped = i % 2 === 1;
            return (
              <li
                key={step.title}
                className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-16 last:pb-0 sm:gap-x-8 lg:grid-cols-[1fr_7rem_1fr] lg:items-center lg:gap-x-6 lg:pb-24"
              >
                {/* Marker */}
                <div className="relative z-10 col-start-1 row-span-2 row-start-1 flex justify-center lg:col-start-2 lg:row-span-1">
                  <span
                    data-step-marker
                    className="grid size-12 place-items-center rounded-full border-4 border-surface bg-ink font-display text-lg text-white transition-[background-color,box-shadow,transform] duration-500 data-active:scale-105 data-active:bg-accent data-active:shadow-[0_10px_30px_-8px_rgb(47_91_234/0.6)] lg:size-20 lg:text-2xl"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Text */}
                <div
                  data-reveal
                  className={cn(
                    'col-start-2 row-start-1 pt-1 lg:row-start-1 lg:pt-0',
                    flipped ? 'lg:col-start-3 lg:pl-6' : 'lg:col-start-1 lg:pr-6',
                  )}
                >
                  <h3 className="display-md text-ink">{step.title}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted lg:text-[1.05rem]">{step.text}</p>
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent-50 px-3.5 py-1.5 text-sm font-semibold text-accent-700">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                    {step.outcome}
                  </p>
                </div>

                {/* Image */}
                <div
                  data-reveal
                  style={{ '--reveal-delay': '120ms' }}
                  className={cn(
                    'col-start-2 row-start-2 mt-6 lg:row-start-1 lg:mt-0',
                    flipped ? 'lg:col-start-1' : 'lg:col-start-3',
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-chrome-100 shadow-card">
                    <Image
                      src={step.image.src}
                      alt={step.image.alt}
                      fill
                      quality={75}
                      sizes="(min-width: 1240px) 520px, (min-width: 1024px) 42vw, 85vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <TimelineProgress targetId={TIMELINE_ID} />
      </div>
    </section>
  );
}
