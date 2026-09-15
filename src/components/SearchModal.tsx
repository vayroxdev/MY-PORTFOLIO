import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, FileText, Layers, Sparkles, FolderKanban, HelpCircle } from 'lucide-react';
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
  category: 'Page' | 'Service Package' | 'Add-on' | 'Website Project' | 'FAQ';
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
    { id: 'page-home', category: 'Page', title: 'Home Overview', description: 'Studio introduction, 3D hero canvas, quick pricing banner, and client reviews.', targetPage: 'home' },
    { id: 'page-services', category: 'Page', title: 'Services & Pricing Plans', description: 'Modular tiers starting at ₨20,000 with 1-year free domain & hosting.', targetPage: 'services' },
    { id: 'page-work', category: 'Page', title: 'My Projects & Real Websites', description: 'Live production websites: Irfan Construction, Spicy Corner, and AM Wear.', targetPage: 'work' },
    { id: 'page-about', category: 'Page', title: 'About Founders (Huzaif & Muhammad)', description: 'Full-stack engineering focus, technical pillars, and founder bios.', targetPage: 'about' },
    { id: 'page-contact', category: 'Page', title: 'Start a Project / Contact Form', description: 'Request a free scoping estimate or custom quote with 24-hour turnaround.', targetPage: 'contact' },
    { id: 'page-privacy', category: 'Page', title: 'Privacy & Data Governance Policy', description: 'Client code ownership, confidentiality agreements, and zero-leakage guarantee.', targetPage: 'privacy' },
    { id: 'page-terms', category: 'Page', title: 'Terms of Service & Deliverables', description: 'Client agreement, 1-year free domain and cloud hosting terms, and warranties.', targetPage: 'terms' },

    // Plan Tiers
    ...PLAN_TIERS.map((tier) => ({
      id: `plan-${tier.id}`,
      category: 'Service Package' as const,
      title: `${tier.name} Package (${tier.pricePKR})`,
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
      category: 'Website Project' as const,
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
    : index.slice(0, 8); // top suggestions when query is empty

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
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[80vh] ${
          isDark
            ? 'bg-[#090F1F] border-slate-700/80 text-white'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plans, services, portfolio, FAQs, or pages..."
            className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-slate-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-slate-800 border border-slate-700 text-slate-400">
            ESC
          </kbd>
        </div>

        {/* Results list */}
        <div className="flex-1 overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-slate-800/60">
          {results.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              No matching resources found for &ldquo;{query}&rdquo;. Try searching for &ldquo;hosting&rdquo;, &ldquo;starter&rdquo;, &ldquo;admin&rdquo;, or &ldquo;SEO&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.targetPage)}
                className={`w-full text-left p-3 rounded-xl flex items-start justify-between gap-3 transition-colors cursor-pointer group ${
                  isDark ? 'hover:bg-slate-800/60' : 'hover:bg-slate-100'
                }`}
              >
                <div className="space-y-0.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {item.category}
                    </span>
                    <h5 className="font-semibold text-xs sm:text-sm truncate">
                      {item.title}
                    </h5>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
              </button>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-slate-100 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <span>Search Vayrox Development directory</span>
          <span className="font-mono text-[10px]">Shortcuts: Ctrl+K or ⌘K</span>
        </div>
      </div>
    </div>
  );
};
