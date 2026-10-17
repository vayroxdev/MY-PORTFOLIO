import React, { useState } from 'react';
import { NavPage, ClientReview } from '../types';
import { 
  CLIENT_REVIEWS, 
  MY_WEBSITES_AND_PROJECTS, 
  STUDIO_INFO, 
  PLAN_TIERS,
  PORTFOLIO_STRENGTHS,
  TAILORED_PHILOSOPHY,
  FOUNDERS
} from '../data/studioData';
import { CustomerFeedbackModal } from '../components/CustomerFeedbackModal';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  Star, 
  Clock, 
  ShieldCheck, 
  Building2, 
  Sparkles, 
  Layers, 
  ExternalLink,
  MessageSquare,
  Smartphone,
  Zap,
  Globe,
  Sliders,
  Terminal,
  HeartHandshake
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
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const selectedProjects = MY_WEBSITES_AND_PROJECTS;
  const featuredProject = selectedProjects[0];
  const supportingProjects = selectedProjects.slice(1, 3);

  const displayReviews = (reviews && reviews.length > 0)
    ? reviews.filter(r => r.status !== 'hidden').slice(0, 4)
    : CLIENT_REVIEWS.slice(0, 4);

  return (
    <div className="w-full pb-24 overflow-hidden bg-[#171715] text-[#F4F0E8]">
      {/* 1. CINEMATIC HERO SECTION (Inspired by reference image) */}
      <section className="relative pt-6 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Subtle ambient warm light glow */}
        <div 
          aria-hidden="true" 
          className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-[#C47748]/10 blur-[120px] pointer-events-none" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & Actions */}
          <div className="lg:col-span-7 space-y-8 z-10">
            {/* Studio Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-mono font-medium tracking-wide border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#AAA69F]">
              <span className="w-2 h-2 rounded-full bg-[#C47748] animate-pulse" />
              <span>CREATIVE WEB STUDIO &bull; 02 FOUNDERS</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.02] text-[#F4F0E8]">
                We make the{' '}
                <span className="italic font-normal text-[#C47748] underline decoration-[#C47748]/40 decoration-1 underline-offset-8">
                  web
                </span>{' '}
                feel different.
              </h1>
              <p className="font-sans text-base sm:text-xl text-[#AAA69F] max-w-xl font-normal leading-relaxed">
                We&apos;re two builders creating thoughtful websites and digital tools for businesses that want something better.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  onNavigate('work');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-7 py-3.5 rounded-lg text-sm font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-all flex items-center gap-2.5 cursor-pointer shadow-lg group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-lg text-sm font-semibold transition-all border border-[rgba(244,240,232,0.18)] bg-[#20201D] text-[#F4F0E8] hover:bg-[#2A2925] cursor-pointer"
              >
                Let&apos;s Talk
              </button>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[rgba(244,240,232,0.1)]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-[#20201D] border border-[rgba(244,240,232,0.1)] text-[#C47748]">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-semibold text-[#F4F0E8]">Fast Delivery</h4>
                  <p className="text-xs text-[#AAA69F]">On Time. Every Time.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-[#20201D] border border-[rgba(244,240,232,0.1)] text-[#C47748]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-semibold text-[#F4F0E8]">Clean Code</h4>
                  <p className="text-xs text-[#AAA69F]">Scalable & Secure</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-[#20201D] border border-[rgba(244,240,232,0.1)] text-[#C47748]">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-semibold text-[#F4F0E8]">Direct Support</h4>
                  <p className="text-xs text-[#AAA69F]">We&apos;re Always Here</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Cinematic Architectural Visual & Rotating Emblem */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Cinematic Portrait Card Container */}
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden border border-[rgba(244,240,232,0.16)] bg-[#20201D] shadow-2xl group">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src="/assets/irfan_construction_preview.jpg" 
                  alt="Vayrox Cinematic Studio"
                  className="w-full h-full object-cover object-center filter grayscale-[20%] contrast-[110%] group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                {/* Warm Cinematic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171715] via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#171715]/40 via-transparent to-transparent" />
              </div>

              {/* Rotating Studio Circular Emblem overlay */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 hidden sm:flex items-center justify-center pointer-events-none">
                <div className="relative w-full h-full animate-spin-slow">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <path
                      id="curve"
                      d="M 10, 50 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                      fill="transparent"
                    />
                    <text className="text-[10px] font-mono tracking-[0.25em] fill-[#F4F0E8] uppercase font-semibold">
                      <textPath href="#curve" startOffset="0%">
                        &bull; DIGITAL EXPERIENCE &bull; VAYROX STUDIO
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#171715] border border-[#C47748] flex items-center justify-center text-[#C47748] font-serif text-lg font-bold shadow-md">
                    V
                  </div>
                </div>
              </div>

              {/* Location Tag */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded bg-[#171715]/80 backdrop-blur-md border border-[rgba(244,240,232,0.15)] text-[10px] font-mono text-[#AAA69F] tracking-widest uppercase">
                BASED IN PAKISTAN
              </div>
            </div>

            {/* Decorative Architectural Lines */}
            <div className="absolute -inset-4 border border-[rgba(196,119,72,0.15)] rounded-3xl pointer-events-none hidden sm:block" />
          </div>

        </div>
      </section>

      {/* 2. FEATURED WORK SECTION (Inspired by reference layout) */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-[rgba(244,240,232,0.1)]">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C47748] uppercase tracking-wider">
              <span>FEATURED WORK</span>
              <span className="w-8 h-[1px] bg-[#C47748]/40" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F4F0E8] tracking-tight">
              Digital experiences we&apos;re proud of
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              onNavigate('work');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-mono text-[#F4F0E8] hover:text-[#C47748] transition-colors cursor-pointer group"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#C47748]" />
          </button>
        </div>

        {/* Distinctive Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Featured Project: AM Wear */}
          {featuredProject && (
            <div 
              onClick={() => {
                onNavigate('work');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="lg:col-span-7 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] overflow-hidden group cursor-pointer transition-all duration-300 hover:border-[#C47748]/50 shadow-xl flex flex-col justify-between"
            >
              <div className="p-8 sm:p-10 space-y-4 z-10">
                <span className="text-xs font-mono uppercase tracking-widest text-[#C47748] bg-[#C47748]/10 px-3 py-1 rounded">
                  {featuredProject.category}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#F4F0E8] group-hover:text-[#C47748] transition-colors">
                  {featuredProject.name}
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#AAA69F] max-w-lg leading-relaxed">
                  {featuredProject.description}
                </p>
                <div className="pt-4 flex items-center gap-2 text-xs font-mono font-semibold text-[#F4F0E8]">
                  <span>VIEW PROJECT</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C47748] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Project Image Preview */}
              <div className="aspect-[16/9] w-full relative overflow-hidden bg-[#171715]">
                <img 
                  src={featuredProject.imageUrl} 
                  alt={featuredProject.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 filter contrast-[105%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#20201D] via-transparent to-transparent opacity-60" />
              </div>
            </div>
          )}

          {/* Supporting Projects Column */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-8">
            {supportingProjects.map((proj) => (
              <div 
                key={proj.id}
                onClick={() => {
                  onNavigate('work');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] overflow-hidden group cursor-pointer transition-all duration-300 hover:border-[#C47748]/50 shadow-xl flex flex-col justify-between"
              >
                <div className="p-6 sm:p-8 space-y-3 z-10">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#C47748] bg-[#C47748]/10 px-2.5 py-0.5 rounded">
                    {proj.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8] group-hover:text-[#C47748] transition-colors">
                    {proj.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#AAA69F] line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs font-mono font-semibold text-[#F4F0E8]">
                    <span>VIEW PROJECT</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C47748] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Thumbnail Preview */}
                <div className="aspect-[21/9] w-full relative overflow-hidden bg-[#171715]">
                  <img 
                    src={proj.imageUrl} 
                    alt={proj.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20201D] via-transparent to-transparent opacity-60" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* 3. TRUSTED BY BUSINESSES STRIP */}
      <section className="py-12 border-t border-b border-[rgba(244,240,232,0.08)] bg-[#1A1917]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <span className="text-xs font-mono tracking-widest text-[#AAA69F] uppercase">
              TRUSTED BY GROWING BUSINESSES
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-8 lg:gap-12 opacity-85">
              <span className="font-serif text-lg tracking-wide text-[#F4F0E8]">AM WEAR</span>
              <span className="font-serif text-lg tracking-wide text-[#F4F0E8]">SPICY CORNERS</span>
              <span className="font-serif text-lg tracking-wide text-[#F4F0E8]">IRFAN CONSTRUCTION</span>
              <span className="font-serif text-lg tracking-wide text-[#F4F0E8]">BRIGHTPATH</span>
              <span className="font-serif text-lg tracking-wide text-[#F4F0E8]">NEXTGEN</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STUDIO STATEMENT */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto text-center">
        <div className="space-y-6">
          <span className="text-xs font-mono text-[#C47748] uppercase tracking-widest">
            &bull; THE VAYROX PHILOSOPHY &bull;
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#F4F0E8] leading-tight tracking-tight">
            &ldquo;Less noise. Better ideas. Work that means something.&rdquo;
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#AAA69F] max-w-2xl mx-auto leading-relaxed">
            We don&apos;t build generic templates. Every website we ship is custom-engineered for performance, speed, and real business results.
          </p>
        </div>
      </section>

      {/* 5. SERVICES OVERVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-[rgba(244,240,232,0.1)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-4 space-y-4 sticky top-24">
            <span className="text-xs font-mono text-[#C47748] uppercase tracking-wider">CAPABILITIES</span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F4F0E8] tracking-tight">
              What we do best.
            </h2>
            <p className="font-sans text-sm text-[#AAA69F] leading-relaxed">
              Clear pricing, modular development tiers, and direct access to the engineers building your platform.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  onNavigate('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C47748] hover:text-[#F4F0E8] transition-colors cursor-pointer"
              >
                <span>VIEW ALL PRICING &amp; PACKAGES</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="p-8 rounded-2xl bg-[#20201D] border border-[rgba(244,240,232,0.1)] space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#C47748]/10 border border-[#C47748]/30 flex items-center justify-center text-[#C47748]">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-[#F4F0E8]">Business Websites</h3>
              <p className="font-sans text-sm text-[#AAA69F] leading-relaxed">
                Lightning-fast modern React &amp; TypeScript websites tailored to establish trust, capture leads, and showcase your services.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#20201D] border border-[rgba(244,240,232,0.1)] space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#C47748]/10 border border-[#C47748]/30 flex items-center justify-center text-[#C47748]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-[#F4F0E8]">Creative Studio Design</h3>
              <p className="font-sans text-sm text-[#AAA69F] leading-relaxed">
                Editorial typography, smooth scroll choreography, and bespoke visual design that makes your brand stand out instantly.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#20201D] border border-[rgba(244,240,232,0.1)] space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#C47748]/10 border border-[#C47748]/30 flex items-center justify-center text-[#C47748]">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-[#F4F0E8]">AI &amp; Business Automation</h3>
              <p className="font-sans text-sm text-[#AAA69F] leading-relaxed">
                n8n workflows, automated WhatsApp customer replies, and intelligent backend automations to save hours of manual work every week.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#20201D] border border-[rgba(244,240,232,0.1)] space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#C47748]/10 border border-[#C47748]/30 flex items-center justify-center text-[#C47748]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-[#F4F0E8]">Hosting &amp; Maintenance</h3>
              <p className="font-sans text-sm text-[#AAA69F] leading-relaxed">
                1 year of high-speed cloud hosting included free with every build, plus ongoing updates, security audits, and dedicated support.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 6. FOUNDERS PREVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-[rgba(244,240,232,0.1)]">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono text-[#C47748] uppercase tracking-wider">THE PARTNERS</span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F4F0E8] tracking-tight">
              Meet Huzaif &amp; Muhammad
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-mono text-[#F4F0E8] hover:text-[#C47748] transition-colors cursor-pointer group"
          >
            <span>ABOUT OUR STUDIO</span>
            <ArrowRight className="w-4 h-4 text-[#C47748] transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FOUNDERS.map((founder) => (
            <div 
              key={founder.name}
              className="p-8 rounded-2xl bg-[#20201D] border border-[rgba(244,240,232,0.12)] space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-[#C47748]/40 bg-[#171715]">
                    <img 
                      src={founder.avatarUrl} 
                      alt={founder.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-[#F4F0E8]">{founder.name}</h3>
                    <p className="text-xs font-mono text-[#C47748]">{founder.role}</p>
                  </div>
                </div>
                <p className="font-sans text-sm text-[#AAA69F] leading-relaxed">
                  {founder.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-[rgba(244,240,232,0.08)] flex flex-wrap gap-2">
                {founder.focusAreas.map((area, i) => (
                  <span key={`${founder.name}-focus-${i}`} className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#171715] text-[#AAA69F] border border-[rgba(244,240,232,0.08)]">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CLIENT REVIEWS */}
      {displayReviews.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-[rgba(244,240,232,0.1)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono text-[#C47748] uppercase tracking-widest">&bull; CLIENT TESTIMONIALS &bull;</span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F4F0E8] tracking-tight">Kind words from our clients</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {displayReviews.map((rev, revIdx) => (
              <div key={`${rev.id}-${revIdx}`} className="p-8 rounded-2xl bg-[#20201D] border border-[rgba(244,240,232,0.1)] space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-[#C47748]">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={`${rev.id}-star-${i}`} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif text-xl sm:text-2xl text-[#F4F0E8] leading-relaxed">
                    &ldquo;{rev.content}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(244,240,232,0.08)] flex items-center justify-between">
                  <div>
                    <h4 className="font-sans font-semibold text-sm text-[#F4F0E8]">{rev.author}</h4>
                    <p className="text-xs text-[#AAA69F]">{rev.company} &bull; {rev.projectType}</p>
                  </div>
                  {rev.verified && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C47748]/10 text-[#C47748]">
                      Verified Client
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. CALL TO ACTION BANNER */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto">
        <div className="rounded-3xl border border-[#C47748]/30 bg-gradient-to-br from-[#20201D] to-[#171715] p-8 sm:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C47748]/10 blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs font-mono text-[#C47748] uppercase tracking-widest">START A PROJECT</span>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#F4F0E8] tracking-tight">
              Have an idea worth building?
            </h2>
            <p className="font-sans text-base text-[#AAA69F] leading-relaxed">
              Let&apos;s talk about your goals, timeline, and scope. Guaranteed 24-hour response with transparent pricing and free 1-year cloud hosting.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-4 rounded-xl text-sm font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-all shadow-lg flex items-center gap-2 cursor-pointer group"
              >
                <span>Request Project Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="https://wa.me/923278280873?text=Hello%20Vayrox%20Development,%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-xl text-sm font-semibold border border-[rgba(244,240,232,0.2)] bg-[#171715] text-[#F4F0E8] hover:bg-[#20201D] transition-all"
              >
                WhatsApp Direct (+92 327 8280873)
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
