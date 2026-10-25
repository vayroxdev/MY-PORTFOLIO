export type ThemeMode = 'dark' | 'light';

export type NavPage = 'home' | 'services' | 'work' | 'about' | 'process' | 'faq' | 'contact' | 'privacy' | 'terms' | 'staff' | 'vault' | 'portal' | 'case-study' | 'not-found';

export type PlanCategory = 'web' | 'n8n' | 'custom';

export interface PlanItem {
  id: string;
  category: PlanCategory;
  name: string;
  tagline: string;
  badge?: string;
  description: string;
  originalPricePKR?: string;
  originalPriceUSD?: string;
  pricePKR: string;
  priceUSD: string;
  discountPercent?: number;
  turnaround: string;
  bestFor: string;
  features: string[];
  toolsAttached?: string[];
  workflowSteps?: { step: string; desc: string; icon?: string }[];
  isCustom?: boolean;
  highlight?: boolean;
}

export interface SpecialOffer {
  id: string;
  title: string;
  bannerText: string;
  discountCode: string;
  discountPercent: number;
  active: boolean;
  tagline?: string;
  badge?: string;
}

export interface PlanTier {
  id: 'starter' | 'standard' | 'plus' | 'pro' | string;
  name: string;
  tagline: string;
  badge?: string;
  description: string;
  originalPriceUSD?: string;
  originalPricePKR?: string;
  priceUSD?: string;
  pricePKR?: string;
  discountPercent?: number;
  features: string[];
  bestFor: string;
  turnaround: string;
  category?: PlanCategory;
  toolsAttached?: string[];
}

export interface N8NPlan {
  id: 'n8n-voice-agent' | 'n8n-meta-replier' | 'n8n-email-replier-poster' | 'n8n-nasa-agent' | string;
  name: string;
  tagline: string;
  badge?: string;
  originalPriceUSD?: string;
  originalPricePKR?: string;
  priceUSD: string;
  pricePKR: string;
  discountPercent?: number;
  description: string;
  turnaround: string;
  bestFor: string;
  toolsAttached: string[];
  features: string[];
  workflowSteps: { step: string; desc: string; icon?: string }[];
  demoVideoUrl?: string;
  demoImageUrl?: string;
  accentColor: string;
  category?: PlanCategory;
}

export interface ServiceAddon {
  id: string;
  title: string;
  description: string;
  category: 'growth' | 'infrastructure' | 'automation';
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  selectedPlan: string;
  selectedAddons: string[];
  message: string;
  createdAt: string;
  status: 'new' | 'reviewed' | 'scoped' | 'contacted';
  notes?: string;
}

export interface ClientOrder {
  id: string; // e.g. VYX-ORD-9281
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  plan: string;
  addons: string[];
  scopeDetails: string;
  priceUSD?: string;
  pricePKR?: string;
  createdAt: string;
  status: 'quote_generated' | 'order_confirmed' | 'in_development' | 'testing_and_hosting' | 'completed';
  freeHostingIncluded?: boolean;
  domainIncluded?: boolean;
  domainName?: string;
}

export interface Founder {
  name: string;
  role: string;
  bio: string;
  focusAreas: string[];
  technicalPillars: string[];
  hobbies?: string[];
  initials: string;
  avatarUrl?: string;
}

export interface ClientReview {
  id: string;
  author: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  projectType: string;
  timeAgo: string;
  verified: boolean;
  status: 'approved' | 'pending' | 'hidden';
  projectName?: string;
  date?: string;
  notes?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  targetType: 'inquiry' | 'order' | 'review' | 'plan' | 'auth' | 'settings' | 'system';
  targetId?: string;
  adminName: string;
  details: string;
}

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
  strengthId: 'business-focused' | 'branded-themed' | 'advanced-interactive';
  strengthTitle: string;
  strengthTagline: string;
  strengthSummary: string;
  whyThisDesign: string;
  projectType?: 'Client' | 'Concept' | 'Demo';
}
