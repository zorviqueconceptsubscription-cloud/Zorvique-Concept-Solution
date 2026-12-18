import Image from 'next/image';
import { images } from '@/config/images';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

export function CtaBand({
  title = 'Have an idea, a messy process, or a product that needs fixing?',
  intro = 'Tell us what you are working on. We will reply with honest next steps — even if that means we are not the right fit.',
}) {
  return (
    <section className="container-page py-16 lg:py-24">
      <div data-reveal className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
        <Image
          src={images.darkCurves.src}
          alt=""
          fill
          quality={75}
          sizes="(min-width: 1240px) 1160px, (min-width: 768px) 100vw, 240vw"
          className="-z-10 object-cover opacity-45"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
        <div className="max-w-2xl">
          <h2 className="display-lg">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-chrome-300">{intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Book a free consultation
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="/case-studies" size="lg" variant="ghostDark">
              See how we work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
