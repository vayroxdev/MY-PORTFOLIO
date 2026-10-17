import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { NavPage } from '../types';
import { PLAN_TIERS, SERVICE_ADDONS, MY_WEBSITES_AND_PROJECTS, STUDIO_FAQS } from '../data/studioData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
}

interface SearchResultItem {
  id: string;
  category: 'Page' | 'Package' | 'Add-on' | 'Project' | 'FAQ';
  title: string;
  description: string;
  targetPage: NavPage;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  isDark
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Build searchable index
  const index: SearchResultItem[] = [
    // Main Pages
    { id: 'page-home', category: 'Page', title: 'Studio Home', description: 'Editorial introduction, project showcases, and founder profiles.', targetPage: 'home' },
    { id: 'page-services', category: 'Page', title: 'Services & Pricing Plans', description: 'Modular tiers with 1-year free cloud hosting.', targetPage: 'services' },
    { id: 'page-work', category: 'Page', title: 'Selected Work & Projects', description: 'Production websites: Irfan Construction, Spicy Corner, and AM Wear.', targetPage: 'work' },
    { id: 'page-about', category: 'Page', title: 'About Founders (Huzaif & Muhammad)', description: 'Full-stack engineering focus, technical pillars, and studio ethos.', targetPage: 'about' },
    { id: 'page-contact', category: 'Page', title: 'Start a Project / Inquiry', description: 'Request a free scoping estimate with 4-hour response target.', targetPage: 'contact' },
    { id: 'page-portal', category: 'Page', title: 'Client Care & Order Ledger', description: 'Track build milestones and official quote tickets without login.', targetPage: 'portal' },

    // Plan Tiers
    ...PLAN_TIERS.map((tier) => ({
      id: `plan-${tier.id}`,
      category: 'Package' as const,
      title: `${tier.name} (${tier.pricePKR})`,
      description: `${tier.tagline} • ${tier.features.slice(0, 3).join(', ')}`,
      targetPage: 'services' as NavPage
    })),

    // Addons
    ...SERVICE_ADDONS.map((addon) => ({
      id: `addon-${addon.id}`,
      category: 'Add-on' as const,
      title: addon.title,
      description: addon.description,
      targetPage: 'services' as NavPage
    })),

    // Website Projects
    ...MY_WEBSITES_AND_PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      category: 'Project' as const,
      title: `${proj.name} (${proj.url})`,
      description: `${proj.category} • ${proj.description} • Stack: ${proj.techStack.join(', ')}`,
      targetPage: 'work' as NavPage
    })),

    // FAQs
    ...STUDIO_FAQS.map((faq, i) => ({
      id: `faq-${i}`,
      category: 'FAQ' as const,
      title: faq.q,
      description: faq.a,
      targetPage: 'services' as NavPage
    }))
  ];

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? index.filter((item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed)
      )
    : index.slice(0, 7);

  const handleSelect = (page: NavPage) => {
    onNavigate(page);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-2xl rounded-2xl border shadow-xl overflow-hidden flex flex-col max-h-[80vh] ${
          isDark
            ? 'bg-[#171615] border-[#2B2927] text-[#FAF9F6]'
            : 'bg-[#FFFFFF] border-[#E7E3DD] text-[#191919]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#E7E3DD] dark:border-[#2B2927] gap-3">
          <Search className="w-4 h-4 text-[#B96545] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search packages, work, FAQs, or studio pages..."
            className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm font-mono placeholder:text-[#827C74]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-[#827C74] hover:text-[#191919] dark:hover:text-[#FAF9F6]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-black/5 dark:bg-white/10 text-[#827C74]">
            ESC
          </kbd>
        </div>

        {/* Results list */}
        <div className="flex-1 overflow-y-auto p-2 divide-y divide-[#E7E3DD]/40 dark:divide-[#2B2927]/60">
          {results.length === 0 ? (
            <div className="p-8 text-center text-[#827C74] text-xs font-mono">
              No matching resources found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => handleSelect(item.targetPage)}
                className={`w-full text-left p-3 rounded-lg flex items-start justify-between gap-3 transition-colors cursor-pointer group ${
                  isDark ? 'hover:bg-[#1E1D1B]' : 'hover:bg-[#F8F6F1]'
                }`}
              >
                <div className="space-y-0.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#B96545]/15 text-[#B96545]">
                      {item.category}
                    </span>
                    <h5 className="font-semibold text-xs sm:text-sm truncate">
                      {item.title}
                    </h5>
                  </div>
                  <p className="text-[11px] text-[#827C74] line-clamp-1">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#827C74] group-hover:text-[#B96545] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
              </button>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-[#F4F1EA] dark:bg-[#1A1918] border-t border-[#E7E3DD] dark:border-[#2B2927] text-[10px] font-mono text-[#827C74] flex items-center justify-between">
          <span>Vayrox Studio Search</span>
          <span>Shortcuts: Ctrl+K or ⌘K</span>
        </div>
      </div>
    </div>
  );
};
