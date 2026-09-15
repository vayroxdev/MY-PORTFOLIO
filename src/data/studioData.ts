import { PlanTier, ServiceAddon, Founder, Inquiry, ClientReview, ClientOrder } from '../types';

export const STUDIO_INFO = {
  name: 'Vayrox Development',
  shortName: 'VAYROX',
  tagline: 'Official portfolio of Huzaif & Muhammad. We craft custom web applications, bespoke admin panels, 3D interactive graphics, and business automations.',
  email: 'vayroxdevolopment@gmail.com',
  phone: '03278280873',
  phoneFormatted: '0327 8280873',
  phoneInternational: '+92 327 8280873',
  whatsappUrl: 'https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20saw%20your%20portfolio%20and%20I%20am%20interested%20in%20working%20with%20Vayrox%20Development.',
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
    role: 'Developer & Co-Founder',
    bio: 'Co-Founder & Developer. Builds fast backend code, secure databases, custom admin panels, and WhatsApp automations. Passionate about automating daily business tasks and making websites easy to manage.',
    focusAreas: ['Custom Admin Panels', 'WhatsApp & n8n Automations', 'Backend & Databases', 'Security'],
    technicalPillars: ['Workflow Automations', 'React & TypeScript', 'Node.js & Databases', 'Admin Dashboards'],
    hobbies: ['Free Fire Gaming', 'Building Bots & Tools', 'PC Hardware', 'Exploring New Tech'],
    initials: 'H',
    avatarUrl: '/huzaif.jpg'
  },
  {
    name: 'Muhammad',
    role: 'Developer & Co-Founder',
    bio: 'Co-Founder & Developer. Designs clean, responsive user interfaces, smooth 3D interactive graphics, and fast cloud hosting. Dedicated to making every website look great on mobile and computer screens.',
    focusAreas: ['Interactive 3D Visuals', 'Mobile & Desktop UI', 'Admin Panel Design', 'Cloud Hosting & SSL'],
    technicalPillars: ['Tailwind CSS & Animations', '3D Graphics & Canvas', 'React / Vite UI', 'Fast Cloud Hosting'],
    hobbies: ['PUBG Gaming', 'Clean UI Design', 'Coding at Cafes', 'Discovering Web Trends'],
    initials: 'M',
    avatarUrl: '/muhammad.jpg'
  }
];

export const PLAN_TIERS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Starter Web App + Admin Panel',
    tagline: 'High-Speed Web Platform + Inquiries Dashboard',
    priceUSD: '$70',
    pricePKR: '₨20,000',
    description: 'Fast, mobile-optimized digital platform for local businesses, shops, and founders, with your own custom Admin Panel to manage customer inquiries.',
    turnaround: '3–5 Days',
    bestFor: 'Local businesses, brands, clinics, and professionals seeking a high-performance presence and client management system',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Mobile, Tablet, and Desktop responsive design',
      'Custom Admin Panel to view and manage customer messages',
      'Direct WhatsApp chat & Click-to-Call buttons',
      'Easy contact form with instant notifications',
      'Technical SEO tags, schema markup & fast search indexing',
      'Fast loading speed with zero template lag'
    ]
  },
  {
    id: 'standard',
    name: 'Interactive 3D + Admin Panel',
    tagline: 'Modern 3D Elements & Full Analytics',
    badge: 'Popular',
    priceUSD: '$125',
    pricePKR: '₨35,000',
    description: 'Stand out from competitors with 3D WebGL graphics, smooth animations, an Admin Dashboard, and Google & Facebook ad tracking.',
    turnaround: '5–8 Days',
    bestFor: 'Modern brands and companies looking to impress visitors and track advertising results',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Everything in Starter Plan included',
      'Interactive 3D graphics & smooth animations',
      'Full Admin Panel to view, filter, and download leads',
      'Google Analytics & Facebook Meta Pixel setup',
      'Tested for high speed and mobile smoothness'
    ]
  },
  {
    id: 'plus',
    name: 'Business Suite + WhatsApp Automations',
    tagline: 'Automatic WhatsApp Alerts & Google Sheets Sync',
    badge: 'Best Value',
    priceUSD: '$180',
    pricePKR: '₨50,000',
    description: 'Complete digital platform with intelligent automation. When a customer fills out a form, you instantly get a WhatsApp alert and a new row in your Google Sheet.',
    turnaround: '7–10 Days',
    bestFor: 'Growing businesses and startups that want instant customer alerts without manual data entry',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Everything in Interactive 3D Plan included',
      'Instant WhatsApp & Email alerts when a customer contacts you',
      'Automatic Google Sheets customer lead sync',
      'Complete Admin Panel with order status tracking',
      'Language switch (English, Urdu, Arabic)',
      '30 days of direct developer support & updates'
    ]
  },
  {
    id: 'pro',
    name: 'Custom Web Application & Enterprise Suite',
    tagline: 'Tailor-Made Systems & Multi-User Dashboards',
    badge: 'Enterprise',
    priceUSD: '$270+',
    pricePKR: '₨75,000+',
    description: 'Custom-engineered web platforms with user accounts, custom database architectures, external APIs, and automated business workflows made to your exact specifications.',
    turnaround: '10–15 Days',
    bestFor: 'Custom SaaS, startups, and companies needing bespoke software and automations',
    features: [
      'FREE 1 Year Custom Domain (.com / .pk / .net)',
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Everything in Business Suite Plan included',
      'Custom database & API connections',
      'User accounts & password logins',
      'Advanced multi-step business automations',
      'Dedicated cloud server setup & monitoring',
      'Direct ongoing developer support with Huzaif & Muhammad'
    ]
  }
];

