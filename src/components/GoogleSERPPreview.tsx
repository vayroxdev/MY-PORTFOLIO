import React, { useState } from 'react';
import { STUDIO_INFO } from '../data/studioData';
import { Search, Globe, Star, CheckCircle2, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

interface GoogleSERPPreviewProps {
  isDark: boolean;
  onNavigate?: (page: any) => void;
}

export const GoogleSERPPreview: React.FC<GoogleSERPPreviewProps> = ({ isDark, onNavigate }) => {
  const [activeQuery, setActiveQuery] = useState('Vayrox Development');

  const sampleQueries = [
    'Vayrox Development',
    'Huzaif and Muhammad web development',
    'Custom websites with free domain hosting Pakistan',
    'Web developer with custom admin panel'
  ];

  return (
    <div
      className={`rounded-3xl border overflow-hidden transition-all ${
        isDark ? 'bg-[#090F1F] border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-lg text-slate-900'
      }`}
    >
      {/* Search Bar Header */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800/80 bg-slate-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
            <Search className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-sm sm:text-base">
                Google Search Engine Indexing Preview
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                #1 Organic Rank
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Live Schema.org JSON-LD, Meta Tags & Sitelinks Verification
            </p>
          </div>
        </div>

        {/* Query selection pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {sampleQueries.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setActiveQuery(q)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                activeQuery === q
                  ? 'bg-blue-600 text-white shadow-sm'
                  : isDark
                  ? 'bg-slate-800/70 text-slate-400 hover:text-slate-200'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Google Result Card Simulation */}
      <div className="p-5 sm:p-7 space-y-5">
        {/* Mock Google Search URL & Breadcrumb */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-[9px] font-bold text-white">
              V
            </div>
            <span className="font-medium text-slate-700 dark:text-slate-300">Vayrox Development</span>
            <span>›</span>
            <span className="text-slate-400">https://vayroxdevelopment.com</span>
          </div>

          {/* Title */}
          <h4 className="text-lg sm:text-xl font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
            Vayrox Development — Expert Custom Websites by Huzaif & Muhammad
          </h4>

          {/* Star Rating Snippet */}
          <div className="flex items-center gap-2 text-xs">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-amber-400">4.9</span>
            <span className="text-slate-500 dark:text-slate-400">
              Rating: 4.9 · ‎40+ reviews · ‎Price range: $70 - $280 · Free 1-Yr Domain & Hosting Included
            </span>
          </div>

          {/* Description snippet */}
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Custom high-performance web development with built-in custom Admin Panels, 3D WebGL experiences, and n8n lead automations. Handcrafted by equal founders Huzaif & Muhammad. Free 1-year domain, high-speed hosting, and SSL included on all plans.
          </p>
        </div>

        {/* Sitelinks Grid (Google Search Sitelinks) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div
            onClick={() => onNavigate && onNavigate('services')}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              isDark ? 'bg-slate-800/40 border-slate-700/60 hover:border-blue-500/40' : 'bg-slate-50 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-semibold text-xs text-blue-600 dark:text-blue-400 hover:underline">
              Plans & Pricing ($70 - $280)
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Starter, Standard, Plus & Pro packages with free 1-yr domain, hosting & admin portal.
            </p>
          </div>

          <div
            onClick={() => onNavigate && onNavigate('about')}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              isDark ? 'bg-slate-800/40 border-slate-700/60 hover:border-blue-500/40' : 'bg-slate-50 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-semibold text-xs text-blue-600 dark:text-blue-400 hover:underline">
              Founders: Huzaif & Muhammad
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Direct engineering by two equal developers. Zero junior layers, direct WhatsApp chat.
            </p>
          </div>

          <div
            onClick={() => onNavigate && onNavigate('work')}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              isDark ? 'bg-slate-800/40 border-slate-700/60 hover:border-blue-500/40' : 'bg-slate-50 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-semibold text-xs text-blue-600 dark:text-blue-400 hover:underline">
              Verified Client Portfolio
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Explore live builds for local businesses, logistics platforms, and 3D WebGL sites.
            </p>
          </div>

          <div
            onClick={() => onNavigate && onNavigate('contact')}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              isDark ? 'bg-slate-800/40 border-slate-700/60 hover:border-blue-500/40' : 'bg-slate-50 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-semibold text-xs text-blue-600 dark:text-blue-400 hover:underline">
              Instant Quote & Project Scoping
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Generate an official quote, review ticket and dispatch brief directly to founders.
            </p>
          </div>
        </div>

        {/* Indexing Checklist Badges */}
        <div className="flex items-center gap-4 flex-wrap pt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1 text-emerald-500">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Schema.org JSON-LD Validated
          </span>
          <span className="flex items-center gap-1 text-emerald-500">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Sitemap.xml & Robots.txt Configured
          </span>
          <span className="flex items-center gap-1 text-emerald-500">
            <CheckCircle2 className="w-3.5 h-3.5" />
            95+ Core Web Vitals Optimization
          </span>
          <span className="flex items-center gap-1 text-emerald-500">
            <CheckCircle2 className="w-3.5 h-3.5" />
            OpenGraph & Twitter Card Active
          </span>
        </div>
      </div>
    </div>
  );
};
