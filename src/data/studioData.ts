import { PlanTier, N8NPlan, PlanItem, SpecialOffer, ServiceAddon, Founder, Inquiry, ClientReview, ClientOrder, WebsiteProject } from '../types';

export const STUDIO_INFO = {
  name: 'Vayrox Development',
  shortName: 'VAYROX',
  tagline: 'Modern web-development studio creating websites tailored to each business. From clear, professional business platforms to highly themed brand identities and advanced interactive 3D experiences, we choose the right design and technology for your specific goals.',
  email: 'vayroxdevolopment@gmail.com',
  phone: '03278280873',
  phoneFormatted: '0327 8280873',
  phoneInternational: '+92 327 8280873',
  whatsappUrl: 'https://wa.me/923278280873?text=Hi%20Vayrox,%20I%20saw%20your%20website%20and%20I%27d%20like%20to%20talk%20about%20a%20project.',
  whatsappPrefilledText: "Hi Vayrox, I saw your website and I'd like to talk about a project.",
  facebookUrl: '',
  instagramUrl: '',
  notificationReceiver: 'vayroxdevolopment@gmail.com',
  clientLanguages: 'English, Urdu, and Arabic',
  rating: '4.9/5',
  happyClientsCount: '40+',
  completedBuilds: '55+',
  uptimeRate: '99.8%'
};

export const TAILORED_PHILOSOPHY = {
  headline: 'Websites Tailored to Each Business — Never One-Size-Fits-All',
  subheadline: 'We choose the design, structure, and features based on the business, its audience, goals, and brand.',
  corePrinciple: 'We do not force every website to be 3D or overly animated. Some businesses need a professional and straightforward website, while others benefit from immersive animations, 3D, or highly creative designs.',
  keyPillars: [
    {
      title: 'Business-Focused Websites',
      example: 'Irfan Construction',
      desc: 'Professional, clear, trustworthy, service-focused, and designed around real business needs rather than unnecessary effects.'
    },
    {
      title: 'Branded & Themed Websites',
      example: 'Spicy Corner',
      desc: 'Visually impressive, creative, highly themed, memorable, and designed around the business’s unique identity.'
    },
    {
      title: 'Advanced Interactive Websites',
      example: 'AM Wear',
      desc: 'Modern animations, interactive elements, 3D effects, premium visual presentation, and engaging user experiences.'
    }
  ]
};

export interface PortfolioStrength {
  id: string;
  number: string;
  title: string;
  tagline: string;
  projectName: string;
  projectUrl: string;
  badge: string;
  icon: string;
  summary: string;
  approach: string;
  bestFor: string;
  deliverables: string[];
}

export const PORTFOLIO_STRENGTHS: PortfolioStrength[] = [
  {
    id: 'business-focused',
    number: '01',
    title: 'Business-Focused Websites',
    tagline: 'Professional, Clear & Trustworthy',
    projectName: 'Irfan Construction',
    projectUrl: 'https://irfanconstruction.netlify.app/',
    badge: 'Strength 1 • Business-Focused',
    icon: 'Building2',
    summary: 'Professional, clear, trustworthy, service-focused, and designed around real business needs rather than unnecessary effects.',
    approach: 'Structured service overviews, verified structural portfolio galleries, technical credibility, and friction-free direct consultation channels that help clients evaluate services and reach out immediately.',
    bestFor: 'Construction firms, corporate organizations, contractors, B2B services, and consultancies where trust, clarity, and qualified leads are the primary objectives.',
    deliverables: [
      'Clean architectural layouts & clear service scope',
      'Structural portfolio showcasing real engineering milestones',
      'Instant WhatsApp & phone consultation buttons',
      'Sub-second loading times with zero distracting gimmicks'
    ]
  },
  {
    id: 'branded-themed',
    number: '02',
    title: 'Branded & Themed Websites',
    tagline: 'Visually Impressive, Creative & Memorable',
    projectName: 'Spicy Corner',
    projectUrl: 'https://spicycorner.lovable.app/',
    badge: 'Strength 2 • Branded & Themed',
    icon: 'Sparkles',
    summary: 'Visually impressive, creative, highly themed, memorable, and designed around the business\'s unique identity.',
    approach: 'Bold thematic styling, rich visual palettes, mouth-watering dish showcases, and custom culinary typography that immerse visitors into the restaurant’s physical atmosphere and stimulate appetite.',
    bestFor: 'Restaurants, food brands, hospitality, entertainment, lifestyle businesses, and boutique venues where sensory appeal, character, and brand personality drive orders and visits.',
    deliverables: [
      'Appetizing, interactive food catalog & menu explorer',
      'Atmospheric color palettes & custom themed styling',
      'Direct WhatsApp order routing for dine-in and delivery',
      'Fluid mobile navigation designed for fast mobile ordering'
    ]
  },
  {
    id: 'advanced-interactive',
    number: '03',
    title: 'Advanced Interactive Websites',
    tagline: 'Modern Animations, 3D Effects & Immersion',
    projectName: 'AM Wear',
    projectUrl: 'https://amwear.lovable.app/',
    badge: 'Strength 3 • Advanced Interactive',
    icon: 'Layers',
    summary: 'Modern animations, interactive elements, 3D effects, premium visual presentation, and engaging user experiences.',
    approach: 'Cutting-edge digital presentation incorporating smooth micro-interactions, responsive 3D WebGL touches, editorial lookbooks, and high-fashion aesthetics that keep visitors captivated.',
    bestFor: 'Fashion labels, streetwear brands, creative agencies, modern consumer brands, and tech companies that require an innovative, premium digital experience to stand out.',
    deliverables: [
      'Interactive 3D canvas touches & smooth fluid motion',
      'Editorial lookbook presentation & collection drops',
      'Sleek e-commerce product catalog with instant checkout pathways',
      'Aesthetic typography paired with modern dark mode styling'
    ]
  }
];

