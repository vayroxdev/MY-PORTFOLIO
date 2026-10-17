import React from 'react';
import { NavPage } from '../types';
import { FOUNDERS } from '../data/studioData';
import { FounderCard } from '../components/FounderCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArrowRight } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: NavPage) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const [globalPhotoDisplay, setGlobalPhotoDisplay] = React.useState<'photo' | 'vector' | 'minimal'>('photo');

  return (
    <div className="w-full pb-20 bg-[#171715] text-[#F4F0E8] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'About Founders', page: 'about' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[rgba(196,119,72,0.3)] bg-[#20201D] text-[#C47748]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C47748]" />
            <span>Studio Story &bull; Independent Creators</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#F4F0E8] tracking-tight leading-tight">
            Craft over churn. Clarity over clutter.
          </h1>

          <p className="text-sm sm:text-base text-[#AAA69F] leading-relaxed max-w-2xl font-normal">
            Vayrox Development is run by two partners — Huzaif and Muhammad. We build websites and digital tools for businesses with something worth building. We are not an international conglomerate with dozens of intermediaries; we are two craftsmen who personally design, code, and support every build.
          </p>

          {/* Avatar switch controls */}
          <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#AAA69F]">
            <span>Founder badge style:</span>
            <div className="inline-flex items-center gap-1 p-0.5 rounded border border-[rgba(244,240,232,0.12)] bg-[#20201D]">
              {(['photo', 'vector', 'minimal'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setGlobalPhotoDisplay(mode)}
                  className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer capitalize ${
                    globalPhotoDisplay === mode
                      ? 'bg-[#C47748] text-[#F4F0E8] font-medium'
                      : 'text-[#AAA69F]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Founders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FOUNDERS.map((founder) => (
            <FounderCard 
              key={founder.name} 
              founder={founder} 
              isDark={true} 
              displayMode={globalPhotoDisplay}
              onToggleDisplayMode={setGlobalPhotoDisplay}
            />
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-left pt-4">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-lg text-xs font-semibold bg-[#C47748] hover:bg-[#A15234] text-[#F4F0E8] shadow-xs inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Start a Project with Huzaif &amp; Muhammad</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
