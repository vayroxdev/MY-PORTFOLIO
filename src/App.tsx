import React, { useState, useEffect, Suspense, lazy } from 'react';
import { NavPage, Inquiry, ClientOrder, ClientReview, PlanItem } from './types';
import { INITIAL_INQUIRIES, INITIAL_ORDERS, CLIENT_REVIEWS, ALL_UNIFIED_PLANS } from './data/studioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageCode } from './data/i18n';
import { applyPageSEO } from './utils/seoAndSecurity';
import { AIChatbotWidget } from './components/AIChatbotWidget';

// HomeView is kept static for immediate First Paint
import { HomeView } from './views/HomeView';

// Code-split secondary views for ultra-fast mobile loading
const ServicesView = lazy(() => import('./views/ServicesView').then(m => ({ default: m.ServicesView })));
const WorkView = lazy(() => import('./views/WorkView').then(m => ({ default: m.WorkView })));
const CaseStudyView = lazy(() => import('./views/CaseStudyView').then(m => ({ default: m.CaseStudyView })));
const AboutView = lazy(() => import('./views/AboutView').then(m => ({ default: m.AboutView })));
const FAQView = lazy(() => import('./views/FAQView').then(m => ({ default: m.FAQView })));
const ProcessView = lazy(() => import('./views/ProcessView').then(m => ({ default: m.ProcessView })));
const ContactView = lazy(() => import('./views/ContactView').then(m => ({ default: m.ContactView })));
const PrivacyView = lazy(() => import('./views/PrivacyView').then(m => ({ default: m.PrivacyView })));
const TermsView = lazy(() => import('./views/TermsView').then(m => ({ default: m.TermsView })));
const StaffVaultView = lazy(() => import('./views/StaffVaultView').then(m => ({ default: m.StaffVaultView })));
const ClientPortalView = lazy(() => import('./views/ClientPortalView').then(m => ({ default: m.ClientPortalView })));
const NotFoundView = lazy(() => import('./views/NotFoundView').then(m => ({ default: m.NotFoundView })));

// Code-split modals and non-critical components
const StaffWarningModal = lazy(() => import('./components/StaffWarningModal').then(m => ({ default: m.StaffWarningModal })));
const SearchModal = lazy(() => import('./components/SearchModal').then(m => ({ default: m.SearchModal })));
const AccessibilityModal = lazy(() => import('./components/AccessibilityModal').then(m => ({ default: m.AccessibilityModal })));
const CookieConsent = lazy(() => import('./components/CookieConsent').then(m => ({ default: m.CookieConsent })));

