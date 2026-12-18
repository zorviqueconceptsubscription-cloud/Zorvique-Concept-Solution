/**
 * Central image registry. All site imagery is referenced from here so the
 * temporary stock photos can be swapped for original brand assets in one place.
 *
 * Sources, creators and licenses: public/images/image-manifest.json
 * Regenerate WebP files after replacing originals: npm run images:webp -- --overwrite
 *
 * Every photo was checked for visible third-party logos, trademarks and
 * copyrighted artwork (e.g. app icons, magazine covers) — keep it that way
 * when swapping images.
 *
 * Stock photos are illustrative only — they do not show Zorvique staff,
 * offices, clients, or delivered projects.
 */
const webp = (path) => `/images/webp/${path}.webp`;

export const images = {
  heroChrome: {
    src: webp('hero/chrome-curves'),
    alt: 'Abstract silver curves on a black background',
    width: 3840,
    height: 2560,
  },
  darkCurves: {
    src: webp('home/abstract-dark-curves'),
    alt: 'Abstract dark sculpted shapes with soft highlights',
    width: 2400,
    height: 1600,
  },
  codeEditor: {
    src: webp('home/code-editor'),
    alt: 'Code editor showing a React component on a laptop screen',
    width: 2400,
    height: 1600,
  },
  aiSphere: {
    src: webp('home/ai-network-sphere'),
    alt: 'Abstract sphere of connected points representing a neural network',
    width: 2400,
    height: 1350,
  },
  analytics: {
    src: webp('home/analytics-laptop'),
    alt: 'Performance analytics charts displayed on a laptop',
    width: 2400,
    height: 1600,
  },
  whiteboard: {
    src: webp('about/whiteboard-diagram'),
    alt: 'Hand sketching a process diagram on a whiteboard',
    width: 2400,
    height: 1600,
  },
  planning: {
    src: webp('about/sticky-notes-planning'),
    alt: 'Person mapping a project plan with notes and connectors on a board',
    width: 2400,
    height: 1600,
  },
  fieldService: {
    src: webp('case-studies/field-service-phone'),
    alt: 'Electrician in a hard hat working on a wall-mounted electrical panel',
    width: 2400,
    height: 1602,
  },
  clinic: {
    src: webp('case-studies/clinic-tablet'),
    alt: 'Two clinicians reviewing information on a tablet',
    width: 2400,
    height: 1350,
  },
  warehouse: {
    src: webp('case-studies/warehouse-shelving'),
    alt: 'Warehouse aisle lined with tall shelving and stocked inventory',
    width: 2400,
    height: 1600,
  },
  ecommerce: {
    src: webp('case-studies/ecommerce-fulfillment'),
    alt: 'Online store owner checking an order on a phone beside packed boxes',
    width: 2400,
    height: 1600,
  },
  wireframes: {
    src: webp('process/wireframe-sketches'),
    alt: 'Hand-painted wireframe sketches of website and app screens',
    width: 2400,
    height: 1600,
  },
  prototype: {
    src: webp('process/paper-prototype'),
    alt: 'Hand sketching mobile app screen wireframes on paper',
    width: 2400,
    height: 1800,
  },
  codeReview: {
    src: webp('process/code-review-desk'),
    alt: 'Laptop showing source code on a bright, tidy desk',
    width: 2400,
    height: 1598,
  },
  desk: {
    src: webp('contact/desk-flatlay'),
    alt: 'Laptop, coffee, pencils and a sticky note on a light wooden desk',
    width: 2400,
    height: 1596,
  },
};
