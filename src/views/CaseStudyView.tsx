import React from 'react';
import { NavPage } from '../types';
import { MY_WEBSITES_AND_PROJECTS, WebsiteProject } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  ArrowRight, 
  ArrowLeft, 
  ArrowUpRight, 
  Check, 
  ShieldCheck, 
  Clock, 
  Cpu, 
  Layers, 
  Sparkles, 
  Globe 
} from 'lucide-react';

interface CaseStudyViewProps {
  projectId: string;
  onNavigate: (page: NavPage) => void;
  onSelectProject?: (projectId: string) => void;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({
  projectId,
  onNavigate,
  onSelectProject
}) => {
  const project = MY_WEBSITES_AND_PROJECTS.find(
    (p) => p.id === projectId || p.name.toLowerCase().includes(projectId.toLowerCase())
  ) || MY_WEBSITES_AND_PROJECTS[0];

  const currentIndex = MY_WEBSITES_AND_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = MY_WEBSITES_AND_PROJECTS[(currentIndex + 1) % MY_WEBSITES_AND_PROJECTS.length];
  const prevProject = MY_WEBSITES_AND_PROJECTS[(currentIndex - 1 + MY_WEBSITES_AND_PROJECTS.length) % MY_WEBSITES_AND_PROJECTS.length];

  return (
    <div className="w-full pb-24 bg-[#10100F] text-[#EAE4DA] min-h-screen selection:bg-[#C66A3B]/30 selection:text-[#EAE4DA]">
      <Breadcrumbs
        items={[
          { name: 'Selected Work', page: 'work' },
          { name: project.name, page: 'work' }
        ]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16 space-y-16">
        {/* Navigation back */}
        <div className="flex items-center justify-between border-b border-[rgba(234,228,218,0.1)] pb-6">
          <button
            type="button"
            onClick={() => {
              onNavigate('work');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-mono text-[#A59C90] hover:text-[#C66A3B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </button>

          <div className="flex items-center gap-4 text-xs font-mono text-[#A59C90]">
            <span>Case Study 0{currentIndex + 1} / 0{MY_WEBSITES_AND_PROJECTS.length}</span>
          </div>
        </div>

        {/* Hero Headline & Metadata */}
        <div className="space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[#C66A3B]/30 bg-[#1C1A17] text-[#C66A3B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3B]" />
            <span>{project.category}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#EAE4DA] tracking-tight leading-[1.05]">
            {project.title}
          </h1>

          <p className="font-sans text-base sm:text-xl text-[#A59C90] leading-relaxed max-w-3xl font-normal">
            {project.headline}
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[rgba(234,228,218,0.1)]">
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#A59C90] uppercase tracking-wider block">Turnaround</span>
              <span className="text-sm font-semibold text-[#EAE4DA]">{project.turnaround}</span>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#A59C90] uppercase tracking-wider block">Discipline</span>
              <span className="text-sm font-semibold text-[#EAE4DA]">{project.badge}</span>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#A59C90] uppercase tracking-wider block">Engineering</span>
              <span className="text-sm font-semibold text-[#EAE4DA]">Huzaif &amp; Muhammad</span>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#A59C90] uppercase tracking-wider block">Live Status</span>
              <a 
                href={project.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm font-semibold text-[#C66A3B] hover:underline inline-flex items-center gap-1"
              >
                <span>Verified Online</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Project Visual Showcase */}
        <div className="rounded-3xl border border-[rgba(234,228,218,0.14)] bg-[#151412] overflow-hidden shadow-2xl relative">
          <img
            src={project.imageUrl}
            alt={project.name}
            className="w-full h-auto aspect-[16/10] sm:aspect-[16/9] object-cover object-top filter contrast-[105%]"
          />
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#C66A3B] hover:bg-[#A94E26] text-white transition-all shadow-xl inline-flex items-center gap-2 backdrop-blur-sm"
            >
              <span>Explore Live Platform</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Deep Dive Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Story Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* The Purpose & Context */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C66A3B] block">
                01 &bull; Studio Context &amp; Purpose
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#EAE4DA]">
                Engineered around business objectives, not template convenience.
              </h2>
              <p className="font-sans text-base text-[#A59C90] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Why This Design */}
            <div className="p-8 rounded-2xl border border-[rgba(234,228,218,0.12)] bg-[#1C1A17] space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C66A3B] block">
                02 &bull; The Architectural Rationale
              </span>
              <h3 className="font-serif text-2xl text-[#EAE4DA]">
                Why we made these specific visual &amp; structural decisions:
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#A59C90] leading-relaxed">
                {project.whyThisDesign}
              </p>
            </div>

            {/* Key Deliverables Delivered */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C66A3B] block">
                03 &bull; Core Capabilities Implemented
              </span>
              <div className="space-y-3">
                {project.features.map((feat, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start gap-3 p-4 rounded-xl border border-[rgba(234,228,218,0.08)] bg-[#151412]"
                  >
                    <Check className="w-4 h-4 text-[#C66A3B] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#EAE4DA] leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Specifications */}
          <div className="lg:col-span-5 space-y-8">
            {/* Tech Stack */}
            <div className="p-6 sm:p-8 rounded-2xl border border-[rgba(234,228,218,0.12)] bg-[#1C1A17] space-y-4">
              <h3 className="font-serif text-xl text-[#EAE4DA] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#C66A3B]" />
                Technical Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-[#10100F] text-[#A59C90] border border-[rgba(234,228,218,0.1)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Standards Guarantee */}
            <div className="p-6 sm:p-8 rounded-2xl border border-[#C66A3B]/30 bg-[#1C1A17] space-y-4">
              <h3 className="font-serif text-xl text-[#EAE4DA] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C66A3B]" />
                Standard on This Build
              </h3>
              <ul className="space-y-2 text-xs font-mono text-[#A59C90]">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#C66A3B]" />
                  <span>1 Full Year Cloud Edge Hosting</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#C66A3B]" />
                  <span>Automated TLS 1.3 SSL Security</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#C66A3B]" />
                  <span>Custom Inquiries Admin Panel</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#C66A3B]" />
                  <span>Direct WhatsApp Line with Founders</span>
                </li>
              </ul>
            </div>

            {/* Request Similar Build CTA */}
            <div className="p-6 sm:p-8 rounded-2xl border border-[rgba(234,228,218,0.12)] bg-[#151412] text-center space-y-4">
              <h4 className="font-serif text-2xl text-[#EAE4DA]">Want a similar custom build?</h4>
              <p className="text-xs text-[#A59C90] leading-relaxed">
                Tell Huzaif and Muhammad about your commercial requirements. We provide fixed pricing, clear deliverables, and zero junior intermediaries.
              </p>
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3 rounded-xl text-xs font-semibold bg-[#C66A3B] hover:bg-[#A94E26] text-white transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Scope &amp; Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Next / Previous Project Navigation */}
        <div className="pt-12 border-t border-[rgba(234,228,218,0.1)] grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button
            type="button"
            onClick={() => {
              if (onSelectProject) onSelectProject(prevProject.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="p-6 rounded-2xl border border-[rgba(234,228,218,0.12)] bg-[#1C1A17] text-left hover:border-[#C66A3B]/50 transition-all cursor-pointer group"
          >
            <span className="text-[11px] font-mono text-[#A59C90] uppercase tracking-wider block mb-1">
              &larr; Previous Case Study
            </span>
            <span className="font-serif text-xl sm:text-2xl text-[#EAE4DA] group-hover:text-[#C66A3B] transition-colors block">
              {prevProject.name}
            </span>
            <span className="text-xs text-[#A59C90] mt-1 block font-mono">
              {prevProject.category}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onSelectProject) onSelectProject(nextProject.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="p-6 rounded-2xl border border-[rgba(234,228,218,0.12)] bg-[#1C1A17] text-right hover:border-[#C66A3B]/50 transition-all cursor-pointer group"
          >
            <span className="text-[11px] font-mono text-[#A59C90] uppercase tracking-wider block mb-1">
              Next Case Study &rarr;
            </span>
            <span className="font-serif text-xl sm:text-2xl text-[#EAE4DA] group-hover:text-[#C66A3B] transition-colors block">
              {nextProject.name}
            </span>
            <span className="text-xs text-[#A59C90] mt-1 block font-mono">
              {nextProject.category}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
