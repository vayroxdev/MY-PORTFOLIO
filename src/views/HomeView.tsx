import React, { useState } from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO, CORE_PILLARS, FOUNDERS, PLAN_TIERS, CLIENT_REVIEWS } from '../data/studioData';
import { ThreeHeroCanvas } from '../components/ThreeHeroCanvas';
import { FounderCard } from '../components/FounderCard';
import { CustomerFeedbackModal } from '../components/CustomerFeedbackModal';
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
  MessageSquarePlus,
  Send,
  Layers,
  Cpu,
  Mail,
  Smartphone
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

  // Featured Portfolio Case Studies for Automated Sitelinks
  const featuredProjects = [
    {
      title: 'Local Retail & Service Business Website',
      category: 'Local Business + Admin Panel',
      turnaround: 'Delivered in 4 Days',
      description: 'Mobile-first web platform with direct WhatsApp instant ordering, high-performance local SEO markup, and a private customer inquiries dashboard.',
      stack: ['React', 'Tailwind CSS', 'Inquiries Admin Portal', 'WhatsApp Click-to-Chat', 'Local SEO'],
      features: ['Private Inquiries Dashboard', 'Sub-second mobile speed', 'Google Search verified']
    },
    {
      title: 'Modern Brand Showcase with Interactive 3D',
      category: 'Interactive 3D WebGL',
      turnaround: 'Delivered in 7 Days',
      description: 'High-impact web experience featuring interactive 3D WebGL hero visuals, fluid motion interactions, and custom lead tracking.',
      stack: ['Three.js / WebGL', 'Motion', 'Vite', 'Google Analytics 4', 'Meta Pixel'],
      features: ['Interactive 3D card tilt', 'Core Web Vitals 98/100', 'Automated lead tracking']
    },
    {
      title: 'Automated Lead Engine with n8n Workflows',
      category: 'Business Suite + Automation',
      turnaround: 'Delivered in 9 Days',
      description: 'Full business site where customer inquiries automatically trigger instant WhatsApp alerts to owners, sync into Google Sheets, and dispatch client confirmations.',
      stack: ['n8n Automations', 'Google Sheets API', 'WhatsApp Business API', 'TypeScript', 'Secure Cloud'],
      features: ['Zero manual data entry', 'Real-time phone notifications', 'Client intake CRM sync']
    }
  ];

  return (
    <div className="w-full space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION: Distinct ID "hero" + Visible Exact H1 "Vayrox Development" */}
      <section id="hero" className="relative pt-6 sm:pt-12 pb-4 overflow-hidden">
        {/* Ambient neon backdrop glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-3 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-500 dark:text-cyan-400 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Full-Stack Web Development &amp; Software Studio</span>
            </div>

            {/* Clear, Visible H1 Tag Cross-Referenced by Google */}
            <div>
              <h1 className={`font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Vayrox Development
              </h1>
              <p className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight mt-2 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Custom Websites &amp; Web Studio
              </p>
            </div>

            <p className={`text-sm sm:text-base leading-relaxed max-w-xl ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              Founded by Huzaif &amp; Muhammad. We engineer bespoke, lightning-fast custom websites, private client admin panels, interactive 3D WebGL experiences, and automated business workflows.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="px-6 py-3.5 sm:px-7 sm:py-4 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#services"
                className={`px-5 py-3.5 sm:px-6 sm:py-4 rounded-xl font-display font-semibold text-xs sm:text-sm transition-all border cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200'
                    : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800 shadow-sm'
                }`}
              >
                Explore Packages
              </a>
            </div>

            {/* Micro Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>100% Handcrafted Code</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Free 1-Yr Domain &amp; SSL</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Direct Founder Line</span>
              </div>
            </div>
          </div>

          {/* Right 3D Interactive WebGL Canvas */}
          <div className="lg:col-span-5 w-full flex items-center justify-center relative">
            <div className="w-full max-w-[340px] sm:max-w-none">
              <ThreeHeroCanvas theme={isDark ? 'dark' : 'light'} />
            </div>
          </div>
        </div>
      </section>

      {/* METRICS STRIP: Social Proof */}
      <section id="metrics" className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className={`rounded-2xl p-4 sm:p-6 border grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-center ${
          isDark 
            ? 'bg-[#090F1F]/90 border-slate-800/90 shadow-xl' 
            : 'bg-white border-slate-200 shadow-md text-slate-900'
        }`}>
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

          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <div className={`font-display font-black text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.rating}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Client Satisfaction
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className={`font-display font-black text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {STUDIO_INFO.uptimeRate}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Cloud SLA Uptime
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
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

      {/* 2. SERVICES SECTION: Distinct ID "services" for Google Sitelinks */}
      <section id="services" className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="text-left max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Pricing &amp; Deliverables
            </span>
            <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Custom Websites &amp; Development Packages
            </h2>
            <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400">
              Every build includes 1 full year of free custom domain (.com, .pk, or .net) and 1 year of managed cloud hosting with SSL security.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600/10 hover:bg-blue-600/20 text-blue-500 border border-blue-500/20 transition-all shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>Compare Full Feature Scope</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4-Tier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLAN_TIERS.map((plan) => {
            const isPopular = plan.id === 'standard';
            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-5 border flex flex-col justify-between transition-all relative ${
                  isPopular
                    ? isDark
                      ? 'bg-gradient-to-b from-blue-950/40 to-[#0A1022] border-cyan-500/50 shadow-xl ring-1 ring-cyan-500/40'
                      : 'bg-gradient-to-b from-blue-50/70 to-white border-blue-400 shadow-md ring-1 ring-blue-400'
                    : isDark
                    ? 'bg-[#0A1022]/90 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 shadow-sm hover:border-slate-300'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`font-display font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {plan.name}
                    </h3>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                      {plan.turnaround}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className={`font-display text-2xl sm:text-3xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {plan.pricePKR}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">({plan.priceUSD})</span>
                  </div>

                  <div className="mt-2 py-1 px-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-semibold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>Free 1-Yr Domain &amp; Cloud Hosting</span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                    {plan.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs">
                    {plan.features.slice(0, 4).map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href="#contact"
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold text-center block transition-all cursor-pointer ${
                      isPopular
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md shadow-blue-600/30'
                        : isDark
                        ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    Select {plan.id.toUpperCase()} Tier
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PORTFOLIO SECTION: Distinct ID "portfolio" for Google Sitelinks */}
      <section id="portfolio" className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="text-left max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Verified Production Builds
            </span>
            <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Featured Portfolio &amp; Recent Builds
            </h2>
            <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400">
              Production web applications, interactive 3D WebGL experiences, and business automations delivered with zero template bloat.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 transition-all shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredProjects.map((project, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 border flex flex-col justify-between transition-all ${
                isDark
                  ? 'bg-[#0A1022]/90 border-slate-800 hover:border-cyan-500/40'
                  : 'bg-white border-slate-200 shadow-md hover:border-blue-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wide font-bold text-cyan-500 bg-cyan-500/10 px-2.5 py-0.5 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {project.turnaround}
                  </span>
                </div>

                <h3 className={`font-display text-lg font-bold tracking-tight mb-2 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  {project.title}
                </h3>

                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80">
                <ul className="space-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ABOUT SECTION: Distinct ID "about" for Google Sitelinks */}
      <section id="about" className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
            Meet The Founders &amp; Developers
          </span>
          <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            About Founders Huzaif &amp; Muhammad
          </h2>
          <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400">
            Two equal developers who write and ship every line of your code directly. No account salespeople, no outsourcing, no bloated frameworks.
          </p>
        </div>

        {/* Founders Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-12">
          {FOUNDERS.map((founder, idx) => (
            <FounderCard key={idx} founder={founder} isDark={isDark} />
          ))}
        </div>

        {/* Engineering Standards Sub-Grid */}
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

      {/* 5. REVIEWS SECTION: Distinct ID "reviews" for Google Sitelinks */}
      <section id="reviews" className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="text-left max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-500">
              Client Testimonials &amp; Trust
            </span>
            <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Client Testimonials &amp; Verified Reviews
            </h2>
            <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400">
              Authentic feedback from business owners and founders who deployed production websites with Huzaif &amp; Muhammad.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsFeedbackModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all shadow-sm cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Share Your Feedback</span>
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
                    Verified Client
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

        {/* Client Feedback Callout Banner */}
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

      {/* 6. CONTACT SECTION: Distinct ID "contact" for Google Sitelinks */}
      <section id="contact" className="max-w-6xl mx-auto px-3 sm:px-6">
        <div
          className={`rounded-3xl p-6 sm:p-10 border text-center space-y-6 relative overflow-hidden ${
            isDark
              ? 'bg-gradient-to-b from-[#0B1530] to-[#070B16] border-cyan-500/20 shadow-xl'
              : 'bg-gradient-to-b from-blue-50 via-white to-slate-50 border-slate-300 shadow-md'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Direct Consultation Line
          </span>

          <h2 className={`font-display text-2xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Start Your Project &amp; Direct Consultation
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            Send your project ideas or requirements directly to Huzaif and Muhammad. We will reply quickly with an exact fixed price, architecture, and timeline.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            {/* Direct WhatsApp Action */}
            <a
              href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20am%20interested%20in%20building%20a%20website%20with%20Vayrox%20Development."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl font-display font-bold text-xs sm:text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 flex items-center gap-2 cursor-pointer"
            >
              <span className="text-base">💬</span>
              <span>Chat Directly on WhatsApp</span>
            </a>

            {/* Email Consultation */}
            <a
              href={`mailto:${STUDIO_INFO.email}?subject=Project%20Inquiry%20-%20Vayrox%20Development`}
              className="px-6 py-3.5 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Email Huzaif &amp; Muhammad</span>
            </a>

            {/* Custom Quote Flow */}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`px-5 py-3.5 rounded-xl font-display font-semibold text-xs sm:text-sm border transition-colors cursor-pointer ${
                isDark ? 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700' : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 shadow-sm'
              }`}
            >
              Open Interactive Quote Form
            </button>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>0327 8280873</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>vayroxdevolopment@gmail.com</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Replies within 2 hours</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
