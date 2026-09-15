import React, { useState } from 'react';
import { NavPage, ClientReview } from '../types';
import { STUDIO_INFO, FOUNDERS, PLAN_TIERS, CLIENT_REVIEWS, MY_WEBSITES_AND_PROJECTS } from '../data/studioData';
import { ThreeHeroCanvas } from '../components/ThreeHeroCanvas';
import { CustomerFeedbackModal } from '../components/CustomerFeedbackModal';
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
  MessageSquarePlus,
  Layers,
  HeartHandshake,
  Compass,
  FileCheck,
  Smartphone,
  Mail,
  Globe,
  ExternalLink,
  FolderGit2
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

  return (
    <div className="w-full space-y-8 sm:space-y-12 pb-12">
      {/* 1. HERO SECTION: Visible Exact H1 "Vayrox Development" + 3D Canvas */}
      <section className="relative pt-4 sm:pt-8 pb-2 overflow-hidden">
        {/* Ambient neon backdrop glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[260px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-3 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-3.5 text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-semibold text-cyan-500 dark:text-cyan-400 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Full-Stack Web Development &amp; Software Studio</span>
            </div>

            {/* Clear, Visible H1 Tag Cross-Referenced by Google */}
            <div>
              <h1 className={`font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Vayrox Development
              </h1>
              <p className="font-display text-lg sm:text-2xl font-extrabold tracking-tight mt-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Custom Websites &amp; Web Studio
              </p>
            </div>

            <p className={`text-xs sm:text-sm leading-relaxed max-w-xl ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              Founded by Huzaif &amp; Muhammad. We engineer bespoke custom websites, private client admin portals, interactive 3D WebGL experiences, and automated business workflows.
            </p>

            {/* Multi-Page Navigation CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white transition-all shadow-md shadow-blue-600/30 flex items-center gap-2 cursor-pointer group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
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
                Services &amp; Pricing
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
                My Projects
              </button>
            </div>

            {/* Micro Trust Indicators */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                100% Handcrafted Code
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                Free 1-Yr Domain &amp; Hosting
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                Direct Founder Line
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

      {/* 3. MULTI-PAGE GATEWAY CARDS: Direct Navigation to Dedicated Pages */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6 space-y-4">
        <div className="text-left max-w-xl">
          <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-cyan-500">
            Explore Dedicated Pages
          </span>
          <h2 className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Website Navigation &amp; Studio Hub
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Page 1: Services & Pricing */}
          <div
            className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
              isDark
                ? 'bg-[#0A1022]/90 border-slate-800 hover:border-cyan-500/40 shadow-sm'
                : 'bg-white border-slate-200 hover:border-blue-400 shadow-xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono uppercase font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                  4 Tiers Available
                </span>
              </div>

              <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Services &amp; Scope Packages
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Starter (₨20k), Standard (₨35k), Plus (₨50k), and Pro (₨75k). Includes 1 full year free custom domain (.com, .pk, .net) and managed cloud hosting with SSL.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-medium text-emerald-500 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Free Domain &amp; SSL Included
              </span>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                <span>View Packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Page 2: My Websites & Projects */}
          <div
            className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
              isDark
                ? 'bg-[#0A1022]/90 border-slate-800 hover:border-cyan-500/40 shadow-sm'
                : 'bg-white border-slate-200 hover:border-blue-400 shadow-xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  3 Live Websites
                </span>
              </div>

              <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                My Websites &amp; Projects
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Explore real live websites built by Huzaif &amp; Muhammad: Irfan Construction, Spicy Corner, and AM Wear with direct live links.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Irfan Construction • Spicy Corner • AM Wear
              </span>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Page 3: About Founders */}
          <div
            className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
              isDark
                ? 'bg-[#0A1022]/90 border-slate-800 hover:border-cyan-500/40 shadow-sm'
                : 'bg-white border-slate-200 hover:border-blue-400 shadow-xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                  Direct Creators
                </span>
              </div>

              <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                About Founders Huzaif &amp; Muhammad
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Work directly with the two equal developers who engineer and ship every line of your codebase. Zero outsourcing, zero agency overhead.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Direct WhatsApp &amp; Email Support
              </span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                <span>Meet Founders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Page 4: Customer Care & Portal */}
          <div
            className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
              isDark
                ? 'bg-[#0A1022]/90 border-slate-800 hover:border-cyan-500/40 shadow-sm'
                : 'bg-white border-slate-200 hover:border-blue-400 shadow-xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Support &amp; Tracking
                </span>
              </div>

              <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Customer Care &amp; Order Tracker
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Track your active website build status, access warranty support, review domain renewal dates, and submit project revisions securely.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-medium text-emerald-500 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                No Account Required
              </span>
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                <span>Open Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 FEATURED LIVE WEBSITES: Irfan Construction, Spicy Corner, AM Wear */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="text-left max-w-xl">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Live Production Deployments
            </span>
            <h2 className={`font-display text-xl sm:text-3xl font-extrabold tracking-tight mt-0.5 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              My Websites &amp; Projects
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Real client websites engineered from scratch with fast cloud hosting, SSL, and custom designs.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-display font-bold text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-500 dark:text-cyan-400 border border-cyan-500/30 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <span>View All Details</span>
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
                  <div className="absolute top-2.5 right-2.5">
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-slate-950/80 text-emerald-400 border border-emerald-500/30 backdrop-blur-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Site
                    </span>
                  </div>
                </a>

                {/* Details */}
                <div className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono uppercase font-bold text-cyan-500 truncate">
                      {proj.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">
                      {proj.turnaround}
                    </span>
                  </div>

                  <h3 className={`font-display text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {proj.name}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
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
                  <span>Visit {proj.displayUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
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
            Ready to Build Your Website?
          </h2>

          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            Send your project ideas directly to Huzaif and Muhammad. We reply quickly with an exact fixed price, architecture, and turnaround time.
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
              <span>Chat on WhatsApp</span>
            </a>

            {/* Interactive Quote Form Page */}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Get a Custom Quote</span>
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