export const SERVICE_ADDONS: ServiceAddon[] = [
  {
    id: 'n8n-automation',
    title: 'WhatsApp & Email Automations',
    description: 'Get instant WhatsApp messages and Google Sheets entries whenever someone fills out your website form.',
    category: 'automation'
  },
  {
    id: 'custom-admin-panel',
    title: 'Custom Admin Dashboard',
    description: 'A password-protected private panel to read customer inquiries, update statuses, and download data.',
    category: 'infrastructure'
  },
  {
    id: '3d-web-elements',
    title: 'Interactive 3D Graphics',
    description: 'Eye-catching 3D shapes and interactive canvas animations that make your website feel modern.',
    category: 'growth'
  },
  {
    id: 'seo-architecture',
    title: 'Google SEO & Search Ranking Tags',
    description: 'Google Maps verification, search indexing setup, sitemaps, and social media preview cards.',
    category: 'growth'
  },
  {
    id: 'meta-ads-tracking',
    title: 'Google Analytics & Facebook Pixel Setup',
    description: 'Track how many people visit your website and submit forms from your ads.',
    category: 'growth'
  },
  {
    id: 'managed-cloud-hosting',
    title: 'Fast Cloud Hosting & Free SSL',
    description: 'Fast, secure cloud hosting setup with automatic HTTPS security lock and domain connection.',
    category: 'infrastructure'
  }
];

