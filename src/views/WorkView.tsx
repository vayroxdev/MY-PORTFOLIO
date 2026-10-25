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
  ArrowRight, 
  ExternalLink, 
  Check, 
  ArrowUpRight,
  Sparkles,
  Globe,
  Building2,
  Layers
} from 'lucide-react';

interface WorkViewProps {
  onNavigate: (page: NavPage) => void;
}

export const WorkView: React.FC<WorkViewProps> = ({ onNavigate }) => {
  const [selectedStrength, setSelectedStrength] = useState<string>('all');

  const filteredProjects = selectedStrength === 'all'
    ? MY_WEBSITES_AND_PROJECTS
    : MY_WEBSITES_AND_PROJECTS.filter(p => p.strengthId === selectedStrength);

  return (
    <div className="w-full pb-24 bg-[#171715] text-[#F4F0E8] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'Selected Work & Case Studies', page: 'work' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-20 space-y-16">
        
        {/* Editorial Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-mono font-medium tracking-wide border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#AAA69F]">
            <span className="w-2 h-2 rounded-full bg-[#C47748]" />
            <span>Selected Projects &bull; Independent Studio Portfolio</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl text-[#F4F0E8] tracking-tight leading-[1.05]">
            Work built for real businesses.
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#AAA69F] leading-relaxed max-w-2xl font-normal">
            Every project has its own character, audience, and commercial mandate. Here are client and concept platforms engineered by Huzaif &amp; Muhammad demonstrating our technical range — from corporate clarity to sensory dining and interactive 360° e-commerce.
          </p>
        </div>

        {/* Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[rgba(244,240,232,0.1)]">
          <span className="text-xs font-mono text-[#AAA69F] uppercase tracking-wider mr-2">
            Filter:
          </span>
          <button
            type="button"
            onClick={() => setSelectedStrength('all')}
            className={`px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              selectedStrength === 'all'
                ? 'bg-[#C47748] text-white font-semibold'
                : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D] border border-[rgba(244,240,232,0.1)]'
            }`}
          >
            All Projects ({MY_WEBSITES_AND_PROJECTS.length})
          </button>
          {PORTFOLIO_STRENGTHS.map((strength) => (
            <button
              key={strength.id}
              type="button"
              onClick={() => setSelectedStrength(strength.id)}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                selectedStrength === strength.id
                  ? 'bg-[#C47748] text-white font-semibold'
                  : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D] border border-[rgba(244,240,232,0.1)]'
              }`}
            >
              {strength.title}
            </button>
          ))}
        </div>

        {/* Large Editorial Project Showcase */}
        <div className="space-y-16">
          {filteredProjects.map((project: WebsiteProject) => (
            <article
              key={project.id}
              className="rounded-3xl border border-[rgba(244,240,232,0.14)] bg-[#20201D] overflow-hidden transition-all duration-300 hover:border-[#C47748]/50 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6 p-8 sm:p-12 space-y-6">
                <div className="flex items-center gap-3 flex-wrap">
                  {project.projectType && project.projectType !== 'Client' && (
                    <span className="text-xs font-mono uppercase tracking-widest text-amber-300 border border-amber-500/40 bg-amber-500/10 px-3 py-1 rounded font-semibold">
                      {project.projectType}
                    </span>
                  )}
                  <span className="text-xs font-mono uppercase tracking-widest text-[#C47748] bg-[#C47748]/10 px-3 py-1 rounded">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-[#AAA69F]">
                    {project.turnaround}
                  </span>
                </div>

                <h2 className="font-serif text-4xl sm:text-5xl text-[#F4F0E8] tracking-tight">
                  {project.name}
                </h2>

                <p className="font-sans text-base text-[#AAA69F] leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#F4F0E8] block">
                    Key Highlights:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-[#AAA69F]">
                    {project.highlights.map((h, i) => (
                      <div key={`${project.id}-hl-${i}`} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C47748] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-lg text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-all flex items-center gap-2 shadow-md"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-3 rounded-lg text-xs font-semibold border border-[rgba(244,240,232,0.2)] bg-[#171715] text-[#F4F0E8] hover:bg-[#242320] transition-all cursor-pointer"
                  >
                    Request Similar Build
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 aspect-[16/10] relative overflow-hidden bg-[#171715] border-t lg:border-t-0 lg:border-l border-[rgba(244,240,232,0.1)]">
                <img 
                  src={project.imageUrl} 
                  alt={project.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 filter contrast-[105%]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#20201D] via-transparent to-transparent opacity-40 lg:hidden" />
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-10 rounded-3xl border border-[#C47748]/30 bg-[#20201D] text-center space-y-6">
          <span className="text-xs font-mono text-[#C47748] uppercase tracking-widest">&bull; CUSTOM ARCHITECTURE &bull;</span>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#F4F0E8]">Ready to build something distinctive?</h3>
          <p className="font-sans text-sm text-[#AAA69F] max-w-xl mx-auto leading-relaxed">
            Every website includes your private inquiry admin dashboard, 1 year of free managed cloud hosting, and direct developer communication.
          </p>
          <button
            type="button"
            onClick={() => {
              onNavigate('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-all inline-flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
