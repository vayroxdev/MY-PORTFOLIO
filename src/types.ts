export type ThemeMode = 'dark' | 'light';

export type NavPage = 'home' | 'services' | 'work' | 'about' | 'contact' | 'privacy' | 'terms' | 'staff' | 'vault' | 'portal' | 'not-found';

export interface PlanTier {
  id: 'starter' | 'standard' | 'plus' | 'pro';
  name: string;
  tagline: string;
  badge?: string;
  description: string;
  priceUSD?: string;
  pricePKR?: string;
  features: string[];
  bestFor: string;
  turnaround: string;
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
  role: 'Developer';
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
  verified?: boolean;
  status?: 'approved' | 'pending' | 'hidden';
  projectName?: string;
  date?: string;
}
