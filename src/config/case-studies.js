import { images } from './images';

/**
 * REPRESENTATIVE SCENARIOS — not real clients.
 * These show the kinds of problems Zorvique solves and how a project is run.
 * They contain no client names and no claimed results. Replace each entry
 * with a client-approved case study (and real outcomes) when available.
 */
export const caseStudies = [
  {
    slug: 'field-service-dispatch',
    industry: 'Home services',
    region: 'Texas',
    title: 'Replacing the whiteboard: a dispatch app for a growing field crew',
    image: images.fieldService,
    summary:
      'A home-services company adding technicians every season, still scheduling jobs on a whiteboard and a group text.',
    challenge:
      'Every morning starts with phone calls. Dispatchers re-type addresses into maps, technicians text photos of finished work, and the office reconciles it all into invoices at the end of the week. Nothing is wrong with the people — the process simply stopped scaling at around a dozen trucks.',
    approach: [
      'Ride along with technicians for a day to see where time actually goes, before drawing a single screen.',
      'Design a mobile app around three taps: see today’s jobs, navigate, close out with photos and a signature.',
      'Give the office a web dashboard that shows every crew on one map and flags late or unassigned jobs.',
      'Connect to the accounting tool the company already uses, so closed jobs become draft invoices automatically.',
    ],
    deliverables: ['iOS & Android technician app', 'Dispatcher web dashboard', 'Accounting integration', 'Offline mode for low-signal job sites'],
    stack: ['React Native', 'Next.js', 'Node.js', 'MongoDB', 'Google Maps Platform'],
    success:
      'Dispatchers stop re-typing information, technicians stop chasing the office for details, and invoices go out the day the job is done.',
  },
  {
    slug: 'clinic-patient-intake',
    industry: 'Healthcare',
    region: 'Florida',
    title: 'Paperless patient intake for a multi-location clinic',
    image: images.clinic,
    summary:
      'A clinic group where new patients fill out the same clipboard forms at every visit, and front-desk staff type them in by hand.',
    challenge:
      'Waiting rooms back up while staff transcribe forms, insurance details get mistyped, and patients repeat their medical history at every location. Any fix has to handle sensitive health information carefully and fit into the clinic’s existing records system.',
    approach: [
      'Map each form field to where it ends up in the records system, and remove questions nobody uses.',
      'Build a mobile-friendly intake flow patients can complete from a text-message link before they arrive.',
      'Design around HIPAA safeguards from day one — encryption, access logging, minimal data retention — and review them with the clinic’s compliance lead.',
      'Integrate with the existing records platform through its API rather than asking staff to learn a new system.',
    ],
    deliverables: ['Pre-visit intake web app', 'Front-desk review screen', 'Records-system integration', 'English & Spanish forms'],
    stack: ['Next.js', 'Node.js', 'MongoDB (encrypted fields)', 'HL7 FHIR API'],
    success:
      'Patients arrive already checked in, front-desk staff review instead of retype, and information is entered once — accurately.',
  },
  {
    slug: 'distributor-demand-forecasting',
    industry: 'Wholesale distribution',
    region: 'California',
    title: 'Forecasting demand from five years of spreadsheets',
    image: images.warehouse,
    summary:
      'A regional distributor that reorders stock based on gut feel and a spreadsheet only one person fully understands.',
    challenge:
      'Popular items run out while slow movers tie up warehouse space and cash. The buying team has years of sales history, but it lives in exported spreadsheets that are too slow to analyze by hand every week.',
    approach: [
      'Clean and combine the historical sales, purchasing, and supplier lead-time data into one reliable source.',
      'Start with a simple, explainable forecasting model and compare it against past decisions before trusting it.',
      'Build a dashboard that suggests reorder quantities and explains why — the buyer stays in control.',
      'Retrain the model on a schedule and alert the team when real sales drift away from the forecast.',
    ],
    deliverables: ['Data pipeline from ERP exports', 'Forecasting model', 'Buyer dashboard', 'Weekly reorder report'],
    stack: ['Python', 'scikit-learn', 'Next.js', 'Node.js', 'MongoDB'],
    success:
      'The buying team makes reorder decisions from one screen, backed by data, and the knowledge no longer lives in one person’s head.',
  },
  {
    slug: 'retail-store-replatform',
    industry: 'Retail & eCommerce',
    region: 'Nationwide',
    title: 'Moving an aging online store to Shopify while protecting search traffic',
    image: images.ecommerce,
    summary:
      'An independent brand on an old, heavily customized store platform that is slow, expensive to maintain, and hard to update.',
    challenge:
      'Product pages take seconds to load on a phone, every small change needs a developer, and the owners worry a migration will wipe out years of search rankings and customer accounts.',
    approach: [
      'Audit every URL, redirect, and product variant so nothing that earns traffic today goes missing.',
      'Design a fast, mobile-first storefront theme the team can edit without touching code.',
      'Migrate products, customers, and order history in rehearsed test runs before the real cutover.',
      'Launch with redirects, analytics, and search-console monitoring in place for the first critical weeks.',
    ],
    deliverables: ['Custom Shopify theme', 'Data migration', '301 redirect map', 'Post-launch monitoring'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'Google Search Console'],
    success:
      'A faster store the team can run themselves, with search visibility and customer history carried over intact.',
  },
];
