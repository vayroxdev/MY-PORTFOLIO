import React from 'react';
import { NavPage } from '../types';
import { Home, Search, Layers, Briefcase, Mail, ArrowRight, Compass } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface NotFoundViewProps {
  onNavigate: (page: NavPage) => void;
  isDark?: boolean;
  onOpenSearch?: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate, onOpenSearch }) => {
  const quickLinks: { title: string; desc: string; page: NavPage; icon: React.ComponentType<{ className?: string }> }[] = [
    { title: 'Web Development Services', desc: 'Pricing packages starting from ₨20,000 / $75', page: 'services', icon: Layers },
    { title: 'Selected Work Portfolio', desc: 'Case studies of live e-commerce, dining & construction', page: 'work', icon: Briefcase },
    { title: 'About Huzaif & Muhammad', desc: 'Studio credentials & technical background', page: 'about', icon: Compass },
    { title: 'Start a Project', desc: 'Get a tailored scoping estimate in 24 hours', page: 'contact', icon: Mail },
  ];

  return (
    <div className="w-full pb-24 bg-[#10100F] text-[#EAE4DA] min-h-screen">
      <Breadcrumbs
        items={[{ name: '404 Page Not Found', page: 'not-found' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center space-y-8">
        {/* Visual Badge */}
        <div className="inline-flex flex-col items-center">
          <div className="w-24 h-24 rounded-3xl bg-[#C66A3B]/10 border border-[#C66A3B]/30 text-[#C66A3B] flex items-center justify-center shadow-xl">
            <span className="font-serif font-bold text-4xl tracking-tighter">404</span>
          </div>
          <span className="mt-3 px-3 py-1 rounded-full text-[11px] font-mono font-medium uppercase tracking-wider bg-[#1C1A17] text-[#A59C90] border border-[rgba(234,228,218,0.1)]">
            Route Not Located
          </span>
        </div>

        {/* Heading & Text */}
        <div className="space-y-3">
          <h1 className="font-serif text-3xl sm:text-5xl text-[#EAE4DA] tracking-tight">
            Lost in the directory?
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#A59C90] max-w-md mx-auto leading-relaxed">
            The destination URL does not exist or has been relocated to a cleaner directory path. Explore the key studio sections below.
          </p>
        </div>

        {/* Quick Search Trigger */}
        {onOpenSearch && (
          <div className="max-w-md mx-auto">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full p-3 rounded-2xl border border-[rgba(234,228,218,0.12)] bg-[#151412] text-left flex items-center justify-between text-xs text-[#A59C90] hover:border-[#C66A3B]/50 hover:text-[#EAE4DA] transition-all cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#C66A3B]" />
                Search packages, services, portfolio, or FAQs...
              </span>
              <kbd className="px-2 py-0.5 rounded bg-[#1C1A17] text-[10px] font-mono text-[#A59C90] border border-[rgba(234,228,218,0.1)]">
                Ctrl + K
              </kbd>
            </button>
          </div>
        )}

        {/* Directory Quick Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => onNavigate(link.page)}
                className="p-4 rounded-xl border border-[rgba(234,228,218,0.1)] bg-[#151412] hover:border-[#C66A3B]/40 hover:bg-[#1C1A17] transition-all cursor-pointer group flex items-start gap-3"
              >
                <div className="p-2 rounded-lg bg-[#C66A3B]/10 text-[#C66A3B] shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-bold text-sm text-[#EAE4DA] group-hover:text-[#C66A3B] transition-colors flex items-center justify-between">
                    {link.title}
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#C66A3B]" />
                  </h4>
                  <p className="text-[11px] text-[#A59C90] mt-0.5 line-clamp-1 font-sans">
                    {link.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Back Home Button */}
        <div className="pt-4 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="px-6 py-3 rounded-xl font-sans font-semibold text-xs bg-[#C66A3B] hover:bg-[#A94E26] text-white transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Studio Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};
