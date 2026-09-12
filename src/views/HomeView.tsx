import React, { useState } from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO, CORE_PILLARS, FOUNDERS, PLAN_TIERS, CLIENT_REVIEWS } from '../data/studioData';
import { ThreeHeroCanvas } from '../components/ThreeHeroCanvas';
import { FounderCard } from '../components/FounderCard';
import { CustomerFeedbackModal } from '../components/CustomerFeedbackModal';
import { LanguageCode, TRANSLATIONS } from '../data/i18n';
import { ClientReview } from '../types';
import { 
  ArrowRight, 
  Code, 
  Target, 
  Zap, 
  CheckCircle2, 
  Sparkles, 
  Star, 
  Users, 
  ShieldCheck, 
  Clock, 
  ArrowUpRight, 
  Quote,
  MessageSquarePlus,
  Send
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  currentLanguage: LanguageCode;
  reviews?: ClientReview[];
  onAddReview?: (review: ClientReview) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ 
  onNavigate, 
  isDark, 
  currentLanguage, 
  reviews = CLIENT_REVIEWS,
  onAddReview
}) => {
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const t = TRANSLATIONS[currentLanguage];

  const displayReviews = (reviews && reviews.length > 0)
    ? reviews.filter(r => r.status !== 'hidden')
    : CLIENT_REVIEWS;

  const pillarIcons: Record<string, React.ReactNode> = {
    code: <Code className="w-5 h-5 text-cyan-400" />,
    target: <Target className="w-5 h-5 text-cyan-400" />,
    zap: <Zap className="w-5 h-5 text-cyan-400" />
  };

  const handleReviewAdded = (newReview: ClientReview) => {
    if (onAddReview) {
      onAddReview(newReview);
    }
  };

  return (
    <div className="w-full space-y-12 sm:space-y-20 pb-12">
      {/* Hero Section (Compact & Responsive) */}
      <section className="relative pt-4 sm:pt-10 pb-4 overflow-hidden">
        {/* Ambient neon backdrop glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-3 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-500 dark:text-cyan-400 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className={`font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              {t.hero.headlinePart1}{' '}
              <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                {t.hero.headlineHighlight}
              </span>
            </h1>

            <p className={`text-sm sm:text-base leading-relaxed max-w-xl ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {t.hero.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer group"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={`px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl font-display font-semibold text-xs sm:text-sm transition-all border cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200'
                    : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800 shadow-sm'
                }`}
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            {/* Quick Micro Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{t.hero.proofCustomCode}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Hosting & SSL Included</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Direct Founder Line</span>
              </div>
            </div>
          </div>

          {/* Right 3D Interactive WebGL Canvas (Scaled responsibly for mobile/tablet) */}
          <div className="lg:col-span-5 w-full flex items-center justify-center relative">
            <div className="w-full max-w-[340px] sm:max-w-none">
              <ThreeHeroCanvas theme={isDark ? 'dark' : 'light'} />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Metrics Strip (40+ Happy Clients, 4.9/5 Rating) */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className={`rounded-2xl p-4 sm:p-6 border grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-center ${
          isDark 
            ? 'bg-[#090F1F]/90 border-slate-800/90 shadow-xl' 
            : 'bg-white border-slate-200 shadow-md text-slate-900'
        }`}>
          {/* Stat 1 */}
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-cyan-400 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className={`font-display font-black text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.happyClientsCount}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Happy Clients
              </div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className={`font-display font-black text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {STUDIO_INFO.rating}
                </span>
                <span className="flex text-amber-400 text-xs">★★★★★</span>
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Client Rating
              </div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className={`font-display font-black text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.uptimeRate}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Zero-Downtime Launch
              </div>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className={`font-display font-black text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.completedBuilds}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Completed Deliveries
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews & Testimonials */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="text-left max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Client Testimonials & Trust
            </span>
            <h2 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              {t.reviews.sectionTitle}
            </h2>
            <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400">
              {t.reviews.sectionSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsFeedbackModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all shadow-sm cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Share Your Real Feedback</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">
          {displayReviews.map((rev) => (
            <div
              key={rev.id}
              className={`rounded-2xl p-4 sm:p-5 border flex flex-col justify-between transition-all ${
                isDark 
                  ? 'bg-[#0A1022]/80 border-slate-800 hover:border-cyan-500/30' 
                  : 'bg-white border-slate-200 shadow-sm hover:border-blue-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex text-amber-400 text-xs">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    {t.reviews.verifiedClient}
                  </span>
                </div>
                
                <p className={`text-xs leading-relaxed italic mb-3 ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  "{rev.content}"
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80">
                <div className={`font-display font-bold text-xs ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {rev.author}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {rev.role} • {rev.company}
                </div>
                {rev.projectType && (
                  <div className="text-[9px] font-mono text-cyan-500/80 dark:text-cyan-400/80 mt-0.5 truncate">
                    {rev.projectType}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Client Feedback Input Callout Strip */}
        <div className={`rounded-2xl p-4 sm:p-5 border flex flex-col sm:flex-row items-center justify-between gap-3 ${
          isDark 
            ? 'bg-gradient-to-r from-cyan-950/20 via-slate-900/60 to-blue-950/20 border-cyan-500/20' 
            : 'bg-gradient-to-r from-cyan-50 via-slate-50 to-blue-50 border-cyan-200 shadow-xs'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
              <MessageSquarePlus className="w-5 h-5" />
            </div>
            <div>
              <div className={`font-display font-bold text-xs sm:text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Have you completed a website or custom software build with us?
              </div>
              <p className="text-[11px] text-slate-400">
                We value authentic experiences. Submit your review and star rating directly to our public ledger.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsFeedbackModalOpen(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md shadow-blue-600/20 flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>Write a Review</span>
            <Send className="w-3 h-3" />
          </button>
        </div>
      </section>

      {/* Customer Feedback Modal */}
      <CustomerFeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        isDark={isDark}
        onAddReview={handleReviewAdded}
      />

      {/* Engineering Pillars (Compact Grid) */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
            Engineering Standards
          </span>
          <h2 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            {t.pillars.title}
          </h2>
          <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400">
            {t.pillars.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
          {CORE_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-5 sm:p-6 border transition-all ${
                isDark
                  ? 'bg-[#0A1022]/90 border-slate-800 hover:border-cyan-500/40'
                  : 'bg-white border-slate-200 shadow-md hover:border-blue-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                {pillarIcons[pillar.icon]}
              </div>
              <h3 className={`font-display text-base sm:text-lg font-bold tracking-tight mb-2 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Equal Founders Showcase (Huzaif & Muhammad with Real Photos) */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
            {t.founders.sectionBadge}
          </span>
          <h2 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            {t.founders.title}
          </h2>
          <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400">
            {t.founders.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {FOUNDERS.map((founder, idx) => (
            <FounderCard key={idx} founder={founder} isDark={isDark} />
          ))}
        </div>
      </section>

      {/* Package Teaser Quick Bar */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className={`rounded-2xl p-5 sm:p-7 border flex flex-col md:flex-row items-center justify-between gap-4 ${
          isDark
            ? 'bg-gradient-to-r from-blue-950/40 via-[#0A1022] to-cyan-950/30 border-slate-800'
            : 'bg-gradient-to-r from-blue-50 via-white to-cyan-50 border-slate-200 shadow-sm'
        }`}>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Pricing & Packages
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className={`font-display text-xl sm:text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Starter • Standard • Plus • Pro
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-emerald-500 text-slate-950">
                Free 1-Yr Domain & Hosting Included
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Starting from ₨20,000 with custom code, mobile-friendly design, your own Admin Panel, and 1 year free domain & hosting.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="px-5 py-2.5 rounded-xl font-display font-bold text-xs bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>View All Packages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Bottom Conversion Banner (Compact) */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div
          className={`rounded-3xl p-6 sm:p-10 border text-center space-y-4 relative overflow-hidden ${
            isDark
              ? 'bg-gradient-to-b from-[#0B1530] to-[#070B16] border-cyan-500/20 shadow-xl'
              : 'bg-gradient-to-b from-blue-50 via-white to-slate-50 border-slate-300 shadow-md'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Ready to build your new website?
          </span>

          <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Let's build a fast, modern website for your business.
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
            Send your project details directly to Huzaif and Muhammad. We will reply quickly with an exact price and timeline.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className={`px-5 py-3 rounded-xl font-display font-semibold text-xs border transition-colors cursor-pointer ${
                isDark ? 'border-slate-700 bg-slate-800/80 text-slate-200' : 'border-slate-300 bg-white text-slate-800 shadow-sm'
              }`}
            >
              {t.hero.ctaSecondary}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
