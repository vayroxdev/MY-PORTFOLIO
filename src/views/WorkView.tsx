import React, { useState } from 'react';
import { NavPage } from '../types';
import { 
  STUDIO_INFO, 
  MY_WEBSITES_AND_PROJECTS, 
  PORTFOLIO_STRENGTHS, 
  TAILORED_PHILOSOPHY,
  WebsiteProject 
} from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  Sparkles, 
  ArrowRight, 
  Layers, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck,
  Globe,
  Building2,
  Check,
  ArrowUpRight,
  Filter
} from 'lucide-react';

interface WorkViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
}

export const WorkView: React.FC<WorkViewProps> = ({ onNavigate, isDark }) => {
  const [selectedStrength, setSelectedStrength] = useState<string>('all');

  const filteredProjects = selectedStrength === 'all'
    ? MY_WEBSITES_AND_PROJECTS
    : MY_WEBSITES_AND_PROJECTS.filter(p => p.strengthId === selectedStrength);

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Portfolio & Strengths', page: 'work' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-10">
        {/* Header: Clear Purpose-Driven Positioning */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20 shadow-xs">
            <Globe className="w-3.5 h-3.5" />
            Tailored Web Development Portfolio
          </span>
          <h1 className={`font-display text-3xl sm:text-5xl font-black tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Websites Tailored to Each Business
          </h1>
          <p className={`text-xs sm:text-base leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Vayrox is a modern web-development studio that creates websites tailored to each business rather than using the same style for everyone. We choose the design and features based on the business, its audience, goals, and brand. We do not force every website to be 3D or overly animated.
          </p>
        </div>

        {/* 3 Portfolio Strengths Cards Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {PORTFOLIO_STRENGTHS.map((strength) => (
            <div
              key={strength.id}
              onClick={() => setSelectedStrength(selectedStrength === strength.id ? 'all' : strength.id)}
              className={`rounded-2xl p-5 border text-left cursor-pointer transition-all duration-300 ${
                selectedStrength === strength.id
                  ? 'ring-2 ring-cyan-500 border-cyan-500/60 bg-cyan-500/5 shadow-lg'
                  : isDark
                    ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 hover:border-blue-300 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-500 dark:text-cyan-400 border border-blue-500/20">
                  {strength.number} • {strength.badge}
                </span>
                <span className="text-[11px] font-mono text-cyan-500">
                  {selectedStrength === strength.id ? 'Showing' : 'Filter by'}
                </span>
              </div>

              <h2 className={`font-display text-base font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {strength.title}
              </h2>

              <p className="text-xs text-cyan-500 dark:text-cyan-400 font-medium mt-0.5 mb-2">
                {strength.tagline}
              </p>

              <p className={`text-xs leading-relaxed ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                {strength.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Philosophy Callout Bar */}
        <div className={`rounded-2xl p-4 sm:p-5 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
          isDark ? 'bg-slate-950/80 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}>
          <div className="flex items-start gap-2.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
            <p className="text-xs sm:text-sm leading-relaxed">
              <strong>Our Commitment:</strong> Some businesses need a professional and straightforward website, while others benefit from immersive animations, 3D, or highly creative designs. We never force unnecessary effects when simplicity and clarity convert better.
            </p>
          </div>

          {selectedStrength !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedStrength('all')}
              className="text-xs font-mono font-semibold text-cyan-500 hover:underline shrink-0"
            >
              Reset Filter (Show All 3)
            </button>
          )}
        </div>

        {/* Big Visual Project Cards */}
        <div className="space-y-8 sm:space-y-12">
          {filteredProjects.map((project: WebsiteProject) => (
            <div
              key={project.id}
              className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                isDark
                  ? 'bg-gradient-to-b from-[#0B1328]/95 to-[#070C1B] border-slate-800 hover:border-cyan-500/50 shadow-xl ring-1 ring-white/5'
                  : 'bg-white border-slate-200 hover:border-blue-400 shadow-xl'
              }`}
            >
              {/* Browser Window Frame Header */}
              <div className={`px-4 sm:px-6 py-3 border-b flex items-center justify-between gap-3 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-100/90 border-slate-200'
              }`}>
                {/* Traffic dots + Title */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50" />
                    <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50" />
                  </div>
                  <span className={`text-xs font-semibold hidden sm:inline ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {project.name}
                  </span>
                </div>

                {/* Simulated URL Bar */}
                <div className="flex-1 max-w-md mx-2">
                  <div className={`px-3 py-1 rounded-lg text-xs font-mono truncate flex items-center gap-2 border ${
                    isDark 
                      ? 'bg-slate-950/80 border-slate-800 text-cyan-400' 
                      : 'bg-white border-slate-300 text-blue-600 shadow-xs'
                  }`}>
                    <Globe className="w-3 h-3 shrink-0 opacity-70" />
                    <span className="truncate">{project.url}</span>
                  </div>
                </div>

                {/* Live Site Badge & External Link */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-display font-bold text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-500 dark:text-cyan-400 border border-cyan-500/30 transition-all cursor-pointer shadow-xs shrink-0 group"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Main Card Content: Big Landing Page Image + Details */}
              <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                {/* Left: Big Landing Page Image Viewport */}
                <div className="lg:col-span-7 relative group">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl transition-transform duration-300 group-hover:scale-[1.01] cursor-pointer"
                  >
                    <img
                      src={project.imageUrl}
                      alt={`${project.name} landing page preview`}
                      className="w-full h-auto object-cover aspect-video"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    
                    {/* Hover Overlay with Live Button */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <span className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white flex items-center gap-2 shadow-lg">
                        <span>Open {project.name} in New Tab</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </a>
                </div>

                {/* Right: Project Name, Details, Strength & Design Rationale */}
                <div className="lg:col-span-5 space-y-4 text-left">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20">
                        {project.badge}
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {project.turnaround}
                      </span>
                    </div>

                    <h2 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                      {project.name}
                    </h2>
                    
                    <p className="text-xs font-semibold text-cyan-500 dark:text-cyan-400 mt-1">
                      {project.headline}
                    </p>
                  </div>

                  {/* Strength Summary */}
                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Why this design was chosen for this business */}
                  <div className={`p-3 rounded-xl text-xs leading-relaxed border ${
                    isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}>
                    <strong className="text-cyan-500 dark:text-cyan-400 font-bold block mb-1">
                      Why We Chose This Design:
                    </strong>
                    {project.whyThisDesign}
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-1.5 pt-1">
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-mono text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">
                      Tech Architecture
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className={`text-[10px] px-2.5 py-1 rounded-lg font-mono font-medium border ${
                            isDark
                              ? 'bg-slate-900 border-slate-800 text-slate-300'
                              : 'bg-slate-100 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct Action Buttons */}
                  <div className="pt-3 flex items-center gap-3">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md shadow-blue-600/30 flex items-center gap-2 cursor-pointer transition-all"
                    >
                      <span>Explore Live Website</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className={`px-4 py-2.5 rounded-xl font-display font-semibold text-xs border transition-colors cursor-pointer ${
                        isDark 
                          ? 'border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200' 
                          : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800 shadow-xs'
                      }`}
                    >
                      Build Similar Site
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Project Call to Action */}
        <div
          className={`rounded-3xl p-6 sm:p-10 border text-center space-y-4 max-w-3xl mx-auto ${
            isDark
              ? 'bg-gradient-to-b from-[#0B1530] to-[#070B16] border-cyan-500/20 shadow-xl'
              : 'bg-gradient-to-b from-blue-50 via-white to-slate-50 border-slate-300 shadow-lg'
          }`}
        >
          <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h2 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Need a Website Tailored to Your Brand?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
              Whether you need straightforward business clarity, creative thematic branding, or advanced interactive 3D elements, we architect the exact solution your business needs. Includes 1 full year free fast cloud hosting and SSL.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
            <a
              href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20saw%20your%20websites%20(Irfan%20Construction,%20Spicy%20Corner,%20AM%20Wear)%20and%20I%20want%20to%20build%20a%20website%20with%20Vayrox%20Development."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-display font-bold text-xs sm:text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>💬 Chat on WhatsApp with Founders</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>Get Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
