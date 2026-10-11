import React, { useState } from 'react';
import { NavPage, ClientReview } from '../types';
import { 
  PLAN_TIERS, 
  CLIENT_REVIEWS, 
  MY_WEBSITES_AND_PROJECTS, 
  STUDIO_INFO, 
  N8N_PLANS,
  BUSINESS_WEBSITE_TYPES,
  CORE_PILLARS,
  PORTFOLIO_STRENGTHS,
  TAILORED_PHILOSOPHY
} from '../data/studioData';
import { ThreeHeroCanvas } from '../components/ThreeHeroCanvas';
import { CustomerFeedbackModal } from '../components/CustomerFeedbackModal';
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Star, 
  Clock, 
  MessageSquarePlus,
  Smartphone, 
  Mail, 
  ExternalLink,
  Users,
  Zap,
  ShieldCheck,
  Workflow,
  Bot,
  PhoneCall,
  Calendar,
  Check,
  Building2,
  Briefcase,
  Target,
  ShoppingBag,
  Wrench,
  UserCheck,
  LayoutDashboard,
  Search,
  TrendingUp,
  Layers,
  Laptop
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  reviews?: ClientReview[];
  onAddReview?: (review: ClientReview) => void;
  currentLanguage?: any;
}

export const HomeView: React.FC<HomeViewProps> = ({ 
  onNavigate, 
  isDark, 
  reviews = CLIENT_REVIEWS,
  onAddReview
}) => {
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const displayReviews = (reviews && reviews.length > 0)
    ? reviews.filter(r => r.status !== 'hidden').slice(0, 3)
    : CLIENT_REVIEWS.slice(0, 3);

  const handleReviewAdded = (newReview: ClientReview) => {
    if (onAddReview) {
      onAddReview(newReview);
    }
  };

  const getBusinessIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-5 h-5 text-blue-400" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-cyan-400" />;
      case 'Target': return <Target className="w-5 h-5 text-indigo-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-amber-400" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-emerald-400" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5 text-purple-400" />;
      default: return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'sparkles': return <Sparkles className="w-5 h-5 text-cyan-400" />;
      case 'smartphone': return <Smartphone className="w-5 h-5 text-blue-400" />;
      case 'zap': return <Zap className="w-5 h-5 text-emerald-400" />;
      case 'layout': return <LayoutDashboard className="w-5 h-5 text-indigo-400" />;
      case 'search': return <Search className="w-5 h-5 text-amber-400" />;
      case 'trending-up': return <TrendingUp className="w-5 h-5 text-rose-400" />;
      default: return <CheckCircle2 className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="w-full space-y-10 sm:space-y-14 pb-12">
      {/* 1. HERO SECTION: Websites Tailored to Each Business */}
      <section className="relative pt-4 sm:pt-8 pb-2 overflow-hidden">
        {/* Ambient neon backdrop glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[260px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-3 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-3.5 text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-semibold text-cyan-500 dark:text-cyan-400 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Modern Web-Development Studio</span>
            </div>

            {/* Clear, Visible H1 Tag Cross-Referenced by Google */}
            <div>
              <h1 className={`font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Vayrox Development
              </h1>
              <p className="font-display text-lg sm:text-2xl font-extrabold tracking-tight mt-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Websites Tailored to Each Business — Never One-Size-Fits-All
              </p>
            </div>

            {/* Core Agency Value Proposition */}
            <p className={`text-xs sm:text-sm leading-relaxed max-w-xl ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              We create custom, high-performance websites engineered around each business’s unique goals, brand identity, and audience. We don't force every website to be 3D or overly animated. Some businesses need a professional and straightforward website, while others benefit from immersive animations, 3D, or highly creative themed designs.
            </p>

            {/* Clear Verb + Outcome CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white transition-all shadow-md shadow-blue-600/30 flex items-center gap-2 cursor-pointer group"
              >
                <span>Launch Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('work')}
                className={`px-4 py-3 rounded-xl font-display font-semibold text-xs sm:text-sm transition-all border cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200'
                    : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800 shadow-xs'
                }`}
              >
                View 3 Project Strengths
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={`px-4 py-3 rounded-xl font-display font-semibold text-xs sm:text-sm transition-all border cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200'
                    : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800 shadow-xs'
                }`}
              >
                Explore Services &amp; Plans
              </button>
            </div>

            {/* Key Technical Standards Reassurance */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1 font-semibold text-cyan-600 dark:text-cyan-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                Tailored Architecture &amp; UI
              </span>
              <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                Mobile, Tablet &amp; Desktop Smooth
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                1-Yr Free Cloud Hosting &amp; SSL Included
              </span>
            </div>
          </div>

          {/* Right 3D Interactive WebGL Canvas */}
          <div className="lg:col-span-5 w-full flex items-center justify-center relative">
            <div className="w-full max-w-[290px] sm:max-w-[340px]">
              <ThreeHeroCanvas theme={isDark ? 'dark' : 'light'} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. METRICS STRIP: Social Proof */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className={`rounded-2xl p-3 sm:p-4 border grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 items-center ${
          isDark 
            ? 'bg-[#090F1F]/90 border-slate-800/90 shadow-md' 
            : 'bg-white border-slate-200 shadow-xs text-slate-900'
        }`}>
          <div className="flex items-center gap-2.5 p-1.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-cyan-400 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className={`font-display font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.happyClientsCount}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Happy Clients
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-1.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 fill-amber-400" />
            </div>
            <div>
              <div className={`font-display font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.rating}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Client Rating
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-1.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className={`font-display font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.uptimeRate}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Uptime SLA
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-1.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className={`font-display font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.completedBuilds}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Deliveries
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.2. PURPOSE-DRIVEN POSITIONING & THREE PORTFOLIO STRENGTHS */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6 space-y-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Our Portfolio Strengths
          </span>
          <h2 className={`font-display text-2xl sm:text-4xl font-black tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Three Different Strengths, Tailored to Every Business
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Vayrox creates websites tailored to each business rather than applying the same visual style to everyone. See how our real client projects embody these three distinct capabilities:
          </p>
        </div>

        {/* 3 Strengths Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {PORTFOLIO_STRENGTHS.map((strength) => (
            <div
              key={strength.id}
              className={`rounded-2xl p-5 sm:p-6 border flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                isDark
                  ? 'bg-gradient-to-b from-[#0A1124] to-[#070D1C] border-slate-800 hover:border-cyan-500/50 shadow-lg'
                  : 'bg-white border-slate-200 hover:border-blue-400 shadow-md'
              }`}
            >
              <div className="space-y-4">
                {/* Header Tag + Number */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20">
                    {strength.badge}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {strength.number}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className={`font-display text-lg sm:text-xl font-black tracking-tight ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                    {strength.title}
                  </h3>
                  <div className="text-xs font-semibold text-cyan-500 dark:text-cyan-400 mt-0.5">
                    {strength.tagline}
                  </div>
                </div>

                {/* Summary (as requested by user) */}
                <p className={`text-xs leading-relaxed font-medium ${
                  isDark ? 'text-slate-200' : 'text-slate-700'
                }`}>
                  {strength.summary}
                </p>

                {/* How we approach it */}
                <div className={`p-3 rounded-xl text-xs leading-relaxed border ${
                  isDark ? 'bg-slate-950/60 border-slate-800/80 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}>
                  <span className="font-bold text-slate-300 dark:text-slate-200 block mb-1">
                    Design Approach:
                  </span>
                  {strength.approach}
                </div>

                {/* Key Deliverables */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                    Key Features:
                  </span>
                  {strength.deliverables.slice(0, 3).map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-1.5 text-xs">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Live Project Anchor */}
              <div className="pt-5 mt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Representative Project
                  </span>
                  <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {strength.projectName}
                  </span>
                </div>

                <a
                  href={strength.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg text-xs font-bold font-display bg-cyan-500/10 hover:bg-cyan-500 hover:text-slate-950 text-cyan-500 dark:text-cyan-400 border border-cyan-500/30 transition-all flex items-center gap-1.5"
                >
                  <span>Visit Live</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Callout Banner: Clear commitment to purpose-driven design */}
        <div className={`rounded-2xl p-4 sm:p-6 border transition-all ${
          isDark 
            ? 'bg-gradient-to-r from-blue-950/40 via-[#0A1024] to-cyan-950/30 border-cyan-500/20 shadow-md' 
            : 'bg-gradient-to-r from-blue-50/80 via-white to-cyan-50/70 border-blue-200 shadow-xs'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <h3 className={`font-display font-bold text-sm sm:text-base ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  Our Design Philosophy
                </h3>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}>
                We choose the design and features based on the business, its audience, goals, and brand. We do not force every website to be 3D or overly animated. Some businesses need a professional and straightforward website, while others benefit from immersive animations, 3D, or highly creative designs.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-4 py-2.5 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer hover:opacity-95"
            >
              <span>Discuss Your Goals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2.5. WEBSITES WE BUILD FOR DIVERSE BUSINESSES */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-blue-500/10 text-blue-500 dark:text-cyan-400 border border-blue-500/20">
            <Layers className="w-3.5 h-3.5" />
            End-to-End Web Engineering
          </span>
          <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Websites Crafted for Every Type of Business
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            We help companies and founders build a commanding online presence with modern, responsive websites engineered specifically for their industry and business model.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {BUSINESS_WEBSITE_TYPES.map((type) => (
            <div
              key={type.id}
              className={`rounded-2xl p-5 border flex flex-col justify-between transition-all duration-300 group ${
                isDark
                  ? 'bg-[#0A1022]/90 border-slate-800/90 hover:border-cyan-500/40 hover:bg-[#0E162E]'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {getBusinessIcon(type.icon)}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20">
                    {type.badge}
                  </span>
                </div>

                <div>
                  <h3 className={`font-display text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {type.title}
                  </h3>
                  <div className="text-[11px] font-medium text-cyan-500 dark:text-cyan-400 mt-0.5">
                    {type.subtitle}
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {type.description}
                </p>

                <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/80 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Key Deliverables:
                  </span>
                  <div className="grid grid-cols-1 gap-1 text-[11px]">
                    {type.deliverables.map((del, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                        <Check className="w-3 h-3 text-cyan-400 shrink-0 stroke-[2.5]" />
                        <span className="truncate">{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full py-2 px-3 rounded-xl font-display font-semibold text-xs bg-slate-500/10 hover:bg-cyan-500 hover:text-slate-950 text-slate-300 dark:text-slate-300 border border-slate-500/20 hover:border-cyan-500 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Inquire for {type.title}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2.7. THE VAYROX STANDARD: MODERN WEB ARCHITECTURE PILLARS */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className={`rounded-3xl p-6 sm:p-10 border relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-b from-[#090F20] to-[#060A14] border-slate-800 shadow-2xl'
            : 'bg-gradient-to-b from-slate-50 via-white to-blue-50/40 border-slate-200 shadow-lg'
        }`}>
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              The Vayrox Engineering Standard
            </span>
            <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Built for Visual Impact, Speed &amp; Conversions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              We reject sluggish website templates and cookie-cutter page builders. Every platform is architected around six core agency standards:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {CORE_PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                  isDark
                    ? 'bg-slate-950/60 border-slate-800/80 hover:border-cyan-500/30'
                    : 'bg-white border-slate-200 shadow-xs hover:border-blue-400'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-3.5">
                  {getPillarIcon(pillar.icon)}
                </div>
                <h3 className={`font-display text-base font-bold mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED LIVE WEBSITES: Irfan Construction, Spicy Corner, AM Wear */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="text-left max-w-xl">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Live Production Deployments
            </span>
            <h2 className={`font-display text-xl sm:text-3xl font-extrabold tracking-tight mt-0.5 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Featured Client Websites &amp; Case Studies
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Demonstrating our tailored approach: business-focused clarity, themed branding, and advanced interactive experiences.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-display font-bold text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-500 dark:text-cyan-400 border border-cyan-500/30 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <span>View Complete Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MY_WEBSITES_AND_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className={`rounded-2xl border flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                isDark
                  ? 'bg-[#0A1022]/90 border-slate-800 hover:border-cyan-500/40 shadow-lg'
                  : 'bg-white border-slate-200 hover:border-blue-400 shadow-md'
              }`}
            >
              <div>
                {/* Landing page picture */}
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative aspect-video overflow-hidden border-b border-slate-200 dark:border-slate-800 group"
                >
                  <img
                    src={proj.imageUrl}
                    alt={`${proj.name} website preview`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-slate-950/85 text-cyan-300 border border-cyan-500/40 backdrop-blur-xs">
                      {proj.badge}
                    </span>
                  </div>
                  <div className="absolute top-2.5 right-2.5">
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-slate-950/80 text-emerald-400 border border-emerald-500/30 backdrop-blur-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Site
                    </span>
                  </div>
                </a>

                {/* Details */}
                <div className="p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono uppercase font-bold text-cyan-500 truncate">
                      {proj.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">
                      {proj.turnaround}
                    </span>
                  </div>

                  <h3 className={`font-display text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {proj.name}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {proj.strengthSummary}
                  </p>

                  {/* Why this design rationale */}
                  <div className={`p-2.5 rounded-xl text-[11px] leading-relaxed border ${
                    isDark ? 'bg-slate-950/70 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}>
                    <strong className="text-slate-300 dark:text-slate-200 font-semibold block mb-0.5">
                      Tailored Design Rationale:
                    </strong>
                    {proj.whyThisDesign}
                  </div>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="p-4 sm:p-5 pt-0">
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl font-display font-bold text-xs bg-blue-600/10 hover:bg-blue-600 text-blue-500 dark:text-cyan-400 hover:text-white border border-blue-500/30 hover:border-blue-600 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3.5. N8N AI WORKFLOWS & VOICE AGENTS (₨25,000 Specialization) */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className={`rounded-3xl p-6 sm:p-8 border relative overflow-hidden transition-all ${
          isDark 
            ? 'bg-gradient-to-br from-indigo-950/70 via-slate-900 to-blue-950/60 border-indigo-500/30 shadow-2xl' 
            : 'bg-gradient-to-br from-indigo-50 via-white to-blue-50 border-indigo-200 shadow-xl'
        }`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Workflow className="w-3.5 h-3.5" />
                Featured AI Specialization
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                n8n AI Voice &amp; Calling Agents with Live Calendar Tools
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Never lose a client call again. Our <strong className="text-indigo-600 dark:text-indigo-400">₨25,000 ($90)</strong> autonomous voice agent answers incoming callers 24/7 in natural speech, checks your Google Calendar for open slots in real-time, books confirmed meetings, and texts instant WhatsApp confirmations without human intervention.
              </p>

              {/* Tool Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-indigo-400" /> Google Calendar Tool
                </span>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                  <PhoneCall className="w-3 h-3 text-emerald-400" /> Vapi/Twilio Voice AI
                </span>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1.5">
                  <Bot className="w-3 h-3 text-blue-400" /> WhatsApp Cloud CRM
                </span>
              </div>
            </div>

            {/* Quick Pricing & Action Card */}
            <div className={`p-5 sm:p-6 rounded-2xl border flex flex-col items-center justify-center shrink-0 min-w-[280px] text-center ${
              isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
            }`}>
              <div className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                Full Setup &amp; Workflow Handover
              </div>
              <div className="font-display text-3xl sm:text-4xl font-black text-indigo-500 dark:text-indigo-400 my-1">
                ₨25,000
              </div>
              <div className="text-xs font-semibold text-slate-400 mb-4">
                $90 USD • 3–5 Days Turnaround
              </div>

              <div className="w-full space-y-2">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="w-full py-2.5 px-4 rounded-xl font-display font-bold text-xs bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-md shadow-indigo-600/30 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Explore 4 n8n Plans &amp; Custom (Max ₨50k)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20am%20interested%20in%20the%2025k%20n8n%20AI%20Voice%20Calling%20Agent%20with%20Google%20Calendar%20tools."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 px-3 rounded-xl font-medium text-xs text-slate-400 hover:text-indigo-400 transition-colors flex items-center justify-center gap-1"
                >
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REVIEWS SPOTLIGHT: Testimonials Preview */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div className="text-left max-w-xl">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Client Feedback
            </span>
            <h2 className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Verified Reviews &amp; Testimonials
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsFeedbackModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-display font-bold text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all shadow-xs cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Leave a Review</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {displayReviews.map((rev) => (
            <div
              key={rev.id}
              className={`rounded-xl p-4 border flex flex-col justify-between transition-all ${
                isDark 
                  ? 'bg-[#0A1022]/80 border-slate-800 hover:border-cyan-500/30' 
                  : 'bg-white border-slate-200 shadow-xs hover:border-blue-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex text-amber-400 text-xs">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[9px] font-semibold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                    <CheckCircle2 className="w-2 h-2" />
                    Verified
                  </span>
                </div>
                
                <p className={`text-xs leading-relaxed italic mb-2.5 ${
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
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Feedback Modal */}
      <CustomerFeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        isDark={isDark}
        onAddReview={handleReviewAdded}
      />

      {/* 5. CONSULTATION CALL TO ACTION */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6">
        <div
          className={`rounded-2xl p-5 sm:p-7 border text-center space-y-3.5 relative overflow-hidden ${
            isDark
              ? 'bg-gradient-to-b from-[#0B1530] to-[#070B16] border-cyan-500/20 shadow-lg'
              : 'bg-gradient-to-b from-blue-50 via-white to-slate-50 border-slate-300 shadow-md'
          }`}
        >
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xs">
            <Sparkles className="w-3 h-3" />
            Direct Consultation Line
          </span>

          <h2 className={`font-display text-xl sm:text-3xl font-extrabold tracking-tight max-w-2xl mx-auto ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Ready to Build a High-Impact Website for Your Business?
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
            Share your vision directly with Huzaif and Muhammad. We will evaluate your requirements and deliver a clear architecture breakdown, fixed quote, and launch timeline within 2 hours.
          </p>

          <div className="pt-1 flex flex-wrap justify-center gap-2.5">
            {/* Direct WhatsApp Action */}
            <a
              href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20am%20interested%20in%20building%20a%20website%20with%20Vayrox%20Development."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <span className="text-sm">💬</span>
              <span>Discuss on WhatsApp</span>
            </a>

            {/* Interactive Quote Form Page */}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Request Custom Project Scope</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Smartphone className="w-3 h-3 text-cyan-400" />
              <span>0327 8280873</span>
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3 text-cyan-400" />
              <span>vayroxdevolopment@gmail.com</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-cyan-400" />
              <span>Replies within 2 hours</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
