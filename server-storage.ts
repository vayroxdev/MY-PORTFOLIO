import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'studio_store.json');
const FOUNDERS_DIR = path.resolve(process.cwd(), 'public', 'assets', 'founders');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(FOUNDERS_DIR)) {
  fs.mkdirSync(FOUNDERS_DIR, { recursive: true });
}

export interface StoredFounder {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  focusAreas: string[];
  initials: string;
}

export interface StoredFAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
  updatedAt: string;
}

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  selectedPlan: string;
  selectedAddons: string[];
  message: string;
  createdAt: string;
  status: 'new' | 'reviewed' | 'scoped' | 'contacted';
}

export interface StoredOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  plan: string;
  addons: string[];
  status: 'quote_generated' | 'order_confirmed' | 'in_development' | 'testing_and_hosting' | 'completed';
  priceUSD: string;
  pricePKR: string;
  scopeDetails: string;
  freeHostingIncluded: boolean;
  domainIncluded: boolean;
  createdAt: string;
}

export interface StoredReview {
  id: string;
  author: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  projectType: string;
  projectName?: string;
  timeAgo: string;
  verified: boolean;
  status: 'approved' | 'pending' | 'hidden';
  date: string;
}

export interface StudioStore {
  founders: StoredFounder[];
  faqs: StoredFAQ[];
  inquiries: StoredInquiry[];
  orders: StoredOrder[];
  reviews: StoredReview[];
}

const INITIAL_STORE: StudioStore = {
  founders: [
    {
      id: 'huzaif',
      name: 'Huzaif',
      role: 'Developer & Co-Founder',
      bio: 'Co-Founder & Developer. Builds fast backend code, secure databases, custom admin panels, and WhatsApp automations. Passionate about automating daily business tasks and making websites easy to manage.',
      avatarUrl: '/assets/founders/huzaif.jpg',
      focusAreas: ['Custom Admin Panels', 'WhatsApp & n8n Automations', 'Backend & Databases', 'Security'],
      initials: 'H'
    },
    {
      id: 'muhammad',
      name: 'Muhammad',
      role: 'Developer & Co-Founder',
      bio: 'Co-Founder & Developer. Designs clean, responsive user interfaces, smooth 3D interactive graphics, and fast cloud hosting. Dedicated to making every website look great on mobile and computer screens.',
      avatarUrl: '/assets/founders/muhammad.jpg',
      focusAreas: ['Interactive 3D Visuals', 'Mobile & Desktop UI', 'Admin Panel Design', 'Cloud Hosting & SSL'],
      initials: 'M'
    }
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Is 1 year of free cloud hosting included with every plan?',
      answer: 'Yes! Every single package (Starter, Standard, Plus, and Pro) includes 1 full year of high-speed managed cloud edge hosting and automated SSL certificates at zero extra charge. You can connect your existing domain or purchase one easily.',
      category: 'Hosting & Security',
      order: 1,
      published: true,
      updatedAt: '2026-03-01'
    },
    {
      id: 'faq-2',
      question: 'Can I view and manage leads on my own without writing code?',
      answer: 'Yes! Every build includes your own custom Admin Control Panel where you can view every client inquiry, status, email, phone number, and timestamp in real time.',
      category: 'Web Development',
      order: 2,
      published: true,
      updatedAt: '2026-03-01'
    },
    {
      id: 'faq-3',
      question: 'How fast will my website load?',
      answer: 'We engineer websites for sub-second loading speeds (typically under 0.8s) with 95+ scores on Google PageSpeed Insights and Core Web Vitals.',
      category: 'Performance',
      order: 3,
      published: true,
      updatedAt: '2026-03-01'
    },
    {
      id: 'faq-4',
      question: 'Who will I communicate with during the project?',
      answer: 'You communicate directly with Huzaif and Muhammad — the two equal developers who actually write and ship your code. You never deal with junior interns or account salespeople.',
      category: 'Process & Pricing',
      order: 4,
      published: true,
      updatedAt: '2026-03-01'
    }
  ],
  inquiries: [
    {
      id: 'inq-9281',
      name: 'Tariq Al-Mansoor',
      email: 'tariq@apexlogistics.ae',
      phone: '+971 50 123 4567',
      selectedPlan: 'Business Suite + WhatsApp Automations',
      selectedAddons: ['n8n Workflow Automation', 'Interactive 3D WebGL Experience'],
      message: 'Looking for Huzaif and Muhammad to build an automated site where form submissions trigger instant WhatsApp notifications.',
      createdAt: '2026-09-09 09:40',
      status: 'reviewed'
    }
  ],
  orders: [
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
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Tariq Al-Mansoor',
      company: 'Apex Logistics Dubai',
      role: 'Managing Director',
      content: 'Huzaif and Muhammad delivered our freight portal 3 days ahead of schedule. Bespoke code with zero template lag. The custom admin panel and n8n WhatsApp alerts save our team hours daily.',
      rating: 5,
      projectType: 'Logistics Website + Admin Panel',
      timeAgo: '1 week ago',
      verified: true,
      status: 'approved',
      date: 'Sep 2, 2026'
    },
    {
      id: 'rev-2',
      author: 'Marcus Sterling',
      company: 'Vanguard Capital Partners',
      role: 'Head of Operations',
      content: 'Vayrox rebuilt our client intake flow with interactive 3D elements. Pixel-perfect on both mobile and desktop. Best developer communication we have experienced.',
      rating: 5,
      projectType: 'Fintech Portal & Cloud Host',
      timeAgo: '2 weeks ago',
      verified: true,
      status: 'approved',
      date: 'Aug 24, 2026'
    },
    {
      id: 'rev-3',
      author: 'Sarah Lin',
      company: 'Kroma Creative Studio',
      role: 'Co-Founder & Creative Director',
      content: 'No unnecessary agency layers. Being able to chat directly with Huzaif and Muhammad on WhatsApp made revisions effortless. 10/10 craftsmanship.',
      rating: 5,
      projectType: 'Design Agency Full Build',
      timeAgo: '3 weeks ago',
      verified: true,
      status: 'approved',
      date: 'Aug 18, 2026'
    }
  ]
};

export function readStore(): StudioStore {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      const data = JSON.parse(raw);
      // Ensure all keys exist
      return {
        founders: data.founders || INITIAL_STORE.founders,
        faqs: data.faqs || INITIAL_STORE.faqs,
        inquiries: data.inquiries || INITIAL_STORE.inquiries,
        orders: data.orders || INITIAL_STORE.orders,
        reviews: data.reviews || INITIAL_STORE.reviews
      };
    }
  } catch (err) {
    console.error('Error reading store file, falling back to initial:', err);
  }
  writeStore(INITIAL_STORE);
  return INITIAL_STORE;
}

export function writeStore(store: StudioStore): void {
  try {
    const tempFile = STORE_FILE + '.tmp';
    fs.writeFileSync(tempFile, JSON.stringify(store, null, 2), 'utf-8');
    fs.renameSync(tempFile, STORE_FILE);
  } catch (err) {
    console.error('Error writing store file:', err);
  }
}