// URL path to NavPage mapper
const getPageFromPathname = (pathname: string): NavPage => {
  const clean = pathname.replace(/^\//, '').toLowerCase();
  if (!clean || clean === 'home') return 'home';
  if (clean.startsWith('work/') || clean.startsWith('case-study/')) return 'case-study';
  if (['services', 'pricing'].includes(clean)) return 'services';
  if (['work', 'portfolio', 'projects'].includes(clean)) return 'work';
  if (['about', 'founders', 'team'].includes(clean)) return 'about';
  if (['process', 'methodology', 'workflow'].includes(clean)) return 'process';
  if (['faq', 'faqs', 'questions'].includes(clean)) return 'faq';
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

  // Selected Project for Dedicated Case Studies
  const [selectedProjectId, setSelectedProjectId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const clean = window.location.pathname.replace(/^\//, '').toLowerCase();
      if (clean.startsWith('work/')) return clean.replace('work/', '');
      if (clean.startsWith('case-study/')) return clean.replace('case-study/', '');
    }
    return 'am-wear';
  });

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('case-study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Theme State (Dark by default, persisted in localStorage)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('vayrox_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  // Language: Focused, English-only user experience
  const currentLanguage: LanguageCode = 'en';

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

  // Unified Plans Catalog State (Web + n8n plans with updated Pakistani market pricing & discounts)
  const [plans, setPlans] = useState<PlanItem[]>(() => {
    const CURRENT_PLANS_VER = 'vayrox_plans_v3_20k_35k_45k_65k_80k';
    const storedVer = localStorage.getItem('vayrox_plans_version');
    const saved = localStorage.getItem('vayrox_plans');
    if (saved && storedVer === CURRENT_PLANS_VER) {
      try {
        return JSON.parse(saved);
      } catch {
        return ALL_UNIFIED_PLANS;
      }
    }
    // Update local storage to latest pricing
    localStorage.setItem('vayrox_plans_version', CURRENT_PLANS_VER);
    localStorage.setItem('vayrox_plans', JSON.stringify(ALL_UNIFIED_PLANS));
    return ALL_UNIFIED_PLANS;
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

  // Handle deep-linked section anchors (e.g., #services, #portfolio, #about) for Google sitelinks & bookmarks
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  }, []);

  // Sync Dynamic SEO (Title, Description, Canonical, Schema, OG, Twitter) on route change
  useEffect(() => {
    applyPageSEO(currentPage);

    // Sync clean pushState URL for multi-page routing
    const targetPath = currentPage === 'home' 
      ? '/' 
      : currentPage === 'case-study' 
      ? `/work/${selectedProjectId}` 
      : `/${currentPage}`;

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: currentPage }, '', targetPath);
    }
  }, [currentPage, selectedProjectId]);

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

  // Persist plans
  useEffect(() => {
    localStorage.setItem('vayrox_plans', JSON.stringify(plans));
  }, [plans]);

  // Language & Direction Sync (English-only)
  useEffect(() => {
    localStorage.setItem('vayrox_language', 'en');
    const root = document.documentElement;
    root.setAttribute('dir', 'ltr');
    root.setAttribute('lang', 'en');
  }, []);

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

  // Plan CRUD & Special Offer Handlers (Admin Panel Feature)
  const handleAddPlan = (newPlan: PlanItem) => {
    setPlans((prev) => [newPlan, ...prev]);
  };

  const handleUpdatePlan = (updatedPlan: PlanItem) => {
    setPlans((prev) =>
      prev.map((item) => (item.id === updatedPlan.id ? updatedPlan : item))
    );
  };

  const handleDeletePlan = (planId: string) => {
    setPlans((prev) => prev.filter((item) => item.id !== planId));
  };

  const handleResetPlans = () => {
    setPlans(ALL_UNIFIED_PLANS);
    localStorage.setItem('vayrox_plans', JSON.stringify(ALL_UNIFIED_PLANS));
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
        isDark ? 'bg-[#121211] text-[#F3F0EA]' : 'bg-[#FAF9F6] text-[#191919]'
      }`}>
        {/* Floating Navigation Bar */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          isStaffAuthenticated={isStaffAuthenticated}
          onOpenStaffGate={handleOpenStaffGate}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Modals wrapped in Suspense */}
        <Suspense fallback={null}>
          {isStaffModalOpen && (
            <StaffWarningModal
              isOpen={isStaffModalOpen}
              onClose={handleCloseStaffModal}
              onConfirmStaff={handleConfirmStaffContinue}
              isDark={isDark}
              currentLanguage={currentLanguage}
            />
          )}

          {isSearchOpen && (
            <SearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
              onNavigate={handleNavigate}
              isDark={isDark}
            />
          )}

          {isAccessibilityOpen && (
            <AccessibilityModal
              isOpen={isAccessibilityOpen}
              onClose={() => setIsAccessibilityOpen(false)}
              isDark={isDark}
            />
          )}
        </Suspense>

        {/* Main Content Landmark with Skip-link anchor */}
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {currentPage === 'home' ? (
            <HomeView 
              onNavigate={handleNavigate} 
              isDark={isDark} 
              currentLanguage={currentLanguage}
              reviews={reviews}
              onAddReview={handleCreateReview}
              onSelectProject={handleSelectProject}
            />
          ) : (
            <Suspense fallback={
              <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#B96545] flex items-center justify-center text-white font-serif text-xl shadow-xs">
                  V
                </div>
                <div className="h-2 w-24 bg-[#E7E3DD] dark:bg-[#2B2927] rounded-full animate-pulse" />
              </div>
            }>
              {currentPage === 'services' && (
                <ServicesView
                  onNavigate={handleNavigate}
                  isDark={isDark}
                  onSelectPlanAndNavigate={handleSelectPlanAndNavigate}
                  plans={plans}
                />
              )}

              {currentPage === 'work' && (
                <WorkView 
                  onNavigate={handleNavigate} 
                  onSelectProject={handleSelectProject}
                />
              )}

              {currentPage === 'case-study' && (
                <CaseStudyView
                  projectId={selectedProjectId}
                  onNavigate={handleNavigate}
                  onSelectProject={handleSelectProject}
                />
              )}

              {currentPage === 'about' && (
                <AboutView onNavigate={handleNavigate} />
              )}

              {currentPage === 'process' && (
                <ProcessView onNavigate={handleNavigate} />
              )}

              {currentPage === 'faq' && (
                <FAQView onNavigate={handleNavigate} />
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
                  isAuthenticated={isStaffAuthenticated}
                  onSetAuthenticated={setIsStaffAuthenticated}
                  inquiries={inquiries}
                  onUpdateInquiryStatus={handleUpdateInquiryStatus}
                  onDeleteInquiry={handleDeleteInquiry}
                  orders={orders}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onDeleteOrder={handleDeleteOrder}
                  reviews={reviews}
                  onUpdateReviewStatus={handleUpdateReviewStatus}
                  onDeleteReview={handleDeleteReview}
                  plans={plans}
                  onAddPlan={handleAddPlan}
                  onUpdatePlan={handleUpdatePlan}
                  onDeletePlan={handleDeletePlan}
                  onResetPlans={handleResetPlans}
                />
              )}

              {currentPage === 'portal' && (
                <ClientPortalView
                  onNavigate={handleNavigate}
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
            </Suspense>
          )}
        </main>

        {/* Footer */}
        <Footer
          onNavigate={handleNavigate}
          isDark={isDark}
          onOpenAccessibility={() => setIsAccessibilityOpen(true)}
        />

        {/* GDPR/CCPA Compliant Cookie Consent Banner (Item 53) */}
        <Suspense fallback={null}>
          <CookieConsent
            isDark={isDark}
            onOpenPrivacy={() => handleNavigate('privacy')}
          />
        </Suspense>

        {/* Floating AI Assistant Chatbot (Questions & Scopes ₨25k AI Voice Agent & Web Plans) */}
        <AIChatbotWidget
          isDark={isDark}
          onNavigate={handleNavigate}
          onSelectPlanAndNavigate={handleSelectPlanAndNavigate}
        />
      </div>
    </ErrorBoundary>
  );
}