export interface BusinessWebsiteType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: string;
  deliverables: string[];
}

export const BUSINESS_WEBSITE_TYPES: BusinessWebsiteType[] = [
  {
    id: 'company-websites',
    title: 'Company Websites',
    subtitle: 'Corporate Platforms & Organizations',
    description: 'Establish a credible digital presence with structured service overviews, team presentations, client case studies, and clear inquiry channels.',
    badge: 'Corporate',
    icon: 'Building2',
    deliverables: ['Service Architecture', 'Team & About Sections', 'Client Consultation Funnel', 'Custom Admin Panel']
  },
  {
    id: 'business-portfolios',
    title: 'Business Portfolios',
    subtitle: 'Agencies, Architecture & Studios',
    description: 'High-impact visual showcases engineered to display your creative case studies, engineering blueprints, and past client successes.',
    badge: 'Portfolio',
    icon: 'Briefcase',
    deliverables: ['Interactive Project Galleries', 'High-Res Media Showcase', 'Client Proof & Testimonials', 'Inquiry Routing']
  },
  {
    id: 'landing-pages',
    title: 'Landing Pages',
    subtitle: 'Lead Generation & Product Launches',
    description: 'Conversion-focused landing pages engineered for paid advertising campaigns, product debuts, and fast visitor-to-lead acquisition.',
    badge: 'High Conversion',
    icon: 'Target',
    deliverables: ['Sub-Second Load Times', 'Objection-Handling Copy', 'Sticky Lead Capture Forms', 'Pixel & Analytics Ready']
  },
  {
    id: 'ecommerce-websites',
    title: 'E-Commerce Websites',
    subtitle: 'Boutiques, Brands & Storefronts',
    description: 'Modern shopping storefronts with clean product lookbooks, responsive inventory grids, customer cart flows, and direct WhatsApp/payment checkout.',
    badge: 'E-Commerce',
    icon: 'ShoppingBag',
    deliverables: ['Responsive Product Catalogs', 'Direct Checkout / WhatsApp Flow', 'Category Navigation', 'Mobile-First Shopping']
  },
  {
    id: 'service-websites',
    title: 'Service Websites',
    subtitle: 'Clinics, Contractors & Consultancies',
    description: 'Professional booking and inquiry websites built for doctors, law firms, home contractors, salons, and local service providers.',
    badge: 'Services',
    icon: 'Wrench',
    deliverables: ['Appointment / Quote Scheduling', 'Location & Maps Integration', 'Pricing & Package Breakdown', 'Instant WhatsApp Alerts']
  },
  {
    id: 'personal-brands',
    title: 'Personal Brands',
    subtitle: 'Founders, Executives & Creators',
    description: 'Distinctive, elegant personal platforms that elevate your personal authority, showcase speaking engagements, and attract premium opportunities.',
    badge: 'Personal Brand',
    icon: 'UserCheck',
    deliverables: ['Thought Leadership Layout', 'Media & Press Mentions', 'Contact & Booking System', 'Polished Minimalist Aesthetics']
  },
  {
    id: 'custom-web-experiences',
    title: 'Custom Web Experiences',
    subtitle: 'Interactive 3D & Bespoke Web Apps',
    description: 'Cutting-edge digital experiences featuring immersive 3D WebGL scenes, smooth fluid animations, custom user portals, and automated backends.',
    badge: '3D & Interactive',
    icon: 'Sparkles',
    deliverables: ['Interactive 3D Canvas / WebGL', 'Custom Micro-Interactions', 'Private Client Portals', 'Automated Integrations']
  }
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Huzaif',
    role: 'Developer & Co-Founder',
    bio: 'Co-Founder & Lead Engineer. Builds robust backend architectures, secure databases, custom admin control panels, and automated business workflows. Focused on engineering high-speed web infrastructure and effortless client management.',
    focusAreas: ['Backend & Databases', 'Custom Admin Panels', 'Automation & Workflows', 'System Security'],
    technicalPillars: ['Node.js & Databases', 'React & TypeScript', 'Workflow Automation', 'Admin Dashboards'],
    hobbies: ['Free Fire Gaming', 'Building Bots & Tools', 'PC Hardware', 'Exploring New Tech'],
    initials: 'H',
    avatarUrl: '/huzaif.jpg'
  },
  {
    name: 'Muhammad',
    role: 'Co-Founder & Design Lead',
    bio: 'Co-Founder. Heads marketing, client relations, and modern visual design. Crafts high-converting aesthetic user interfaces, brand storytelling, and ensures every client receives direct, responsive communication.',
    focusAreas: ['Marketing & Client Relations', 'UI/UX & Brand Design', 'Interactive Graphics', 'Cloud Deployment'],
    technicalPillars: ['Editorial UI Design', 'Client Success', 'Brand Strategy', 'Cloud Hosting & SSL'],
    hobbies: ['PUBG Gaming', 'Clean UI Design', 'Coding at Cafes', 'Discovering Web Trends'],
    initials: 'M',
    avatarUrl: '/muhammad.jpg'
  }
];

