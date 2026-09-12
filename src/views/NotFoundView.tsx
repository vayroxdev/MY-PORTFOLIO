import React, { useState } from 'react';
import { NavPage } from '../types';
import { Home, Search, Layers, Briefcase, Mail, ArrowRight, Compass } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface NotFoundViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  onOpenSearch?: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate, isDark, onOpenSearch }) => {
  const [quickQuery, setQuickQuery] = useState('');

  const quickLinks: { title: string; desc: string; page: NavPage; icon: React.ComponentType<{ className?: string }> }[] = [
    { title: 'Web Development Services', desc: 'Pricing packages starting from ₨20,000', page: 'services', icon: Layers },
    { title: 'Client Portfolio', desc: 'Case studies of live e-commerce & portals', page: 'work', icon: Briefcase },
    { title: 'About Huzaif & Muhammad', desc: 'Studio credentials & technical background', page: 'about', icon: Compass },
    { title: 'Start a Project', desc: 'Get a tailored scoping estimate in 24 hours', page: 'contact', icon: Mail },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: '404 Page Not Found', page: 'not-found' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center space-y-8">
        {/* Visual Badge */}
        <div className="inline-flex flex-col items-center">
          <div className="w-24 h-24 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shadow-xl shadow-cyan-500/10">
            <span className="font-display font-black text-4xl tracking-tighter">404</span>
          </div>
          <span className="mt-3 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
            HTTP Status: 404 Route Not Found
          </span>
        </div>

        {/* Heading & Text */}
        <div className="space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Lost in the Codebase?
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            The destination URL does not exist or has been relocated to a cleaner directory path. Use the fast links below to find what you need.
          </p>
        </div>

        {/* Quick Search Trigger */}
        {onOpenSearch && (
          <div className="max-w-md mx-auto">
            <button
              type="button"
              onClick={onOpenSearch}
              className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between text-xs transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-cyan-500/50 hover:text-slate-200'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-blue-400'
              }`}
            >
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-cyan-400" />
                Search packages, services, portfolio, or FAQs...
              </span>
              <kbd className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-400 border border-slate-700">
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
                className={`p-4 rounded-xl border flex items-start gap-3 transition-all cursor-pointer group ${
                  isDark
                    ? 'bg-slate-900/50 border-slate-800 hover:border-cyan-500/40 hover:bg-slate-850'
                    : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-sm'
                }`}
              >
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors flex items-center justify-between">
                    {link.title}
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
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
            className="px-6 py-3 rounded-xl font-display font-bold text-xs bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            Return to Home Overview
          </button>
        </div>
      </div>
    </div>
  );
};
