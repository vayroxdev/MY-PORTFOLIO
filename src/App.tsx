import React, { useState, useEffect } from 'react';
import { NavPage, Inquiry, ClientOrder, ClientReview } from './types';
import { INITIAL_INQUIRIES, INITIAL_ORDERS, CLIENT_REVIEWS } from './data/studioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StaffWarningModal } from './components/StaffWarningModal';
import { SearchModal } from './components/SearchModal';
import { CookieConsent } from './components/CookieConsent';
import { AccessibilityModal } from './components/AccessibilityModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageCode } from './data/i18n';
import { applyPageSEO } from './utils/seoAndSecurity';

// Views
import { HomeView } from './views/HomeView';
import { ServicesView } from './views/ServicesView';
import { WorkView } from './views/WorkView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { PrivacyView } from './views/PrivacyView';
import { TermsView } from './views/TermsView';
import { StaffVaultView } from './views/StaffVaultView';
import { ClientPortalView } from './views/ClientPortalView';
import { NotFoundView } from './views/NotFoundView';

// URL path to NavPage mapper
const getPageFromPathname = (pathname: string): NavPage => {
  const clean = pathname.replace(/^\//, '').toLowerCase();
  if (!clean || clean === 'home') return 'home';
  if (['services', 'pricing'].includes(clean)) return 'services';
  if (['work', 'portfolio', 'projects'].includes(clean)) return 'work';
  if (['about', 'founders', 'team'].includes(clean)) return 'about';
  if (['contact', 'quote', 'hire'].includes(clean)) return 'contact';
  if (['privacy', 'privacy-policy'].includes(clean)) return 'privacy';
  if (['terms', 'terms-of-service', 'legal'].includes(clean)) return 'terms';
  if (['staff', 'admin', 'vault'].includes(clean)) return 'staff';
  if (['portal', 'orders', 'tracking', 'care'].includes(clean)) return 'portal';
  return 'not-found';
};

export default function App() {
  // Navigation State initialized from URL path for deep linking & SEO
  const [currentPage, setCurrentPage] = useState<NavPage>(() => {
    if (typeof window !== 'undefined') {
      return getPageFromPathname(window.location.pathname);
    }
    return 'home';
  });

  // Theme State (Dark by default, persisted in localStorage)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('vayrox_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  // Language State (en, ur, ar, es, fr, de)
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('vayrox_language');
    if (saved && ['en', 'ur', 'ar', 'es', 'fr', 'de'].includes(saved)) {
      return saved as LanguageCode;
    }
    return 'en';
  });

  // Modal States
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);

  // Staff Authentication State
  const [isStaffAuthenticated, setIsStaffAuthenticated] = useState<boolean>(false);

  // Inquiries State (pre-populated with realistic initial inquiries + client submissions)
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('vayrox_inquiries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_INQUIRIES;
      }
    }
    return INITIAL_INQUIRIES;
  });

  // Client Orders & Quotes Ledger State (No Google account required for customer tracking)
  const [orders, setOrders] = useState<ClientOrder[]>(() => {
    const saved = localStorage.getItem('vayrox_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_ORDERS;
      }
    }
    return INITIAL_ORDERS;
  });

  // Client Reviews & Ratings Engine (Rating writing code in Staff Vault)
  const [reviews, setReviews] = useState<ClientReview[]>(() => {
    const saved = localStorage.getItem('vayrox_reviews');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return CLIENT_REVIEWS;
      }
    }
    return CLIENT_REVIEWS;
  });

  // Prefilled contact form values when requested from Services
  const [prefilledPlan, setPrefilledPlan] = useState<string>('Plus');
  const [prefilledAddons, setPrefilledAddons] = useState<string[]>([
    'Search Engine Optimization (SEO)',
    'Managed Cloud Hosting & SSL'
  ]);

  // Handle browser popstate (back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      const page = getPageFromPathname(window.location.pathname);
      setCurrentPage(page);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync Dynamic SEO (Title, Description, Canonical, Schema, OG, Twitter) on route change
  useEffect(() => {
    applyPageSEO(currentPage);

    // Sync clean pushState URL if path changed
    const targetPath = currentPage === 'home' ? '/' : `/${currentPage}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: currentPage }, '', targetPath);
    }
  }, [currentPage]);

  // Global Ctrl + K Keyboard Shortcut for Search Modal (Item 47)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Persist inquiries
  useEffect(() => {
    localStorage.setItem('vayrox_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  // Persist orders
  useEffect(() => {
    localStorage.setItem('vayrox_orders', JSON.stringify(orders));
  }, [orders]);

  // Persist reviews
  useEffect(() => {
    localStorage.setItem('vayrox_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Language & Direction Sync
  useEffect(() => {
    localStorage.setItem('vayrox_language', currentLanguage);
    const root = document.documentElement;
    if (currentLanguage === 'ar' || currentLanguage === 'ur') {
      root.setAttribute('dir', 'rtl');
    } else {
      root.setAttribute('dir', 'ltr');
    }
    root.setAttribute('lang', currentLanguage);
  }, [currentLanguage]);

  // Sync theme with HTML class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    localStorage.setItem('vayrox_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = (page: NavPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPlanAndNavigate = (plan: string, addons: string[]) => {
    setPrefilledPlan(plan);
    setPrefilledAddons(addons);
    handleNavigate('contact');
  };

  const handleAddInquiry = (newInquiry: Inquiry) => {
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const handleUpdateInquiryStatus = (id: string, status: Inquiry['status']) => {
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleDeleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((item) => item.id !== id));
  };

  // Orders Ledger Handlers
  const handleAddOrder = (newOrder: ClientOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleUpdateOrderStatus = (id: string, status: ClientOrder['status']) => {
    setOrders((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleDeleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((item) => item.id !== id));
  };

  // Reviews Engine Handlers
  const handleCreateReview = (newReview: ClientReview) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleUpdateReviewStatus = (id: string, status: 'approved' | 'pending' | 'hidden') => {
    setReviews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((item) => item.id !== id));
  };

  // Staff gatekeeper popup trigger
  const handleOpenStaffGate = () => {
    if (isStaffAuthenticated) {
      handleNavigate('staff');
    } else {
      setIsStaffModalOpen(true);
    }
  };

  const handleConfirmStaffContinue = () => {
    setIsStaffModalOpen(false);
    handleNavigate('staff');
  };

  const handleCloseStaffModal = () => {
    setIsStaffModalOpen(false);
  };

  const isDark = theme === 'dark';

  return (
    <ErrorBoundary>
      <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
        isDark ? 'bg-[#070C18] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}>
        {/* Floating Navigation Bar */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          isStaffAuthenticated={isStaffAuthenticated}
          currentLanguage={currentLanguage}
          onSelectLanguage={setCurrentLanguage}
          onOpenStaffGate={handleOpenStaffGate}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Staff Only Restrictive Warning Pop-up Modal */}
        <StaffWarningModal
          isOpen={isStaffModalOpen}
          onClose={handleCloseStaffModal}
          onConfirmStaff={handleConfirmStaffContinue}
          isDark={isDark}
          currentLanguage={currentLanguage}
        />

        {/* Global Site Search Modal (Item 47) */}
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onNavigate={handleNavigate}
          isDark={isDark}
        />

        {/* Accessibility Statement Modal (Item 55) */}
        <AccessibilityModal
          isOpen={isAccessibilityOpen}
          onClose={() => setIsAccessibilityOpen(false)}
          isDark={isDark}
        />

        {/* Main Content Landmark with Skip-link anchor */}
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {currentPage === 'home' && (
            <HomeView 
              onNavigate={handleNavigate} 
              isDark={isDark} 
              currentLanguage={currentLanguage}
              reviews={reviews}
              onAddReview={handleCreateReview}
            />
          )}

          {currentPage === 'services' && (
            <ServicesView
              onNavigate={handleNavigate}
              isDark={isDark}
              onSelectPlanAndNavigate={handleSelectPlanAndNavigate}
            />
          )}

          {currentPage === 'work' && (
            <WorkView onNavigate={handleNavigate} isDark={isDark} />
          )}

          {currentPage === 'about' && (
            <AboutView onNavigate={handleNavigate} isDark={isDark} />
          )}

          {currentPage === 'contact' && (
            <ContactView
              onNavigate={handleNavigate}
              isDark={isDark}
              prefilledPlan={prefilledPlan}
              prefilledAddons={prefilledAddons}
              onAddInquiry={handleAddInquiry}
              onAddOrder={handleAddOrder}
            />
          )}

          {currentPage === 'privacy' && (
            <PrivacyView onNavigate={handleNavigate} isDark={isDark} />
          )}

          {currentPage === 'terms' && (
            <TermsView onNavigate={handleNavigate} isDark={isDark} />
          )}

          {(currentPage === 'staff' || currentPage === 'vault') && (
            <StaffVaultView
              onNavigate={handleNavigate}
              isDark={isDark}
              isAuthenticated={isStaffAuthenticated}
              onSetAuthenticated={setIsStaffAuthenticated}
              inquiries={inquiries}
              onUpdateInquiryStatus={handleUpdateInquiryStatus}
              onDeleteInquiry={handleDeleteInquiry}
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
              reviews={reviews}
              onAddReview={handleCreateReview}
              onUpdateReviewStatus={handleUpdateReviewStatus}
              onDeleteReview={handleDeleteReview}
            />
          )}

          {currentPage === 'portal' && (
            <ClientPortalView
              onNavigate={handleNavigate}
              isDark={isDark}
              orders={orders}
              onAddReview={handleCreateReview}
            />
          )}

          {currentPage === 'not-found' && (
            <NotFoundView
              onNavigate={handleNavigate}
              isDark={isDark}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          )}
        </main>

        {/* Footer */}
        <Footer
          onNavigate={handleNavigate}
          isDark={isDark}
          onOpenAccessibility={() => setIsAccessibilityOpen(true)}
        />

        {/* GDPR/CCPA Compliant Cookie Consent Banner (Item 53) */}
        <CookieConsent
          isDark={isDark}
          onOpenPrivacy={() => handleNavigate('privacy')}
        />
      </div>
    </ErrorBoundary>
  );
}