export const DEFAULT_SPECIAL_OFFER: SpecialOffer = {
  id: 'n8n-discount-30',
  title: '30% OFF n8n AI Automations & Special Web Rates',
  bannerText: '🔥 30% OFF Limited Time Offer on all n8n AI Automations + Cut-price advertising rates on Web Applications!',
  discountCode: 'VAYROX30',
  discountPercent: 30,
  active: true,
  tagline: '30% Discount on n8n Automations',
  badge: '30% OFF n8n Deals'
};

export const PLAN_TIERS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Starter Web App + Admin Panel',
    tagline: 'High-Speed Web Platform + Inquiries Dashboard',
    badge: 'Special Deal',
    originalPriceUSD: '$110',
    originalPricePKR: '₨30,000',
    priceUSD: '$75',
    pricePKR: '₨20,000',
    category: 'web',
    description: 'Fast, mobile-optimized digital platform for local businesses, shops, and founders, with your own custom Admin Panel to manage customer inquiries.',
    turnaround: '3–5 Days',
    bestFor: 'Local businesses, brands, clinics, and professionals seeking a high-performance presence and client management system',
    features: [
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
    badge: 'Popular 🔥',
    originalPriceUSD: '$145',
    originalPricePKR: '₨40,000',
    priceUSD: '$125',
    pricePKR: '₨35,000',
    category: 'web',
    description: 'Stand out from competitors with 3D WebGL graphics, smooth animations, an Admin Dashboard, and Google & Facebook ad tracking.',
    turnaround: '5–7 Days',
    bestFor: 'Modern brands and companies looking to impress visitors and track advertising results',
    features: [
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Everything in Starter Plan included',
      'Interactive 3D graphics & smooth animations',
      'Full Admin Panel to view, filter, and download leads',
      'Google Analytics & Facebook Meta Pixel setup',
      'Tested for high speed and mobile smoothness'
    ]
  },
  {
    id: 'business-suite',
    name: 'Business Suite',
    tagline: 'Full Commercial Platform, Lead CRM & Ad Tracking',
    badge: 'Commercial Pick',
    originalPriceUSD: '$215',
    originalPricePKR: '₨60,000',
    priceUSD: '$160',
    pricePKR: '₨45,000',
    category: 'web',
    description: 'Comprehensive multi-page commercial platform with inquiries CRM, portfolio/catalog showcase, customer WhatsApp interaction, and ad analytics.',
    turnaround: '6–8 Days',
    bestFor: 'Established businesses, e-commerce brands, agencies, and firms requiring a high-credibility commercial web presence',
    features: [
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Everything in Interactive 3D Plan included',
      'Multi-page commercial structure & product/service catalog',
      'Dedicated lead management CRM in Admin Panel',
      'Google Analytics 4 & Facebook Meta Pixel ad conversion tracking',
      'Fast edge CDN caching & SEO schema markup',
      '14 Days priority post-launch support'
    ]
  },
  {
    id: 'plus',
    name: 'Business Suite + WhatsApp Automations',
    tagline: 'Automatic WhatsApp Alerts & Google Sheets Sync',
    badge: 'Best Value ⚡',
    originalPriceUSD: '$285',
    originalPricePKR: '₨80,000',
    priceUSD: '$230',
    pricePKR: '₨65,000',
    category: 'web',
    description: 'Complete digital platform with intelligent automation. When a customer fills out a form, you instantly get a WhatsApp alert and a new row in your Google Sheet.',
    turnaround: '7–10 Days',
    bestFor: 'Growing businesses and startups that want instant customer alerts without manual data entry',
    features: [
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Everything in Business Suite Plan included',
      'Instant WhatsApp & Email alerts when a customer contacts you',
      'Automatic Google Sheets customer lead sync via webhooks',
      'Complete Admin Panel with order status tracking',
      'Language switch (English, Urdu, Arabic)',
      '30 days of direct developer support & updates'
    ]
  },
  {
    id: 'pro',
    name: 'Custom Websites & Enterprise Suite',
    tagline: 'Tailor-Made Systems & Bespoke Architecture',
    badge: 'Enterprise Suite',
    originalPriceUSD: '$360',
    originalPricePKR: '₨100,000',
    priceUSD: '$285',
    pricePKR: '₨80,000',
    category: 'web',
    description: 'Custom-engineered web platforms with user accounts, custom database architectures, external APIs, and automated business workflows made to your exact specifications.',
    turnaround: '10–15 Days',
    bestFor: 'Custom SaaS, startups, and companies needing bespoke software, custom databases, and automations',
    features: [
      'FREE 1 Year Fast Cloud Hosting & SSL Security',
      'Everything in Business Suite + Automations included',
      'Custom database & API connections',
      'User accounts & password logins',
      'Advanced multi-step business automations',
      'Dedicated cloud server setup & monitoring',
      'Direct ongoing developer support with Huzaif & Muhammad'
    ]
  }
];

