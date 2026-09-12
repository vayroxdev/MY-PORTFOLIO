import { PlanTier, ServiceAddon, Founder, Inquiry, ClientReview, ClientOrder } from '../types';

export const STUDIO_INFO = {
  name: 'Vayrox Development',
  shortName: 'VAYROX',
  tagline: 'We build custom, high-performance websites for local businesses and modern startups — complete with custom Admin Panels, 3D elements, and n8n automations.',
  email: 'vayroxdevolopment@gmail.com',
  phone: '03278280873',
  phoneFormatted: '0327 8280873',
  phoneInternational: '+92 327 8280873',
  whatsappUrl: 'https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20am%20interested%20in%20building%20a%20website%20with%20Vayrox%20Development.',
  notificationReceiver: 'vayroxdevolopment@gmail.com',
  clientLanguages: 'English, Urdu, and Arabic',
  rating: '4.9/5',
  happyClientsCount: '40+',
  completedBuilds: '55+',
  uptimeRate: '99.8%'
};

export const FOUNDERS: Founder[] = [
  {
    name: 'Huzaif',
    role: 'Developer',
    bio: 'Co-Founder & Developer. Focused on building custom backend logic, secure databases, custom admin control panels, and n8n workflow automations. Passionate about solving client bottlenecks and automating repetitive business tasks.',
    focusAreas: ['Custom Admin Panels', 'n8n Workflow Automation', 'Backend & Databases', 'API Security'],
    technicalPillars: ['n8n Automations', 'React / TypeScript', 'Express & Node.js', 'Admin Dashboards'],
    hobbies: ['Free Fire Gaming', 'Building Automation Bots', 'Tech Hardware Tinkering', 'Exploring New Frameworks'],
    initials: 'H',
    avatarUrl: '/huzaif.jpg'
  },
  {
    name: 'Muhammad',
    role: 'Developer',
    bio: 'Co-Founder & Developer. Focused on crafting responsive, lightweight frontend architectures, interactive 3D WebGL experiences, and seamless cloud deployments. Dedicated to making every website look premium on mobile and desktop.',
    focusAreas: ['Interactive 3D WebGL', 'Mobile-First UI/UX', 'Custom Admin Interface', 'Zero-Downtime Releases'],
    technicalPillars: ['Tailwind CSS & Motion', '3D WebGL / Canvas', 'Vite & Frontend Logic', 'Cloud Hosting & SSL'],
    hobbies: ['PUBG Gaming', 'Modern UI/UX Design', 'Cafe Coding', 'Discovering Web Trends'],
    initials: 'M',
    avatarUrl: '/muhammad.jpg'
  }
];

export const PLAN_TIERS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Local Business + Admin Panel',
    tagline: 'Clean Website + Inquiry Dashboard',
    priceUSD: '$70',
    pricePKR: '₨20,000',
    description: 'Fast, mobile-optimized website for local shops, clinics, personal brands, and businesses, equipped with your own custom Admin Panel to view and manage customer inquiries.',
    turnaround: '3–5 Days',
    bestFor: 'Local businesses, shops, clinics, service providers needing an online presence and client intake',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year High-Speed Cloud Hosting & SSL',
      'Custom responsive design (Mobile, Tablet, Desktop)',
      'Built-in Custom Admin Panel to view customer messages',
      'Direct WhatsApp chat & click-to-call button',
      'Interactive contact & inquiry intake form',
      'Google Maps location embed & local SEO tags',
      'High-speed performance with zero template lag'
    ]
  },
  {
    id: 'standard',
    name: 'Interactive 3D + Admin Panel',
    tagline: 'Modern 3D Elements & Full Analytics',
    badge: 'Popular',
    priceUSD: '$125',
    pricePKR: '₨35,000',
    description: 'Elevate your brand beyond competitors with interactive 3D graphics, subtle motion cards, a dedicated Admin Dashboard, and integrated Google & Meta tracking.',
    turnaround: '5–8 Days',
    bestFor: 'Modern brands, dynamic service businesses, and companies wanting to impress clients',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year High-Speed Cloud Hosting & SSL',
      'All Local Business tier capabilities',
      'Interactive 3D WebGL elements & dynamic card physics',
      'Full Admin Control Dashboard with exportable leads',
      'Google Analytics 4 & Meta Pixel setup included',
      'Performance audit with 95+ Core Web Vitals score'
    ]
  },
  {
    id: 'plus',
    name: 'Business Suite + n8n Automation',
    tagline: 'Automated Lead Routing & Workflows',
    badge: 'High Value',
    priceUSD: '$180',
    pricePKR: '₨50,000',
    description: 'End-to-end web system with custom n8n automations. When customers submit a form, instantly receive WhatsApp alerts, sync to Google Sheets, and forward to email automatically.',
    turnaround: '7–10 Days',
    bestFor: 'Growing companies wanting zero manual work and instant lead notifications',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year High-Speed Cloud Hosting & SSL',
      'All Interactive 3D tier capabilities',
      'n8n Workflow Automation (Instant WhatsApp & Email alerts)',
      'Automatic Google Sheets lead synchronization',
      'Complete Admin Control Panel with status management',
      'Multilingual support toggle (English, Urdu, Arabic)',
      '30 days of direct post-launch developer maintenance'
    ]
  },
  {
    id: 'pro',
    name: 'Custom Bespoke Application',
    tagline: 'Advanced Features & Multi-Role CMS',
    badge: 'Enterprise',
    priceUSD: '$270+',
    pricePKR: '₨75,000+',
    description: 'Complex custom web applications with custom API endpoints, multi-role user dashboards, and tailor-made business automation flows.',
    turnaround: '10–15 Days',
    bestFor: 'Bespoke web platforms, SaaS prototypes, and multi-location businesses',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year High-Speed Cloud Hosting & SSL',
      'All Business Suite capabilities',
      'Complex custom database & API integration',
      'Multi-tier staff and admin role access control',
      'Advanced n8n multi-step business logic automations',
      'Dedicated cloud server configuration & monitoring',
      'Priority ongoing developer support directly with Huzaif & Muhammad'
    ]
  }
];

