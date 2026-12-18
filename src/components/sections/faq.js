import { Icon } from '@/components/ui/icon';

/** Native <details> accordion — accessible and zero client JS. */
export function Faq({ items }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface">
      {items.map((item) => (
        <details key={item.q} className="group px-5 sm:px-7">
          <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-left text-[1.05rem] font-semibold text-ink">
            {item.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-chrome-50 transition-transform duration-300 group-open:rotate-45">
              <Icon name="close" className="size-4 rotate-45" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});