export const N8N_PLANS: N8NPlan[] = [
  {
    id: 'n8n-voice-agent',
    name: 'AI Voice & Calling Agent (Google Calendar Tools Attached)',
    tagline: 'Autonomous Calling, Voice Dialogue & Live Calendar Booking',
    badge: 'Most Popular 🔥 (30% OFF)',
    originalPriceUSD: '$145',
    originalPricePKR: '₨40,000',
    priceUSD: '$100',
    pricePKR: '₨28,000',
    discountPercent: 30,
    category: 'n8n',
    description: 'An autonomous conversational AI voice agent that speaks directly with your incoming callers and dials leads automatically. Checks Google Calendar in real-time, books confirmed appointments, sends instant WhatsApp confirmation to callers, and logs full transcripts to your CRM.',
    turnaround: '3–5 Days',
    bestFor: 'Real estate agents, clinics, consultancies, agencies, salons, and businesses seeking zero-missed-call booking.',
    toolsAttached: [
      'Google Calendar API (Live Booking Tool)',
      'Vapi / Retell / Twilio AI Voice Node',
      'WhatsApp Cloud API Instant Confirmation',
      'Google Sheets CRM Lead Synchronization',
      'Whisper Audio Transcription & Call Logs',
      'Gemini / OpenAI Conversational Reasoning'
    ],
    features: [
      'FREE 1 Year Fast Cloud Webhook Hosting included',
      'Autonomous 24/7 inbound & outbound phone call handling in ultra-realistic natural voice',
      'Attached Google Calendar Tool: Queries open slots in real-time and books meetings instantly',
      'Instant WhatsApp & SMS confirmation message with calendar invite sent to the caller',
      'Full call audio recordings, text transcripts, and customer intent summaries saved to your Sheet/CRM',
      'Custom knowledge base: Answers FAQs, pricing, service packages, and office location',
      'Smart emergency escalation: Transfers critical callers to your personal mobile'
    ],
    workflowSteps: [
      { step: '1. Inbound Call Trigger', desc: 'Customer dials your business phone number or requests a callback', icon: 'PhoneCall' },
      { step: '2. Conversational Voice Engine', desc: 'AI speaks in natural human tone, answers inquiries, and understands intent', icon: 'Bot' },
      { step: '3. Google Calendar Tool Query', desc: 'Agent checks live available slots on your calendar and books confirmed time', icon: 'Calendar' },
      { step: '4. WhatsApp Alert & CRM Sync', desc: 'Sends instant WhatsApp confirmation to caller and logs full audio/transcript in Sheets', icon: 'MessageSquare' }
    ],
    demoVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    demoImageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'n8n-meta-replier',
    name: 'All Meta Apps AI Auto-Replier (WhatsApp, Instagram & Messenger)',
    tagline: 'Omnichannel or Single-App Instant AI Replier for All Meta Platforms',
    badge: 'Meta Certified 💬 (30% OFF)',
    originalPriceUSD: '$160',
    originalPricePKR: '₨45,000',
    priceUSD: '$112',
    pricePKR: '₨31,500',
    discountPercent: 30,
    category: 'n8n',
    description: 'An autonomous AI conversational agent connected to all Meta apps (WhatsApp Business Cloud API, Instagram DMs, and Facebook Messenger) — or tailored for your single chosen app. Replies in under 2 seconds, understands voice notes, handles product inquiries & pricing, and routes hot buyers to your phone.',
    turnaround: '3–4 Days',
    bestFor: 'E-commerce brands, retail stores, coaching agencies, and local services receiving heavy DM traffic on WhatsApp, Instagram, or Facebook.',
    toolsAttached: [
      'WhatsApp Business Cloud API Node',
      'Meta Instagram Graph API Node',
      'Facebook Messenger Webhooks',
      'Meta Access Token & Webhook Manager',
      'Google Sheets CRM Lead Logger',
      'Telegram / WhatsApp Hot Lead Alert Bot'
    ],
    features: [
      'FREE 1 Year Fast Cloud Webhook Hosting included',
      'Omnichannel setup: works across WhatsApp, Instagram DMs, and Messenger simultaneously (or single platform)',
      'Under 2-second reply speed 24/7 with human-like contextual comprehension and natural empathy',
      'Understands audio voice notes, photo inquiries, and multi-language messages (English, Urdu, etc.)',
      'Structured lead qualification: gathers customer contact, budget, and project requirements',
      'Real-time synchronization into Google Sheets with lead classification (Hot, Warm, Cold)',
      'Seamless handoff trigger: alerts your personal WhatsApp when a customer requests a human agent'
    ],
    workflowSteps: [
      { step: '1. Meta Inbound DM Trigger', desc: 'Customer messages via WhatsApp, Instagram DM, or Messenger', icon: 'MessageCircle' },
      { step: '2. AI Context & Intent Parsing', desc: 'Evaluates inquiry, parses voice notes or text, and matches company knowledge', icon: 'Sliders' },
      { step: '3. Smart Instant AI Response', desc: 'Sends accurate, friendly response with product details and qualification questions', icon: 'Bot' },
      { step: '4. CRM Sync & Hot Lead Alert', desc: 'Logs conversation in Sheets and pings your personal WhatsApp for VIP buyers', icon: 'BellRing' }
    ],
    demoVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    demoImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-emerald-500 to-teal-500'
  },
  {
    id: 'n8n-email-replier-poster',
    name: 'AI Email Analyzer, Smart Auto-Replier & Meta Auto-Poster',
    tagline: 'Analyzes Inbound Emails, Auto-Drafts Responses & Auto-Posts to Meta Apps',
    badge: 'High ROI ✉️ (30% OFF)',
    originalPriceUSD: '$125',
    originalPricePKR: '₨35,000',
    priceUSD: '$88',
    pricePKR: '₨24,500',
    discountPercent: 30,
    category: 'n8n',
    description: 'Continuously analyzes incoming customer emails with AI (classifying urgency, sentiment, invoices, and client inquiries) and sends high-converting replies 24/7. Also includes an autonomous Meta auto-poster that publishes branded announcements across WhatsApp, Instagram, and Facebook.',
    turnaround: '3–5 Days',
    bestFor: 'Service providers, busy executives, agencies, and online brands handling high email volumes while needing consistent social presence.',
    toolsAttached: [
      'Gmail & Outlook AI Mailbox Webhooks',
      'Gemini / GPT-4o Intent & Sentiment Classifier',
      'Draft & Auto-Send Approval Engine',
      'WhatsApp Channels & Status Publishing Node',
      'Instagram & Facebook Meta Graph Auto-Poster',
      'Notion & Google Sheets Mail Analytics'
    ],
    features: [
      'FREE 1 Year Fast Cloud Webhook Hosting included',
      'Smart email analysis: classifies emails by intent (urgent inquiry, quote request, billing, support) in real-time',
      'Contextual AI auto-reply: generates human-grade, polite responses tailored to your company tone',
      'Customizable approval mode: auto-send standard FAQs, or save drafts for 1-click mobile approval',
      'Autonomous Meta Auto-Poster: transforms news, testimonials, or products into formatted Meta posts',
      'Choose omnichannel posting across WhatsApp, Instagram, and Facebook, or select single channels',
      'Automated daily digest: delivers a morning summary of inbound emails and social reach to your WhatsApp'
    ],
    workflowSteps: [
      { step: '1. Email & Content Ingestion', desc: 'Monitors Gmail/Outlook inbox and watches your content queue', icon: 'FileText' },
      { step: '2. AI Email Analysis & Scoring', desc: 'Extracts customer intent, urgency level, and determines the optimal reply strategy', icon: 'Sparkles' },
      { step: '3. Context-Aware Auto-Reply', desc: 'Sends or drafts customized email response in your exact brand voice', icon: 'Send' },
      { step: '4. Meta Cross-Posting Node', desc: 'Publishes formatted post/status across WhatsApp Channels, Instagram, and Facebook', icon: 'Share2' }
    ],
    demoVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    demoImageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'n8n-nasa-agent',
    name: 'NASA Space Intelligence Agent & Interactive Cosmos Explorer',
    tagline: 'Live NASA Open API Chat UI, Space Discoveries & Mars Rover Telemetry',
    badge: 'NASA Open API 🚀 (30% OFF)',
    originalPriceUSD: '$145',
    originalPricePKR: '₨40,000',
    priceUSD: '$100',
    pricePKR: '₨28,000',
    discountPercent: 30,
    category: 'n8n',
    description: 'Custom-engineered space intelligence web application and n8n backend powered by official NASA Open APIs. Features an interactive chat agent where users can query cosmic data, daily APOD HD captures, Mars Rover surface images, and Near-Earth Asteroid trackers.',
    turnaround: '3–5 Days',
    bestFor: 'Educational platforms, space science enthusiasts, research labs, tech startups, and digital creators wanting interactive API-driven agents.',
    toolsAttached: [
      'Official NASA Open API Integration (api.nasa.gov)',
      'NASA APOD (Astronomy Picture of the Day) Stream',
      'NASA Mars Rover Photos API (Curiosity/Perseverance)',
      'NASA NeoWs Near-Earth Asteroids Tracker',
      'NASA Exoplanet Archive & TechTransfer Data',
      'Interactive React Cosmos Chat UI + Gemini AI Reasoner'
    ],
    features: [
      'FREE 1 Year Fast Cloud Edge Hosting included',
      'Real-time query engine connected to official NASA Open APIs for live space science data',
      'Astronomy Picture of the Day (APOD): fetches daily HD cosmic images, explanations, and metadata',
      'Mars Surface Rover Explorer: queries real rover photographs by Sol date and camera perspective',
      'Near-Earth Asteroid Watch: tracks hazardous space objects passing close to Earth with velocity metrics',
      'Interactive natural language chat model: answers questions about astronomy, cosmos history, and NASA missions',
      'Lightweight modern React interface with dark cosmic aesthetics and high-speed edge caching'
    ],
    workflowSteps: [
      { step: '1. User Space Query or Trigger', desc: 'User asks a space question or requests latest cosmic imagery in the UI', icon: 'Search' },
      { step: '2. n8n API Router & Tool Call', desc: 'Agent identifies whether to query APOD, Mars Rover, Asteroid NeoWs, or Exoplanets', icon: 'Cpu' },
      { step: '3. NASA API Live Telemetry Fetch', desc: 'Pulls real JSON telemetry, high-resolution imagery, and mission logs from NASA', icon: 'Database' },
      { step: '4. AI Synthesis & Visual Delivery', desc: 'Gemini model formats clear scientific explanation and renders visual media in the UI', icon: 'Sparkles' }
    ],
    demoVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    demoImageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    accentColor: 'from-amber-500 to-rose-500'
  }
];

