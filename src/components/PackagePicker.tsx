import React, { useState } from 'react';
import { PLAN_TIERS, SERVICE_ADDONS } from '../data/studioData';
import { PlanTier, ServiceAddon } from '../types';
import { Check, ArrowRight, ShieldCheck, Sparkles, Clock, Layers, Gift, Globe, Server, CheckCircle2 } from 'lucide-react';

interface PackagePickerProps {
  isDark: boolean;
  onSelectPlanAndNavigate: (planName: string, addons: string[]) => void;
  preselectedPlan?: string;
  preselectedAddons?: string[];
}

export const PackagePicker: React.FC<PackagePickerProps> = ({
  isDark,
  onSelectPlanAndNavigate,
  preselectedPlan = 'plus',
  preselectedAddons = ['seo-architecture', 'managed-cloud-hosting']
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(preselectedPlan);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(preselectedAddons);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentPlan = PLAN_TIERS.find((p) => p.id === selectedPlanId) || PLAN_TIERS[2];

  const handleRequestScope = () => {
    const addonTitles = selectedAddonIds
      .map((id) => SERVICE_ADDONS.find((a) => a.id === id)?.title)
      .filter((title): title is string => !!title);

    onSelectPlanAndNavigate(currentPlan.name, addonTitles);
  };

  return (
    <div className="w-full space-y-8">
      {/* 1 Year Free Cloud Hosting Callout Banner */}
      <div className={`rounded-2xl p-4 sm:p-5 border transition-all flex flex-col md:flex-row items-center justify-between gap-4 ${
        isDark 
          ? 'bg-gradient-to-r from-emerald-950/40 via-cyan-950/30 to-blue-950/40 border-emerald-500/30' 
          : 'bg-gradient-to-r from-emerald-50 via-cyan-50 to-blue-50 border-emerald-300 shadow-md'
      }`}>
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Gift className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display font-extrabold text-sm sm:text-base text-emerald-600 dark:text-emerald-400">
                1 Year Free High-Speed Cloud Hosting &amp; SSL
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-emerald-500 text-slate-950 shadow-sm">
                Included with Any Plan
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Zero hidden setup charges. Every package comes with 12 months of lightning-fast managed cloud hosting and auto-renewing SSL security certificates.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold shrink-0 text-slate-700 dark:text-slate-200">
          <span className="flex items-center gap-1">
            <Server className="w-3.5 h-3.5 text-emerald-500" /> Free 1-Yr Hosting
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" /> Free SSL Security
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500" /> Edge CDN
          </span>
        </div>
      </div>

      {/* 4 Tier Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {PLAN_TIERS.map((tier) => {
          const isSelected = selectedPlanId === tier.id;
          return (
            <div
              key={tier.id}
              onClick={() => setSelectedPlanId(tier.id)}
              className={`relative cursor-pointer rounded-2xl p-6 transition-all duration-300 border flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-600 bg-blue-600/5 ring-2 ring-blue-500 shadow-xl shadow-blue-500/10 -translate-y-1.5'
                  : isDark
                  ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
              }`}
            >
              {/* Optional Badge */}
              {tier.badge && (
                <div className="absolute -top-3 right-6">
                  <span className="px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/30 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {tier.badge}
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">{tier.name}</h3>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                      isSelected
                        ? 'bg-cyan-500 border-cyan-500 text-white'
                        : 'border-slate-400/40 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>

                {/* Price Display */}
                {tier.priceUSD && (
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-display text-2xl sm:text-3xl font-black text-cyan-500">
                      {tier.priceUSD}
                    </span>
                    {tier.pricePKR && (
                      <span className="text-xs font-semibold text-slate-400">
                        / {tier.pricePKR}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-xs font-semibold text-cyan-500 uppercase tracking-wider mb-2">
                  {tier.tagline}
                </p>

                <p
                  className={`text-xs leading-relaxed mb-5 ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {tier.description}
                </p>

                <div className={`p-3 rounded-xl mb-5 text-xs flex items-center gap-2 ${
                  isDark ? 'bg-slate-800/60 text-slate-300' : 'bg-slate-100 text-slate-700'
                }`}>
                  <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Est. Turnaround: <strong className="font-semibold">{tier.turnaround}</strong></span>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 mb-6">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                    Included Capabilities
                  </span>
                  {tier.features.map((feat, i) => {
                    const isFreePerk = feat.startsWith('FREE 1 Year');
                    return (
                      <div
                        key={i}
                        className={`flex items-start gap-2 text-xs ${
                          isFreePerk
                            ? 'font-bold p-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10'
                            : ''
                        }`}
                      >
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isFreePerk ? 'text-emerald-500 stroke-[3]' : 'text-blue-500'}`} />
                        <span className={isFreePerk ? 'text-emerald-600 dark:text-emerald-400' : isDark ? 'text-slate-300' : 'text-slate-700'}>
                          {feat}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlanId(tier.id);
                }}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                {isSelected ? 'Plan Selected' : 'Select Plan'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Add-on Checkbox Selector */}
      <div className={`rounded-2xl p-6 sm:p-8 border ${
        isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-md'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              Studio Add-Ons & Infrastructure
            </h3>
            <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Select bespoke services to pair with your {currentPlan.name} build for complete digital readiness.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4" />
            Zero Locked Contracts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_ADDONS.map((addon) => {
            const isChecked = selectedAddonIds.includes(addon.id);
            return (
              <label
                key={addon.id}
                onClick={() => toggleAddon(addon.id)}
                className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all ${
                  isChecked
                    ? 'border-blue-500 bg-blue-500/5 ring-1 ring-blue-500'
                    : isDark
                    ? 'border-slate-800 bg-slate-800/40 hover:border-slate-700'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-blue-600 text-white'
                      : isDark
                      ? 'border border-slate-600 bg-slate-800'
                      : 'border border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>

                <div>
                  <h4 className="text-sm font-semibold tracking-tight leading-snug">
                    {addon.title}
                  </h4>
                  <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {addon.description}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Dynamic Scope Calculator Summary Banner */}
      <div className={`rounded-2xl p-6 sm:p-8 border bg-gradient-to-r ${
        isDark
          ? 'from-blue-950/50 via-slate-900 to-slate-900 border-blue-900/40'
          : 'from-blue-50 via-white to-slate-50 border-blue-200 shadow-xl'
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-600 text-white">
                Selected Scope
              </span>
              <span className="text-xs text-slate-400">Custom Studio Deliverable</span>
            </div>

            <h4 className="font-display text-2xl font-extrabold tracking-tight">
              {currentPlan.name} Plan + {selectedAddonIds.length} Studio Add-on{selectedAddonIds.length !== 1 ? 's' : ''}
            </h4>

            <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Your project will be engineered directly by Huzaif & Muhammad. Public monetary pricing is custom-scoped per deliverable to guarantee fair value without hidden costs.
            </p>

            {/* List of active addons */}
            {selectedAddonIds.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {selectedAddonIds.map((id) => {
                  const item = SERVICE_ADDONS.find((a) => a.id === id);
                  return item ? (
                    <span
                      key={id}
                      className="text-[11px] px-2.5 py-0.5 rounded-md font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    >
                      +{item.title}
                    </span>
                  ) : null;
                })}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleRequestScope}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-bold text-sm bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2.5 group cursor-pointer"
            >
              Request This Plan
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
