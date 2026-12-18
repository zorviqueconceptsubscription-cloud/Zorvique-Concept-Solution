/**
 * Services shown in the navigation mega-menu.
 * Phase 1: there are no individual service pages — every item links to the
 * contact form with the service pre-selected (see serviceHref).
 *
 * Category and sub-service lists match the owner's reference screenshots.
 * Adding or removing a category here updates the mega-menu, mobile menu,
 * Home services grid, footer, contact form options and structured data.
 */
export const serviceCategories = [
  {
    id: 'software',
    title: 'Software Development',
    icon: 'code',
    summary: 'Custom web platforms and business software, built around how your team actually works.',
    items: [
      'SaaS Development',
      'Software Consulting',
      'Software Integration',
      'Software Design',
      'Software Testing',
      'Maintenance & Support',
      'MVP Development',
      'Product Development',
      'Low-Code & No-Code',
      'Custom API Development',
      'Cloud Software Development',
      'IoT Software Development',
      'Full-Stack Development',
      'Frontend Development',
      'Backend Development',
      'Web App Design',
      'Web App Development',
      'PWA Development',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    icon: 'phone',
    summary: 'iPhone and Android apps your customers and field teams will actually keep using.',
    items: [
      'Mobile App Design',
      'iOS App Development',
      'Android App Development',
      'Enterprise App Development',
      'Cross-Platform App',
      'React Native App Development',
      'Flutter App Development',
      'Hybrid App Development',
      'Ionic App Development',
      'Sencha App Development',
      'Nativescript App',
      'IoT App Development',
    ],
  },
  {
    id: 'ai',
    title: 'AI Development',
    icon: 'spark',
    summary: 'Practical AI that saves your team time — assistants, automation, and forecasting.',
    items: [
      'Agentic AI Development',
      'Custom AI Development',
      'AI Integration Services',
      'AI Consulting Services',
      'Workflow Automation',
      'AI Predictive Analytics',
      'AI Chatbot Development',
      'AI-Powered Voice Assistants',
      'AI Speech Recognition',
      'Generative AI Development',
      'LLM Development',
      'LLM Fine-Tuning',
    ],
  },
  {
    id: 'ecommerce',
    title: 'eCommerce Store',
    icon: 'cart',
    summary: 'Online stores that load fast, convert well, and are easy for your team to run.',
    items: ['Magento', 'WooCommerce', 'BigCommerce', 'Shopify'],
  },
  {
    id: 'signs',
    title: 'Custom Signs',
    icon: 'sign',
    summary: 'Illuminated and non-illuminated business signs for storefronts, offices, and buildings — made to order.',
    items: [
      // Illuminated
      'LED Signs',
      'LED Neon Signs',
      'Channel Letter Signs',
      'Lightbox Signs',
      'Backlit & Halo-Lit Signs',
      '3D Front & Backlit Signs',
      'Acrylic Backlit Signs',
      'Push-Through Signs',
      'Raceway Signs',
      // Non-illuminated
      'Custom Metal Signs',
      'Acrylic Logo Signs',
      '3D Acrylic Signs',
      'Blade Signs',
      // By location
      'Storefront Signs',
      'Acrylic Storefront Signs',
      'Outdoor Business Signs',
      'Interior Office Signs',
      'Building Signs',
    ],
  },
];

/** Contact link with the chosen service pre-selected in the form. */
export const serviceHref = (category, item) => {
  const params = new URLSearchParams({ service: category });
  if (item) params.set('detail', item);
  return `/contact?${params.toString()}`;
};

export const serviceTitles = serviceCategories.map((c) => c.title);
