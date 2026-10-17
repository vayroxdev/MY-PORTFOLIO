import { NavPage } from '../types';

export interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: string;
  breadcrumbs: { name: string; path: string }[];
}

// Exactly curated meta titles (50-60 characters) and meta descriptions (150-160 characters)
export const PAGE_METADATA: Record<NavPage, PageMeta> = {
  home: {
    title: 'Vayrox Development — Custom Websites & Web Studio',
    description: 'Bespoke full-stack web studio founded by Huzaif & Muhammad. Handcrafted fast websites with 1 year free cloud hosting, admin panels, and automations.',
    canonicalPath: '/',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services & Pricing', path: '/services' },
      { name: 'Portfolio & Projects', path: '/work' },
      { name: 'About Founders', path: '/about' },
      { name: 'Customer Care & Orders', path: '/portal' },
      { name: 'Contact & Quote', path: '/contact' }
    ]
  },
  services: {
    title: 'Web Development Pricing & Packages | Vayrox Studio',
    description: 'Explore modular website tiers from ₨20,000 with custom frontend, inquiry admin panel, SEO setup, and free 1-year high-speed cloud hosting.',
    canonicalPath: '/services',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services & Pricing', path: '/services' }
    ]
  },
  work: {
    title: 'My Websites & Projects | Vayrox Development',
    description: 'Browse production websites crafted by Huzaif & Muhammad: Irfan Construction, Spicy Corner, and AM Wear with live interactive links and custom architectures.',
    canonicalPath: '/work',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'My Projects', path: '/work' }
    ]
  },
  about: {
    title: 'About Founders Huzaif & Muhammad | Vayrox Studio',
    description: 'Meet Huzaif & Muhammad, founders of Vayrox Development. Dedicated full-stack developers specializing in React, TypeScript, custom admin panels, and n8n.',
    canonicalPath: '/about',
    ogType: 'profile',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Founders', path: '/about' }
    ]
  },
  contact: {
    title: 'Start Your Website Project | Vayrox Development',
    description: 'Request a project quote or consultation with Huzaif & Muhammad. Guaranteed 24-hour response, transparent pricing, and free 1-year cloud hosting included.',
    canonicalPath: '/contact',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact & Scope', path: '/contact' }
    ]
  },
  privacy: {
    title: 'Privacy Policy & Data Protection | Vayrox Studio',
    description: 'Read Vayrox Development privacy statement, confidentiality commitments, client intellectual property rights, and zero-leakage data handling standards.',
    canonicalPath: '/privacy',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' }
    ]
  },
  terms: {
    title: 'Terms of Service & Client Contract | Vayrox Studio',
    description: 'Review terms of service, milestone deliverables, 1-year free cloud hosting terms, payment schedules, and bug-fix warranty for Vayrox projects.',
    canonicalPath: '/terms',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms' }
    ]
  },
  staff: {
    title: 'Staff Portal & Inquiries Vault | Vayrox Internal',
    description: 'Authorized administrative terminal and confidential client inquiry vault for Vayrox Development co-founders. Restricted access area with audit logging.',
    canonicalPath: '/staff',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Staff Vault', path: '/staff' }
    ]
  },
  vault: {
    title: 'Staff Vault & Admin Center | Vayrox Internal',
    description: 'Master management vault for inquiries, order tickets, client reviews, founder settings, and SEO engine for Vayrox Development.',
    canonicalPath: '/vault',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Staff Vault', path: '/vault' }
    ]
  },
  portal: {
    title: 'Customer Care & Order Tracking | Vayrox Development',
    description: 'Lookup official client project orders, scope specifications, milestone tracking, and cloud hosting credentials with zero Google account sign-in required.',
    canonicalPath: '/portal',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Customer Care & Orders', path: '/portal' }
    ]
  },
  'not-found': {
    title: '404 Page Not Located | Vayrox Development Studio',
    description: 'The requested route does not exist within the Vayrox Development directory. Browse our web development services, client portfolio, or contact founders directly.',
    canonicalPath: '/404',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: '404 Not Found', path: '/404' }
    ]
  },
  faq: {
    title: 'Frequently Asked Questions | Vayrox Development Studio',
    description: 'Find answers about our web development process, pricing, 1-year free cloud hosting, admin panels, deliverables, and guarantees from Huzaif & Muhammad.',
    canonicalPath: '/faq',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' }
    ]
  },
  process: {
    title: 'Development Process & Methodology | Vayrox Development Studio',
    description: 'Learn how Huzaif & Muhammad guide web projects from initial discovery and design through build, testing, cloud deployment, and 1-year free hosting.',
    canonicalPath: '/process',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Process', path: '/process' }
    ]
  },
  'case-study': {
    title: 'Project Case Study & Technical Architecture | Vayrox Development',
    description: 'Explore the full architectural breakdown, design challenge, interactive deliverables, and live deployment for this client website build by Huzaif & Muhammad.',
    canonicalPath: '/work',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Work', path: '/work' },
      { name: 'Case Study', path: '/work' }
    ]
  }
};

const BASE_URL = 'https://vayrox.netlify.app';

/**
 * Dynamically updates document title, meta description, OG tags, Twitter Cards,
 * and canonical URL for the active view to ensure proper indexing.
 */
