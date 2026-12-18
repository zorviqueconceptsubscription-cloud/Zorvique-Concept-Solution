import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-xl mt-5 max-w-2xl">This page took a wrong turn.</h1>
        <p className="mt-6 max-w-lg text-lg text-muted">
          The link may be outdated, or the page may have moved. Let’s get you back on track.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg">Back to home</Button>
          <Button href="/contact" size="lg" variant="outline">Contact us</Button>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
