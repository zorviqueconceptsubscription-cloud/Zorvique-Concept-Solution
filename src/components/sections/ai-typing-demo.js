'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/ui/icon';

/*
 * Illustrative assistant conversation. Fictional sample data, clearly labelled
 * on screen — it shows the kind of task an AI assistant can take on, not a
 * real customer, product, or result.
 */
const scripts = [
  {
    ask: 'Summarize today’s support emails and flag anything urgent.',
    answer: [
      '12 new emails — 9 are order-status questions I can answer from your order system.',
      '1 looks urgent: a customer reports being charged twice.',
      'I drafted a reply and an internal note. Want to review them before sending?',
    ],
  },
  {
    ask: 'Pull the totals and due dates from these 40 vendor invoices.',
    answer: [
      'Done — 38 read cleanly and are ready to import into your accounting tool.',
      '2 are blurry scans, so I marked them for a person to check.',
      '5 invoices are due this week. I put them at the top of the list.',
    ],
  },
];

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
function subscribeReduced(cb) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
const getReduced = () => window.matchMedia(REDUCED_QUERY).matches;
const getReducedServer = () => false;

const TYPE_MS = 28;
const LINE_MS = 650;
const HOLD_MS = 4200;

export function AiTypingDemo() {
  const rootRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState('typing'); // typing → thinking → answering → done
  const [lines, setLines] = useState(0);
  const [active, setActive] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedServer);

  // Run only while visible; respect reduced motion.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || reduced) return undefined;
    const script = scripts[index];
    let timer;

    if (phase === 'typing') {
      if (typed.length < script.ask.length) {
        timer = setTimeout(() => setTyped(script.ask.slice(0, typed.length + 1)), TYPE_MS);
      } else {
        timer = setTimeout(() => setPhase('thinking'), 400);
      }
    } else if (phase === 'thinking') {
      timer = setTimeout(() => setPhase('answering'), 1100);
    } else if (phase === 'answering') {
      if (lines < script.answer.length) {
        timer = setTimeout(() => setLines((n) => n + 1), lines === 0 ? 0 : LINE_MS);
      } else {
        timer = setTimeout(() => setPhase('done'), 0);
      }
    } else {
      timer = setTimeout(() => {
        setIndex((i) => (i + 1) % scripts.length);
        setTyped('');
        setLines(0);
        setPhase('typing');
      }, HOLD_MS);
    }
    return () => clearTimeout(timer);
  }, [active, reduced, index, phase, typed, lines]);

  const script = scripts[index];
  const shownAsk = reduced ? script.ask : typed;
  const shownLines = reduced ? script.answer.length : lines;
  const showAnswer = reduced || phase === 'answering' || phase === 'done';

  return (
    <div ref={rootRef} className="ai-border rounded-[1.5rem] p-5 shadow-[0_30px_80px_-30px_rgb(47_91_234/0.55)] sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent via-[#7c5cff] to-[#22c8ee] text-white">
            <Icon name="sparkles" className="size-4.5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Operations assistant</p>
            <p className="flex items-center gap-1.5 text-xs text-chrome-400">
              <span className="ai-pulse size-1.5 rounded-full bg-emerald-400" /> Connected to your tools
            </p>
          </div>
        </div>
        {/* <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide whitespace-nowrap text-chrome-300 uppercase">
          <span className="sm:hidden">Example</span>
          <span className="hidden sm:inline">Illustrative example</span>
        </span> */}
      </div>

      {/* Fixed height so the cycling demo never shifts the page */}
      <div className="mt-5 flex min-h-[19rem] flex-col gap-4 sm:min-h-[17rem]" aria-live="off">
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/10 px-4 py-3 text-[0.95rem] text-white">
          <span className={phase === 'typing' && !reduced ? 'ai-caret' : undefined}>{shownAsk || ' '}</span>
        </div>

        {phase === 'thinking' && !reduced && (
          <div className="flex items-center gap-1.5 px-1 text-chrome-400" aria-hidden="true">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="size-1.5 animate-pulse rounded-full bg-current"
                style={{ animationDelay: `${d * 160}ms` }}
              />
            ))}
            <span className="ml-2 text-xs">Reading your inbox and order history…</span>
          </div>
        )}

        {showAnswer && (
          <ul className="max-w-[92%] space-y-2.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[0.95rem] leading-relaxed text-chrome-200">
            {script.answer.slice(0, shownLines).map((line) => (
              <li key={line} className="flex gap-2.5 animate-[fade_0.5s_ease-out_both]">
                <Icon name="check" className="mt-1 size-3.5 text-[#6fe3ff]" strokeWidth={2.5} />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-chrome-400">
        Sample data for illustration. A person stays in charge of anything that leaves your business.
      </p>
    </div>
  );
}
