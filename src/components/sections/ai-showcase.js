import Link from 'next/link';
import { serviceHref } from '@/config/services';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { AiTypingDemo } from '@/components/sections/ai-typing-demo';

const AI = 'AI Development';

const useCases = [
  {
    icon: 'message',
    title: 'Assistants & chatbots',
    text: 'Answer customer and staff questions from your own documents — and hand off to a person when unsure.',
    detail: 'AI Chatbot Development',
  },
  {
    icon: 'document',
    title: 'Document & data extraction',
    text: 'Read invoices, forms, and emails, then put the details straight into the tools you already use.',
    detail: 'Custom AI Development',
  },
  {
    icon: 'flow',
    title: 'Workflow automation & agents',
    text: 'Hand repetitive multi-step work to AI — drafting, routing, updating records — with approvals where they matter.',
    detail: 'Agentic AI Development',
  },
  {
    icon: 'chart',
    title: 'Forecasting & insights',
    text: 'Spot shifts in sales, demand, or churn early enough to act on them, in a dashboard your team will read.',
    detail: 'AI Predictive Analytics',
  },
];

const guardrails = [
  ['Your data stays yours', 'Models and data live in accounts you control.'],
  ['People stay in charge', 'Approval steps on anything customer-facing.'],
  ['Tested on real tasks', 'Checked against your own examples before launch.'],
  ['Costs you can see', 'Usage and spend tracked from day one.'],
];

/* Decorative network: dashes travel along the curves (CSS .ai-flow). */
function NetworkLines({ className }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" aria-hidden="true" focusable="false" className={className}>
      <g className="ai-flow" stroke="url(#ai-line)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M20 320 C 160 300, 200 120, 340 140 S 520 60, 590 40" />
        <path d="M10 210 C 140 200, 230 280, 360 250 S 520 180, 590 200" />
        <path d="M60 390 C 200 340, 300 360, 420 300 S 560 300, 600 330" />
      </g>
      {[
        [340, 140],
        [360, 250],
        [420, 300],
        [160, 290],
        [520, 190],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="#9bb4ff" />
      ))}
      <defs>
        <linearGradient id="ai-line" x1="0" x2="600" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2f5bea" stopOpacity="0" />
          <stop offset="0.45" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#22c8ee" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AiShowcase() {
  return (
    <section aria-labelledby="ai-heading" className="px-3 py-4 sm:px-5 lg:px-6">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
        <div aria-hidden="true" className="ai-aurora -z-10 opacity-60" />
        <div aria-hidden="true" className="bg-dots-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_75%)]" />
        <NetworkLines className="pointer-events-none absolute -top-10 right-0 -z-10 w-[46rem] max-w-none opacity-50" />

        <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <p data-reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-chrome-200 uppercase">
              <Icon name="sparkles" className="size-3.5 text-[#9bb4ff]" />
              AI, applied
            </p>
            <h2 id="ai-heading" data-reveal className="display-lg mt-6 max-w-[16ch]">
              Put AI to work where it <span className="text-ai italic">actually</span> saves time.
            </h2>
            <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-chrome-300">
              Not AI for the sake of it. We start with a task your team repeats every day, test whether AI can do it
              reliably, and only then build it into the way you already work.
            </p>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {useCases.map((u, i) => (
                <li key={u.title} data-reveal style={{ '--reveal-delay': `${i * 80}ms` }}>
                  <Link
                    href={serviceHref(AI, u.detail)}
                    className="group flex h-full flex-col rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#7c5cff]/50 hover:bg-white/[0.07]"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent/30 to-[#7c5cff]/30 text-[#c9d6ff] ring-1 ring-white/10 transition-colors group-hover:from-accent group-hover:to-[#7c5cff] group-hover:text-white">
                      <Icon name={u.icon} className="size-4.5" />
                    </span>
                    <h3 className="mt-4 font-semibold tracking-tight">{u.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-chrome-400">{u.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9bb4ff]">
                      Explore <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal style={{ '--reveal-delay': '120ms' }}>
            <AiTypingDemo />

            <ul className="mt-6 grid gap-x-5 gap-y-4 min-[420px]:grid-cols-2">
              {guardrails.map(([title, text]) => (
                <li key={title} className="flex gap-2.5">
                  <Icon name="shield" className="mt-0.5 size-4 text-[#6fe3ff]" />
                  <div>
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-chrome-400">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Button href={serviceHref(AI)} size="lg" className="mt-8 w-full sm:w-auto">
              Discuss an AI idea
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