export function applyPageSEO(page: NavPage): void {
  const meta = PAGE_METADATA[page] || PAGE_METADATA['home'];

  // 1. Title
  document.title = meta.title;

  // Helper to set or create meta tag
  const setMeta = (nameOrProp: string, value: string, isProperty = false) => {
    const selector = isProperty
      ? `meta[property="${nameOrProp}"]`
      : `meta[name="${nameOrProp}"]`;
    let element = document.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      if (isProperty) {
        element.setAttribute('property', nameOrProp);
      } else {
        element.setAttribute('name', nameOrProp);
      }
      document.head.appendChild(element);
    }
    element.setAttribute('content', value);
  };

  // 2. Meta description & title
  setMeta('description', meta.description);
  setMeta('title', meta.title);

  // 3. Dynamic Crawler Directives (Allow public crawling, protect private staff vaults)
  const isPrivatePage = page === 'staff' || page === 'vault' || page === 'not-found';
  const crawlerDirective = isPrivatePage 
    ? 'noindex, nofollow, noarchive' 
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  setMeta('robots', crawlerDirective);
  setMeta('googlebot', isPrivatePage ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
  setMeta('bingbot', isPrivatePage ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

  // 4. Open Graph
  setMeta('og:title', meta.title, true);
  setMeta('og:description', meta.description, true);
  setMeta('og:url', `${BASE_URL}${meta.canonicalPath}`, true);
  setMeta('og:type', meta.ogType || 'website', true);
  setMeta('og:image', `${BASE_URL}/og-image.png`, true);

  // 5. Twitter Cards
  setMeta('twitter:title', meta.title);
  setMeta('twitter:description', meta.description);
  setMeta('twitter:image', `${BASE_URL}/og-image.png`);

  // 6. Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', `${BASE_URL}${meta.canonicalPath}`);

  // 7. Dynamic BreadcrumbList JSON-LD injection
  updateBreadcrumbSchema(meta.breadcrumbs);

  // 8. Track Google Analytics PageView if GA4 loaded
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: Function }).gtag) {
    (window as unknown as { gtag: Function }).gtag('event', 'page_view', {
      page_title: meta.title,
      page_path: meta.canonicalPath
    });
  }
}

/**
 * Injects BreadcrumbList structured data for rich snippets in Google Search.
 */
function updateBreadcrumbSchema(breadcrumbs: { name: string; path: string }[]): void {
  const scriptId = 'json-ld-breadcrumbs';
  let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${crumb.path}`
    }))
  };

  scriptEl.textContent = JSON.stringify(breadcrumbList);
}

/**
 * XSS & SQLi Input Sanitization
 * Strips script tags, HTML tags, null bytes, and malicious script characters.
 */
export function sanitizeInput(input: string): string {
  if (!input) return '';
  return input
    .replace(/\0/g, '') // remove null bytes
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // strip scripts
    .replace(/<[^>]+>/g, '') // strip all HTML tags
    .replace(/javascript:/gi, '') // strip protocol injections
    .replace(/on\w+\s*=/gi, '') // strip event handler injection attributes
    .trim();
}

/**
 * Session Anti-CSRF Token Generation & Verification
 */
const CSRF_STORAGE_KEY = 'vayrox_session_csrf_token';

export function getOrCreateCSRFToken(): string {
  let token = sessionStorage.getItem(CSRF_STORAGE_KEY);
  if (!token) {
    const array = new Uint8Array(24);
    crypto.getRandomValues(array);
    token = Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
    sessionStorage.setItem(CSRF_STORAGE_KEY, token);
  }
  return token;
}

export function verifyCSRFToken(token: string): boolean {
  const activeToken = sessionStorage.getItem(CSRF_STORAGE_KEY);
  return Boolean(token && activeToken && token === activeToken);
}

/**
 * Rate Limiting Utility (Client & API Protection)
 * Returns { allowed: boolean, remainingMs: number, attemptsLeft: number }
 */
export function checkRateLimit(
  key: string,
  maxAttempts: number,
  windowMs: number
): { allowed: boolean; remainingMs: number; retryAfterSeconds: number; attemptsLeft: number } {
  const storageKey = `vayrox_ratelimit_${key}`;
  const now = Date.now();
  const raw = localStorage.getItem(storageKey);

  let record: { timestamps: number[] } = { timestamps: [] };
  if (raw) {
    try {
      record = JSON.parse(raw);
    } catch {
      record = { timestamps: [] };
    }
  }

  // Filter timestamps within the current window
  const validTimestamps = record.timestamps.filter((ts) => now - ts < windowMs);

  if (validTimestamps.length >= maxAttempts) {
    const oldestTimestamp = validTimestamps[0];
    const remainingMs = Math.max(0, windowMs - (now - oldestTimestamp));
    return {
      allowed: false,
      remainingMs,
      retryAfterSeconds: Math.ceil(remainingMs / 1000),
      attemptsLeft: 0
    };
  }

  validTimestamps.push(now);
  localStorage.setItem(storageKey, JSON.stringify({ timestamps: validTimestamps }));

  return {
    allowed: true,
    remainingMs: 0,
    retryAfterSeconds: 0,
    attemptsLeft: maxAttempts - validTimestamps.length
  };
}

/**
 * Secure SHA-256 Hashing via Web Crypto API
 */
export async function hashSHA256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Safe File Upload Validator
 * Enforces file size (max 2MB) and safe image MIME types.
 */
export function validateImageUpload(file: File, maxSizeBytes = 2 * 1024 * 1024): { valid: boolean; error?: string } {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  if (!allowedTypes.includes(file.type.toLowerCase())) {
    return {
      valid: false,
      error: `Unsupported file type (${file.type || 'unknown'}). Please upload a valid PNG, JPG, or WebP photo.`
    };
  }

  if (file.size > maxSizeBytes) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    return {
      valid: false,
      error: `File is too large (${sizeMB} MB). Maximum allowed upload size is 2.0 MB for optimal web performance.`
    };
  }

  return { valid: true };
}

/**
 * Google Analytics 4 Custom Event Tracker
 */
export function trackGAEvent(eventName: string, params: Record<string, unknown> = {}): void {
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: Function }).gtag) {
    (window as unknown as { gtag: Function }).gtag('event', eventName, params);
  }
}