// Master Unified Plans List combining all Web & n8n plans in exact same schema
export const ALL_UNIFIED_PLANS: PlanItem[] = [
  ...PLAN_TIERS.map(p => ({
    id: p.id,
    category: 'web' as const,
    name: p.name,
    tagline: p.tagline,
    badge: p.badge,
    description: p.description,
    originalPricePKR: p.originalPricePKR,
    originalPriceUSD: p.originalPriceUSD,
    pricePKR: p.pricePKR || '₨30,000',
    priceUSD: p.priceUSD || '$110',
    discountPercent: p.discountPercent,
    turnaround: p.turnaround,
    bestFor: p.bestFor,
    features: p.features,
    toolsAttached: p.toolsAttached
  })),
  ...N8N_PLANS.map(p => ({
    id: p.id,
    category: 'n8n' as const,
    name: p.name,
    tagline: p.tagline,
    badge: p.badge,
    description: p.description,
    originalPricePKR: p.originalPricePKR,
    originalPriceUSD: p.originalPriceUSD,
    pricePKR: p.pricePKR,
    priceUSD: p.priceUSD,
    discountPercent: p.discountPercent || 30,
    turnaround: p.turnaround,
    bestFor: p.bestFor,
    features: p.features,
    toolsAttached: p.toolsAttached,
    workflowSteps: p.workflowSteps
  }))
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
    title: 'Modern Design & 3D Interactivity',
    description: 'Immersive 3D effects, smooth animations, and contemporary aesthetic design that give your brand a modern, innovative presence.',
    icon: 'sparkles'
  },
  {
    title: 'Seamless Responsive Layouts',
    description: 'Flawlessly optimized for mobile phones, tablets, laptops, and desktop screens with zero layout shifts or touch lag.',
    icon: 'smartphone'
  },
  {
    title: 'Fast Performance & Clean Code',
    description: 'Handcrafted with semantic TypeScript, React, and Vite. Sub-second loading times with zero laggy drag-and-drop builder bloat.',
    icon: 'zap'
  },
  {
    title: 'User-Friendly Interfaces & Admin Panels',
    description: 'Intuitive navigation for visitors paired with a private, password-protected admin dashboard to review inquiries and manage leads.',
    icon: 'layout'
  },
  {
    title: 'SEO-Friendly Structure & Tags',
    description: 'Clean semantic HTML, OpenGraph social sharing previews, Google Search Console indexing, and rich snippet schemas.',
    icon: 'search'
  },
  {
    title: 'Conversion-Focused Architecture',
    description: 'Benefit-first copywriting, strategic objection handling, and frictionless direct contact channels that convert traffic into revenue.',
    icon: 'trending-up'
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
    domainIncluded: false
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
    domainIncluded: false
  }
];

