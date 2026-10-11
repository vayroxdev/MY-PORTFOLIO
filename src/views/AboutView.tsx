import React from 'react';
import { NavPage } from '../types';
import { FOUNDERS, STUDIO_INFO } from '../data/studioData';
import { FounderCard } from '../components/FounderCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  Users, 
  Globe, 
  Code2, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2,
  Cpu,
  Star,
  Zap,
  Sparkles,
  Smartphone,
  TrendingUp
} from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, isDark }) => {
  const [globalPhotoDisplay, setGlobalPhotoDisplay] = React.useState<'photo' | 'vector' | 'minimal'>('photo');

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'About Founders (Huzaif & Muhammad)', page: 'about' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-12 space-y-10 sm:space-y-14">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20">
          <Users className="w-3.5 h-3.5" />
          Modern Web-Development Agency
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}>
          Engineering Premium Digital Experiences for Growing Businesses
        </h1>
        <p className={`text-xs sm:text-sm leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}>
          At Vayrox Development, we combine modern visual design, interactive 3D elements, and clean responsive code to help companies build a strong online presence and convert visitors into long-term clients.
        </p>

        {/* Global Photo / Avatar Display Switcher for Customers */}
        <div className="pt-2 flex items-center justify-center gap-2">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Founder Avatar Mode:</span>
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-500/10 border border-slate-500/20">
            <button
              type="button"
              onClick={() => setGlobalPhotoDisplay('photo')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                globalPhotoDisplay === 'photo'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Real Photos
            </button>
            <button
              type="button"
              onClick={() => setGlobalPhotoDisplay('vector')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                globalPhotoDisplay === 'vector'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Vector Badges
            </button>
            <button
              type="button"
              onClick={() => setGlobalPhotoDisplay('minimal')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                globalPhotoDisplay === 'minimal'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Hide Images
            </button>
          </div>
        </div>
      </div>

      {/* 3D Equal Founders Grid */}
      <div className="space-y-4 sm:space-y-6">
        <div className="text-center max-w-lg mx-auto">
          <h2 className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Equal Founders • Equal Dedication
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Every build is a joint effort between Huzaif and Muhammad, pairing rock-solid backend logic with responsive UI and custom web architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {FOUNDERS.map((founder, idx) => (
            <FounderCard 
              key={idx} 
              founder={founder} 
              isDark={isDark} 
              displayMode={globalPhotoDisplay}
              onToggleDisplayMode={setGlobalPhotoDisplay}
            />
          ))}
        </div>
      </div>

      {/* Social Proof & Happy Customers Callout */}
      <div className={`rounded-2xl p-5 sm:p-7 border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Star className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <div className={`font-display font-bold text-base sm:text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
              40+ Satisfied Clients Worldwide
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rated 4.9/5 across modern startups, B2B platforms, and commercial businesses.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-5 py-2.5 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <span>Work with Us</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* International Communication Notice */}
      <div
        className={`rounded-2xl p-6 sm:p-7 border ${
          isDark
            ? 'bg-gradient-to-r from-blue-950/25 to-[#090F1F] border-cyan-500/20'
            : 'bg-gradient-to-r from-blue-50 to-slate-50 border-blue-200 shadow-sm'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/30">
            <Globe className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <h2 className={`font-display text-lg sm:text-xl font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Global Multilingual Communication
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              We support international clients across timezones. For consultations, scope discussions, and progress updates, we communicate fluently in <strong className="text-cyan-500 font-bold">{STUDIO_INFO.clientLanguages}</strong>, plus translated platform interfaces in German, French, and Spanish.
            </p>
          </div>
        </div>
      </div>

      {/* Studio Philosophy & Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className={`p-5 sm:p-6 rounded-2xl border ${
          isDark ? 'bg-[#0A1022]/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <Sparkles className="w-6 h-6 text-cyan-400 mb-3" />
          <h3 className={`font-display text-base font-bold mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Modern Design &amp; 3D Effects
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Contemporary aesthetics, interactive 3D WebGL scenes, and fluid micro-animations that give your business a forward-thinking, memorable presence.
          </p>
        </div>

        <div className={`p-5 sm:p-6 rounded-2xl border ${
          isDark ? 'bg-[#0A1022]/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <Smartphone className="w-6 h-6 text-cyan-400 mb-3" />
          <h3 className={`font-display text-base font-bold mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Multi-Device Responsiveness
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Engineered to feel native and responsive on mobile phones, tablets, and desktop displays with zero layout shift and touch-friendly controls.
          </p>
        </div>

        <div className={`p-5 sm:p-6 rounded-2xl border ${
          isDark ? 'bg-[#0A1022]/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <TrendingUp className="w-6 h-6 text-cyan-400 mb-3" />
          <h3 className={`font-display text-base font-bold mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Conversion &amp; Fast Speed
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Sub-second loading times, structured Google SEO schema, and intuitive customer inquiry pathways that turn site visitors into paying clients.
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center pt-2">
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-6 py-3.5 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-blue-600/30 inline-flex items-center gap-2 cursor-pointer"
        >
          Talk Directly to Huzaif & Muhammad
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
  );
};