export const SERVICE_ADDONS: ServiceAddon[] = [
  {
    id: 'n8n-automation',
    title: 'n8n Workflow Automation',
    description: 'Connect form submissions to trigger instant WhatsApp alerts, Google Sheets rows, email alerts, and Telegram bots.',
    category: 'automation'
  },
  {
    id: 'custom-admin-panel',
    title: 'Custom Admin Control Panel',
    description: 'A private, password-protected dashboard to manage customer inquiries, change statuses, and export data as JSON/CSV.',
    category: 'infrastructure'
  },
  {
    id: '3d-web-elements',
    title: 'Interactive 3D WebGL Experience',
    description: 'Custom 3D geometric visuals, interactive floating canvases, and responsive card physics that captivate visitors.',
    category: 'growth'
  },
  {
    id: 'seo-architecture',
    title: 'Local SEO & Google Indexing',
    description: 'Google Search Console setup, Google Maps verification tags, sitemap, Open Graph cards, and rich snippet schemas.',
    category: 'growth'
  },
  {
    id: 'meta-ads-tracking',
    title: 'Meta Ads & Google Analytics Setup',
    description: 'Meta Pixel integration, GA4 event tracking for form submissions, and conversion tracking to measure ad ROI.',
    category: 'growth'
  },
  {
    id: 'managed-cloud-hosting',
    title: 'Managed Cloud Hosting & SSL',
    description: 'Zero-downtime high-speed cloud hosting setup, custom domain connection, automated SSL certificate, and DNS configuration.',
    category: 'infrastructure'
  }
];

export const CORE_PILLARS = [
  {
    title: 'Bespoke Code from Scratch',
    description: 'Every line of code is handwritten for your exact goals. No heavy page builders, no slow plugins, and no bloated third-party dependencies.',
    icon: 'code'
  },
  {
    title: 'Integrated SEO & Meta Ad Architecture',
    description: 'Engineered for discoverability and conversions from day one. Structured schema, social share cards, and pixel hooks configured out of the box.',
    icon: 'target'
  },
  {
    title: 'Managed Hosting & Active Automation',
    description: 'Cloud hosting with global CDN caching, SSL encryption, and direct email lead routing so you never miss an interested client inquiry.',
    icon: 'zap'
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-101',
    name: 'David Vance',
    email: 'david.vance@vancetech.io',
    phone: '+1 (555) 234-8910',
    selectedPlan: 'Local Business + Admin Panel',
    selectedAddons: ['Custom Admin Control Panel', 'Local SEO & Google Indexing'],
    message: 'We are launching a new local branch and need a clean website with an admin panel to manage our customer leads.',
    createdAt: '2026-09-08 14:22',
    status: 'new'
  },
  {
    id: 'inq-102',
    name: 'Elena Rostova',
    email: 'elena@novacrest.design',
    phone: '+44 20 7946 0192',
    selectedPlan: 'Business Suite + n8n Automation',
    selectedAddons: ['n8n Workflow Automation', 'Interactive 3D WebGL Experience'],
    message: 'Looking for Huzaif and Muhammad to build an automated site where form submissions trigger instant WhatsApp notifications.',
    createdAt: '2026-09-09 09:40',
    status: 'reviewed'
  }
];