export const CORE_PILLARS = [
  {
    title: 'Hand-Coded with Care',
    description: 'We write real code from scratch. No slow page builders, no heavy plugins, and no clunky templates.',
    icon: 'code'
  },
  {
    title: 'Built-in Google SEO & Social Previews',
    description: 'We set up your Google search tags and social share cards so customers can easily find you.',
    icon: 'target'
  },
  {
    title: 'Fast Hosting & Instant Alerts',
    description: 'High-speed cloud hosting with SSL security and direct WhatsApp or email notifications when leads arrive.',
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

// Real Live Client Websites & Projects engineered by Huzaif & Muhammad
import irfanPreviewImg from '../assets/images/irfan_construction_preview_1789403370592.jpg';
import spicyPreviewImg from '../assets/images/spicy_corner_preview_1789403390039.jpg';
import amWearPreviewImg from '../assets/images/am_wear_preview_1789403406904.jpg';

export interface WebsiteProject {
  id: string;
  name: string;
  title: string;
  url: string;
  displayUrl: string;
  category: string;
  badge: string;
  imageUrl: string;
  headline: string;
  description: string;
  turnaround: string;
  techStack: string[];
  features: string[];
  highlights: string[];
}

export const MY_WEBSITES_AND_PROJECTS: WebsiteProject[] = [
  {
    id: 'irfan-construction',
    name: 'Irfan Construction',
    title: 'Irfan Construction — Corporate & Engineering Platform',
    url: 'https://irfanconstruction.netlify.app/',
    displayUrl: 'irfanconstruction.netlify.app',
    category: 'Corporate Engineering & Construction',
    badge: 'Live Production Site',
    imageUrl: irfanPreviewImg,
    headline: 'Full-Scale Construction, Architecture & Turnkey Project Showcase',
    description: 'A high-performance modern web platform built for Irfan Construction. Showcases heavy machinery services, structural blueprints, engineering milestones, and instant client consultation channels.',
    turnaround: 'Built in 4 Days',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Netlify Edge', 'Responsive UI', 'WhatsApp API'],
    features: [
      'Interactive architectural portfolio gallery',
      'Instant WhatsApp & phone quote consultation',
      'Fast sub-second loading on mobile & desktop',
      'Technical SEO tags & Google Maps indexing'
    ],
    highlights: ['99+ Mobile Speed', 'Zero Template Lag', 'Direct Lead Engine']
  },
  {
    id: 'spicy-corner',
    name: 'Spicy Corner',
    title: 'Spicy Corner — Restaurant & Online Food Ordering',
    url: 'https://spicycorner.lovable.app/',
    displayUrl: 'spicycorner.lovable.app',
    category: 'Restaurant, Fast Food & Culinary',
    badge: 'Live Production Site',
    imageUrl: spicyPreviewImg,
    headline: 'Appetizing Menu Showcase, Gourmet Burgers & Online Food Orders',
    description: 'A mouth-watering, vibrant digital experience for Spicy Corner. Features delicious food catalogs, sizzling burger menus, interactive category navigation, and direct customer order routing.',
    turnaround: 'Built in 3 Days',
    techStack: ['React', 'Tailwind CSS', 'Lovable Engine', 'Interactive UI', 'Mobile-First Design'],
    features: [
      'Interactive food menu and price explorer',
      'High-res gourmet dish photography showcase',
      'Direct order WhatsApp integration',
      'Ultra-fluid transitions & modern culinary branding'
    ],
    highlights: ['Online Menu Flow', 'Instant Dine-in / Delivery', 'App-Like Experience']
  },
  {
    id: 'am-wear',
    name: 'AM Wear',
    title: 'AM Wear — Streetwear & Fashion Apparel Store',
    url: 'https://amwear.lovable.app/',
    displayUrl: 'amwear.lovable.app',
    category: 'Fashion, Streetwear & E-Commerce Store',
    badge: 'Live Production Site',
    imageUrl: amWearPreviewImg,
    headline: 'Modern Urban Streetwear Lookbook & Clothing E-Commerce Catalog',
    description: 'A sleek, minimalist fashion apparel boutique website for AM Wear. Designed with aesthetic clothing lookbooks, collection drop alerts, responsive product grids, and smooth shopping discovery.',
    turnaround: 'Built in 5 Days',
    techStack: ['React', 'Tailwind CSS', 'Lovable Cloud', 'E-Commerce Storefront', 'Fluid Motion'],
    features: [
      'Minimalist luxury fashion layout & lookbooks',
      'Responsive apparel product catalog',
      'Seamless direct checkout & WhatsApp ordering',
      'Curated urban streetwear collections'
    ],
    highlights: ['Luxury Aesthetics', 'Mobile First Shopping', 'High Conversion UI']
  }
];

// Alias for backwards compatibility
export const MY_PROJECTS = MY_WEBSITES_AND_PROJECTS;
export const PORTFOLIO_PROJECTS = MY_WEBSITES_AND_PROJECTS;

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
