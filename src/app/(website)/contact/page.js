import Image from 'next/image';
import { images } from '@/config/images';
import { siteConfig } from '@/config/site';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/utils/seo';
import { Icon } from '@/components/ui/icon';
import { JsonLd } from '@/components/seo/json-ld';
import { ContactForm } from '@/components/forms/contact-form';

export const metadata = pageMetadata({
  title: 'Contact Us — Start Your Software Project',
  description:
    'Tell us about your software, app, AI, or eCommerce project. Zorvique replies with honest next steps. Serving businesses in Texas, California, Florida, and across the US.',
  path: '/contact',
});

const nextSteps = [
  ['We read every message', 'A real person reviews your note — no autoresponder funnel.'],
  ['A short discovery call', 'About 30 minutes to understand your goals, users, and constraints.'],
  ['Honest next steps', 'A recommended approach and estimate range — or a straight answer if we’re not the right fit.'],
];

export default function ContactPage() {
  const { email, phone } = siteConfig.contact;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Contact', path: '/contact' }])} />

      <section className="container-page pt-10 pb-20 sm:pt-14 lg:pt-20 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          {/* Left: intro & expectations */}
          <div className="animate-rise lg:flex lg:flex-col">
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
              Contact
            </p>
            <h1 className="display-xl mt-5">Let’s talk about what you’re building.</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Share a few details and we’ll get back to you with questions, ideas, or a time to talk. Rough ideas are
              welcome — you don’t need a spec.
            </p>

            <ol className="mt-10 space-y-6">
              {nextSteps.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface font-display text-lg">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-semibold text-ink">{title}</h2>
                    <p className="mt-1 leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {(email || phone) && (
              <ul className="mt-10 space-y-3 border-t border-line pt-8">
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-3 font-semibold hover:text-accent">
                      <Icon name="mail" className="text-accent" /> {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-11 items-center gap-3 font-semibold hover:text-accent">
                      <Icon name="phone" className="text-accent" /> {phone}
                    </a>
                  </li>
                )}
              </ul>
            )}

            {/* <div className="relative mt-10 hidden overflow-hidden rounded-[var(--radius-card)] bg-chrome-100 lg:block lg:min-h-64 lg:flex-1">
              <Image
                src={images.desk.src}
                alt={images.desk.alt}
                fill
                quality={75}
                sizes="(min-width: 1024px) 900px, 40vw"
                className="object-cover"
              />
            </div> */}
          </div>

          {/* Right: form */}
          <div className="animate-rise [animation-delay:120ms]">
            <ContactForm />
            {/* <p className="mt-5 flex items-center gap-2 text-sm text-muted">
              <Icon name="clock" className="size-4" />
              Calls scheduled in your local time zone — wherever you are in the US.
            </p> */}
          </div>
        </div>
      </section>
    </>
  );
}