export const INITIAL_ORDERS: ClientOrder[] = [
  {
    id: 'VYX-ORD-9281',
    customerName: 'Elena Rostova',
    customerEmail: 'elena@novacrest.design',
    customerPhone: '+44 20 7946 0192',
    plan: 'Business Suite + n8n Automation',
    addons: ['n8n Workflow Automation', 'Interactive 3D WebGL Experience'],
    scopeDetails: 'Full agency website with n8n automated WhatsApp routing to lead management sheets and responsive 3D WebGL canvas.',
    priceUSD: '$240',
    pricePKR: '₨67,000',
    createdAt: '2026-09-09 10:15',
    status: 'in_development',
    freeHostingIncluded: true,
    domainIncluded: true
  },
  {
    id: 'VYX-ORD-8834',
    customerName: 'Tariq Al-Mansoor',
    customerEmail: 'tariq@apexlogistics.ae',
    customerPhone: '+971 50 123 4567',
    plan: 'Interactive 3D + Admin Panel',
    addons: ['Custom Admin Control Panel', 'Search Engine Optimization (SEO)'],
    scopeDetails: 'High performance logistics hub with custom quote engine and sub-second load times.',
    priceUSD: '$170',
    pricePKR: '₨47,000',
    createdAt: '2026-09-05 14:00',
    status: 'completed',
    freeHostingIncluded: true,
    domainIncluded: true
  }
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Tariq Al-Mansoor',
    company: 'Apex Logistics Dubai',
    role: 'Managing Director',
    content: 'Huzaif and Muhammad delivered our freight portal 3 days ahead of schedule. Bespoke code with zero template lag. The custom admin panel and n8n WhatsApp alerts save our team hours daily.',
    rating: 5,
    projectType: 'Logistics Website + Admin Panel',
    timeAgo: '1 week ago'
  },
  {
    id: 'rev-2',
    author: 'Marcus Sterling',
    company: 'Vanguard Capital Partners',
    role: 'Head of Operations',
    content: 'Vayrox rebuilt our client intake flow with interactive 3D elements. Pixel-perfect on both mobile and desktop. Best developer communication we have experienced.',
    rating: 5,
    projectType: 'Fintech Portal & Cloud Host',
    timeAgo: '2 weeks ago'
  },
  {
    id: 'rev-3',
    author: 'Sarah Lin',
    company: 'Kroma Creative Studio',
    role: 'Co-Founder & Creative Director',
    content: 'No unnecessary agency layers. Being able to chat directly with Huzaif and Muhammad on WhatsApp made revisions effortless. 10/10 craftsmanship.',
    rating: 5,
    projectType: 'Design Agency Full Build',
    timeAgo: '3 weeks ago'
  },
  {
    id: 'rev-4',
    author: 'Zayd Qureshi',
    company: 'Nexus Health Systems',
    role: 'CTO',
    content: 'Rock-solid security, pristine dark mode, and seamless Google Analytics integration. Huzaif & Muhammad are true craftsmen.',
    rating: 5,
    projectType: 'Healthcare Web Portal & SEO',
    timeAgo: '1 month ago'
  }
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Local Retail & Service Business Website',
    category: 'Local Business + Admin Panel',
    techStack: ['React', 'Tailwind CSS', 'Admin Portal', 'WhatsApp Click-to-Chat', 'Local SEO'],
    summary: 'Clean, mobile-first website for a local service provider with integrated Google Maps, WhatsApp instant chat button, and a private custom Admin Panel.'
  },
  {
    id: 'proj-2',
    title: 'Modern Brand Showcase with Interactive 3D',
    category: 'Interactive 3D WebGL',
    techStack: ['Three.js / WebGL', 'Motion', 'Vite', 'Google Analytics 4', 'Meta Pixel'],
    summary: 'High-impact brand presence featuring interactive 3D WebGL hero visuals, smooth motion cards, custom analytics tracking, and instant quote generator.'
  },
  {
    id: 'proj-3',
    title: 'Automated Lead Engine with n8n Workflows',
    category: 'Business Suite + Automation',
    techStack: ['n8n Automations', 'Google Sheets API', 'WhatsApp Business API', 'TypeScript', 'Secure Cloud'],
    summary: 'Full business site where customer inquiries automatically trigger instant WhatsApp alerts to the owner, sync new leads into Google Sheets, and send confirmation emails.'
  }
];

export const STUDIO_FAQS = [
  {
    q: 'Do you really include 1 year free domain and hosting on every plan?',
    a: 'Yes! Every single package (Starter, Standard, Plus, and Pro) includes 1 full year of custom domain registration (.com, .net, .org, or .pk), high-speed cloud edge hosting, and automated SSL certificates at zero extra charge.'
  },
  {
    q: 'Can I view and manage leads on my own without writing code?',
    a: 'Yes! Every build includes your own custom Admin Control Panel where you can view every client inquiry, status, email, phone number, and timestamp in real time.'
  },
  {
    q: 'How fast will my website load?',
    a: 'We engineer websites for sub-second loading speeds (typically under 0.8s) with 95+ scores on Google PageSpeed Insights and Core Web Vitals.'
  },
  {
    q: 'Who will I communicate with during the project?',
    a: 'You communicate directly with Huzaif and Muhammad — the two equal developers who actually write and ship your code. You never deal with junior interns or account salespeople.'
  }
];

// Single master staff password configuration
export const STAFF_MASTER_PASSWORD = 'tohimtohimtohim';

export const DEFAULT_STAFF_CONFIG = {
  masterPassword: STAFF_MASTER_PASSWORD,
  googleAppPassword: 'objq sxsr lxka krmx',
  staffEmail: 'vayroxdevolopment@gmail.com'
};