export const CLIENT_REVIEWS: ClientReview[] = [];

// Real Live Client Websites & Projects engineered by Huzaif & Muhammad
import irfanPreviewImg from '../assets/images/irfan_construction_preview_1789403370592.jpg';
import spicyPreviewImg from '../assets/images/spicy_corner_preview_1789403390039.jpg';
import amWearPreviewImg from '../assets/images/am_wear_preview_1789403406904.jpg';
import shoesPreviewImg from '../assets/images/shoes_preview_1792916748720.jpg';

export { type WebsiteProject } from '../types';

export const MY_WEBSITES_AND_PROJECTS: WebsiteProject[] = [
  {
    id: 'irfan-construction',
    name: 'Irfan Construction',
    title: 'Irfan Construction — Corporate & Engineering Platform',
    url: 'https://irfanconstruction.netlify.app/',
    displayUrl: 'irfanconstruction.netlify.app',
    category: 'Corporate Engineering & Construction',
    badge: 'Strength 1 • Business-Focused',
    imageUrl: irfanPreviewImg,
    headline: 'Professional, Clear & Trustworthy Commercial Presence',
    description: 'A professional, clear, trustworthy, service-focused website designed around real business needs rather than unnecessary effects. Built to help commercial clients assess capabilities, review engineering milestones, and reach out immediately.',
    turnaround: 'Built in 4 Days',
    projectType: 'Client',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Netlify Edge', 'Responsive UI', 'WhatsApp API'],
    features: [
      'Interactive architectural portfolio gallery with structural project breakdowns',
      'Direct WhatsApp and instant phone consultation buttons for commercial tenders',
      'Ultra-fast sub-second loading on mobile, tablet, and desktop',
      'Technical SEO tags and Google Maps verified business indexing'
    ],
    highlights: ['Trust & Credibility', 'Zero Unnecessary Effects', 'Direct Consultation Engine'],
    strengthId: 'business-focused',
    strengthTitle: '1. Business-Focused Website',
    strengthTagline: 'Professional, Clear, Trustworthy & Service-Focused',
    strengthSummary: 'Designed around real business needs rather than unnecessary effects. Clear structure, professional credibility, and frictionless contact channels.',
    whyThisDesign: 'For a construction and civil engineering firm, visitors need immediate proof of capability, project scale, and reliability. Distracting animations or heavy 3D visuals would get in the way; clean, high-speed clarity builds commercial confidence.'
  },
  {
    id: 'spicy-corner',
    name: 'Spicy Corner',
    title: 'Spicy Corner — Restaurant & Online Food Ordering',
    url: 'https://spicycorner.lovable.app/',
    displayUrl: 'spicycorner.lovable.app',
    category: 'Restaurant, Fast Food & Culinary',
    badge: 'Strength 2 • Branded & Themed',
    imageUrl: spicyPreviewImg,
    headline: 'Appetizing, Creative & Highly Themed Food Showcase',
    description: 'A visually impressive, creative, highly themed, and memorable website designed around the restaurant’s distinct culinary identity. Delivers an appetizing visual atmosphere that engages food lovers and drives orders.',
    turnaround: 'Built in 3 Days',
    projectType: 'Demo',
    techStack: ['React', 'Tailwind CSS', 'Lovable Engine', 'Interactive UI', 'Mobile-First Design'],
    features: [
      'Interactive food catalog and categorized menu explorer with prices',
      'High-resolution gourmet food photography and sizzling visual elements',
      'Direct order routing to WhatsApp for fast dine-in, pickup, and delivery',
      'Ultra-fluid mobile-first layout optimized for thumb navigation on smartphones'
    ],
    highlights: ['Vibrant Brand Identity', 'Appetizing Menu Flow', 'Instant Dine-in / Delivery'],
    strengthId: 'branded-themed',
    strengthTitle: '2. Branded & Themed Website',
    strengthTagline: 'Visually Impressive, Creative & Memorable',
    strengthSummary: 'Designed around the business’s unique culinary identity with rich atmosphere, appetizing aesthetics, and playful brand storytelling.',
    whyThisDesign: 'Restaurants thrive on sensory appeal, warmth, and emotion. A vibrant, richly themed visual design reflects the restaurant’s energy, showcases signature dishes enticingly, and encourages spontaneous ordering.'
  },
  {
    id: 'am-wear',
    name: 'AM Wear',
    title: 'AM Wear — Streetwear & Fashion Apparel Store',
    url: 'https://amwear.lovable.app/',
    displayUrl: 'amwear.lovable.app',
    category: 'Fashion, Streetwear & E-Commerce Store',
    badge: 'Strength 3 • Advanced Interactive',
    imageUrl: amWearPreviewImg,
    headline: 'Modern Animations, 3D Effects & Premium Fashion Presentation',
    description: 'An advanced interactive website featuring modern animations, interactive elements, 3D effects, premium visual presentation, and engaging user experiences. Built for an urban streetwear label that demands cutting-edge aesthetics.',
    turnaround: 'Built in 5 Days',
    projectType: 'Concept',
    techStack: ['React', 'Tailwind CSS', 'Lovable Cloud', 'E-Commerce Storefront', 'Fluid Motion'],
    features: [
      'Sleek modern animations, subtle 3D touches, and fluid scroll interactions',
      'Editorial lookbook layouts highlighting limited seasonal apparel drops',
      'Responsive apparel product grid with instantaneous filtering and view transitions',
      'Direct checkout pathways and WhatsApp inquiry options for premium buyers'
    ],
    highlights: ['Interactive 3D & Motion', 'Editorial Lookbook', 'High-Engagement UI'],
    strengthId: 'advanced-interactive',
    strengthTitle: '3. Advanced Interactive Website',
    strengthTagline: 'Modern Animations, 3D Effects & Premium Immersion',
    strengthSummary: 'Modern animations, interactive elements, 3D effects, and premium visual presentation that command attention and deliver an unforgettable brand impression.',
    whyThisDesign: 'Streetwear and contemporary fashion audiences appreciate aesthetics, modern digital culture, and innovation. Smooth micro-interactions and interactive 3D elements establish high-end brand prestige.'
  },
  {
    id: '360-shoes',
    name: '360 Shoes',
    title: '360 Shoes — Footwear Boutique & 360° Interactive Showcase',
    url: 'https://360shoes.lovable.app/',
    displayUrl: '360shoes.lovable.app',
    category: 'Footwear & E-Commerce Boutique',
    badge: 'Strength 3 • 360° Interactive',
    imageUrl: shoesPreviewImg,
    headline: 'Interactive Sneaker Showcase with 360° Rotation & Instant WhatsApp Checkout',
    description: 'An interactive e-commerce boutique engineered for footwear brands. Features a tactile 360-degree rotating sneaker canvas, quick size selectors, real-time stock status, and a friction-free WhatsApp checkout flow designed for rapid mobile conversions.',
    turnaround: 'Built in 4 Days',
    projectType: 'Concept',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', '360° Canvas', 'WhatsApp Checkout', 'Vite'],
    features: [
      'Interactive 360° rotating sneaker canvas with drag and pinch-to-zoom controls',
      'One-tap WhatsApp checkout with auto-generated order summary and size selection',
      'High-conversion mobile product page with zero lag on low-bandwidth networks',
      'Automated product schema and OpenGraph preview for viral social sharing'
    ],
    highlights: ['360° Interactive Canvas', 'Friction-Free WhatsApp Checkout', 'Sub-Second Mobile UX'],
    strengthId: 'advanced-interactive',
    strengthTitle: '3. Advanced Interactive Website',
    strengthTagline: '360° Product Rotation & High-Speed Mobile Checkout',
    strengthSummary: 'Interactive 360-degree product experience giving shoppers tactile visual confidence in footwear textures, soles, and build quality.',
    whyThisDesign: 'High-end footwear buyers demand tactile visual verification before purchasing. An interactive 360° rotation paired with instant WhatsApp checkout removes hesitation and drives immediate purchases.'
  }
];

// Alias for backwards compatibility
export const MY_PROJECTS = MY_WEBSITES_AND_PROJECTS;
export const PORTFOLIO_PROJECTS = MY_WEBSITES_AND_PROJECTS;

export const STUDIO_FAQS = [
  {
    q: 'Is 1 year of free cloud hosting included with every plan?',
    a: 'Yes! Every single package (Starter, Standard, Plus, and Pro) includes 1 full year of high-speed managed cloud edge hosting and automated SSL certificates at zero extra charge. You can connect your existing domain or purchase one easily.'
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
