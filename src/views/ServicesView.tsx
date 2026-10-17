import React from 'react';
import { NavPage, PlanItem } from '../types';
import { PackagePicker } from '../components/PackagePicker';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ALL_UNIFIED_PLANS } from '../data/studioData';
import { ShieldCheck, Check } from 'lucide-react';

interface ServicesViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  onSelectPlanAndNavigate: (plan: string, addons: string[]) => void;
  plans?: PlanItem[];
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  onSelectPlanAndNavigate,
  plans = ALL_UNIFIED_PLANS
}) => {
  return (
    <div className="w-full pb-20 bg-[#171715] text-[#F4F0E8] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'Services & Pricing', page: 'services' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[rgba(196,119,72,0.3)] bg-[#20201D] text-[#C47748]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C47748]" />
            <span>Studio Packages &bull; Transparent Rates</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#F4F0E8] tracking-tight leading-tight">
            Clear deliverables. Honest timelines.
          </h1>

          <p className="text-sm sm:text-base text-[#AAA69F] leading-relaxed max-w-2xl font-normal">
            Every web platform includes your private inquiry admin control panel, 1 full year of managed cloud edge hosting, and automated SSL security. No hidden monthly software licenses or unexpected setup fees.
          </p>
        </div>

        {/* Unified Package Picker */}
        <PackagePicker
          isDark={true}
          onSelectPlanAndNavigate={onSelectPlanAndNavigate}
          plans={plans}
        />

        {/* Guaranteed Studio Standards */}
        <div className="rounded-xl p-6 sm:p-8 border border-[rgba(244,240,232,0.12)] bg-[#20201D]">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8] mb-6 flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#C47748]" />
            Studio Standards on Every Build
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#F4F0E8]">
                <Check className="w-4 h-4 text-[#C47748] shrink-0" />
                1 Year Free Hosting &amp; SSL
              </div>
              <p className="text-xs text-[#AAA69F] leading-relaxed">
                Managed cloud edge deployment with automatic HTTPS certificate renewal.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#F4F0E8]">
                <Check className="w-4 h-4 text-[#C47748] shrink-0" />
                Direct Developer Line
              </div>
              <p className="text-xs text-[#AAA69F] leading-relaxed">
                Zero junior intermediaries. You communicate directly with Huzaif and Muhammad.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#F4F0E8]">
                <Check className="w-4 h-4 text-[#C47748] shrink-0" />
                Private Admin Dashboard
              </div>
              <p className="text-xs text-[#AAA69F] leading-relaxed">
                Track customer inquiries, status updates, and download your leads anytime.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#F4F0E8]">
                <Check className="w-4 h-4 text-[#C47748] shrink-0" />
                Sub-Second Speed Target
              </div>
              <p className="text-xs text-[#AAA69F] leading-relaxed">
                Optimized asset pipelines with zero template bloat for ultra-fast mobile loading.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
