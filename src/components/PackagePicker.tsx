import React, { useState } from 'react';
import { ALL_UNIFIED_PLANS, SERVICE_ADDONS, STUDIO_INFO } from '../data/studioData';
import { PlanItem, ServiceAddon } from '../types';
import { 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  Gift, 
  Server, 
  Workflow, 
  Globe, 
  Tag, 
  MessageSquare,
  Wrench
} from 'lucide-react';

interface PackagePickerProps {
  isDark: boolean;
  onSelectPlanAndNavigate: (planName: string, addons: string[]) => void;
  plans?: PlanItem[];
  preselectedPlan?: string;
  preselectedAddons?: string[];
  initialCategory?: 'all' | 'web' | 'n8n';
}

export const PackagePicker: React.FC<PackagePickerProps> = ({
  isDark,
  onSelectPlanAndNavigate,
  plans = ALL_UNIFIED_PLANS,
  preselectedPlan = 'plus',
  preselectedAddons = ['seo-architecture', 'managed-cloud-hosting'],
  initialCategory = 'all'
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(preselectedPlan);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'n8n'>(initialCategory);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(preselectedAddons);
  const [customAutomationIdea, setCustomAutomationIdea] = useState('');

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentPlan = plans.find((p) => p.id === selectedPlanId) || plans[0] || ALL_UNIFIED_PLANS[0];

  const filteredPlans = plans.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const handleRequestScope = () => {
    const addonTitles = selectedAddonIds
      .map((id) => SERVICE_ADDONS.find((a) => a.id === id)?.title)
      .filter((title): title is string => !!title);

    onSelectPlanAndNavigate(currentPlan.name, addonTitles);
  };

  const handleCustomAutomationWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Huzaif and Muhammad! I want to request a custom n8n / web automation with Vayrox Development (Under ₨50,000 / $180 max cap).\n\nMy Requirements:\n${customAutomationIdea || 'Custom workflow integration'}\n\nPlease let me know the scope and timeline!`
    );
    window.open(`https://wa.me/923278280873?text=${text}`, '_blank');
  };

  return (
    <div className="w-full space-y-8">
      {/* 1 Year Free Cloud Hosting Callout Banner */}
      <div className={`rounded-2xl p-4 sm:p-5 border transition-all flex flex-col md:flex-row items-center justify-between gap-4 ${
        isDark 
          ? 'bg-gradient-to-r from-emerald-950/40 via-cyan-950/30 to-blue-950/40 border-emerald-500/30' 
          : 'bg-gradient-to-r from-emerald-50 via-cyan-50 to-blue-50 border-emerald-300 shadow-sm'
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
              Zero hidden server fees. Every web platform and n8n AI webhook package comes with 12 months of high-speed managed cloud edge hosting and automated SSL certificate security.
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
        </div>
      </div>

      {/* Plan Category Filter Buttons */}
      <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
              : isDark
              ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          All Plans ({plans.length})
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory('web')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'web'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
              : isDark
              ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          Web Applications + Admin Panels ({plans.filter(p => p.category === 'web').length})
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory('n8n')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'n8n'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : isDark
              ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          <Workflow className="w-3.5 h-3.5" />
          n8n AI Agents &amp; Automations ({plans.filter(p => p.category === 'n8n').length})
        </button>
      </div>

      {/* UNIFIED PLANS GRID (2 PLANS PER ROW ON MOBILE, RESPONSIVE ON DESKTOP) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4 md:gap-5">
        {filteredPlans.map((tier) => {
          const isSelected = selectedPlanId === tier.id;
          const isN8N = tier.category === 'n8n';

          return (
            <div
              key={tier.id}
              onClick={() => setSelectedPlanId(tier.id)}
              className={`relative cursor-pointer rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 transition-all duration-300 border flex flex-col justify-between h-full ${
                isSelected
                  ? 'border-blue-600 bg-blue-600/5 ring-2 ring-blue-500 shadow-lg shadow-blue-500/10 -translate-y-1'
                  : isDark
                  ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
              }`}
            >
              {/* Optional Badge */}
              {tier.badge && (
                <div className="absolute -top-2.5 sm:-top-3 right-2 sm:right-4 z-10">
                  <span className="px-1.5 sm:px-2.5 py-0.5 rounded-full text-[8px] sm:text-[10px] font-bold tracking-wide uppercase bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/30 flex items-center gap-0.5 sm:gap-1">
                    <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    <span className="truncate max-w-[85px] sm:max-w-none">{tier.badge}</span>
                  </span>
                </div>
              )}

              <div>
                {/* Category indicator pill */}
                <div className="mb-1.5 sm:mb-2">
                  <span className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-wider ${
                    isN8N 
                      ? 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20' 
                      : 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20'
                  }`}>
                    {isN8N ? <Workflow className="w-2 h-2 sm:w-2.5 sm:h-2.5" /> : <Globe className="w-2 h-2 sm:w-2.5 sm:h-2.5" />}
                    <span>{isN8N ? 'n8n Automation' : 'Web Application'}</span>
                  </span>
                </div>

                {/* Plan Header */}
                <div className="flex items-start justify-between gap-1 sm:gap-2 mb-1.5 sm:mb-2">
                  <h3 className="font-display text-xs sm:text-base md:text-lg font-extrabold tracking-tight leading-snug line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem]">
                    {tier.name}
                  </h3>
                  <div
                    className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center border transition-colors shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-cyan-500 border-cyan-500 text-white'
                        : 'border-slate-400/40 text-transparent'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                  </div>
                </div>

                {/* Price Display with Strikethrough Pakistani Market Price & Discount */}
                <div className="mb-2 sm:mb-3">
                  {/* Strikethrough Original Price (Advertising cut-middle) */}
                  {tier.originalPricePKR && (
                    <div className="flex items-center gap-1 sm:gap-2 mb-0.5 flex-wrap">
                      <span className="line-through text-slate-400 font-semibold text-[9px] sm:text-xs md:text-sm">
                        {tier.originalPricePKR} {tier.originalPriceUSD ? `(${tier.originalPriceUSD})` : ''}
                      </span>
                      {isN8N ? (
                        <span className="px-1 py-0.2 rounded text-[8px] sm:text-[9px] font-extrabold bg-rose-500/10 text-rose-500 border border-rose-500/20">
                          {tier.discountPercent || 30}% OFF
                        </span>
                      ) : (
                        <span className="px-1 py-0.2 rounded text-[8px] sm:text-[9px] font-extrabold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          Save
                        </span>
                      )}
                    </div>
                  )}

                  {/* Main Price */}
                  <div className="flex items-baseline gap-1 sm:gap-1.5 flex-wrap">
                    <span className="font-display text-base sm:text-xl md:text-2xl font-black text-cyan-500 dark:text-cyan-400">
                      {tier.pricePKR}
                    </span>
                    {tier.priceUSD && (
                      <span className="text-[9px] sm:text-xs font-semibold text-slate-400">
                        / {tier.priceUSD}
                      </span>
                    )}
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-[9px] sm:text-xs font-semibold text-cyan-500 uppercase tracking-wider mb-1.5 sm:mb-2 line-clamp-1">
                  {tier.tagline}
                </p>

                {/* Description */}
                <p
                  className={`text-[9px] sm:text-xs leading-snug sm:leading-relaxed mb-2 sm:mb-3 line-clamp-2 sm:line-clamp-3 ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {tier.description}
                </p>

                {/* Turnaround Badge */}
                <div className={`p-1.5 sm:p-2 rounded-lg mb-2 sm:mb-3 text-[9px] sm:text-xs flex items-center gap-1 sm:gap-1.5 ${
                  isDark ? 'bg-slate-800/60 text-slate-300' : 'bg-slate-100 text-slate-700'
                }`}>
                  <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-500 shrink-0" />
                  <span className="truncate">Turnaround: <strong className="font-semibold">{tier.turnaround}</strong></span>
                </div>

                {/* Tools Attached Chips for n8n plans */}
                {tier.toolsAttached && tier.toolsAttached.length > 0 && (
                  <div className="mb-2 sm:mb-3">
                    <span className="text-[8px] sm:text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1 flex items-center gap-1">
                      <Wrench className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-indigo-400" /> Attached Tools
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {tier.toolsAttached.slice(0, 2).map((tool, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 truncate max-w-[120px]"
                        >
                          {tool}
                        </span>
                      ))}
                      {tier.toolsAttached.length > 2 && (
                        <span className="text-[8px] sm:text-[9px] px-1 py-0.5 rounded text-slate-400">
                          +{tier.toolsAttached.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Features List */}
                <div className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-0.5">
                    Capabilities
                  </span>
                  {tier.features.slice(0, 4).map((feat, i) => {
                    const isFreePerk = feat.startsWith('FREE 1 Year');
                    return (
                      <div
                        key={i}
                        className={`flex items-start gap-1 sm:gap-1.5 text-[9px] sm:text-xs ${
                          isFreePerk
                            ? 'font-bold p-1 rounded border border-emerald-500/30 bg-emerald-500/10'
                            : ''
                        }`}
                      >
                        <Check className={`w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0 mt-0.5 ${isFreePerk ? 'text-emerald-500 stroke-[3]' : 'text-blue-500'}`} />
                        <span className={`line-clamp-2 ${isFreePerk ? 'text-emerald-600 dark:text-emerald-400' : isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          {feat}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selection Button: Clear Verb + Outcome */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlanId(tier.id);
                }}
                className={`w-full py-1.5 sm:py-2.5 px-2 sm:px-4 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer mt-auto ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                <span>{isSelected ? 'Active Selection ✓' : 'Select This Plan'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom Automation / Web Scope Request Box (Under ₨50,000 / $180 Max Range) */}
      <div className={`rounded-2xl p-6 sm:p-8 border ${
        isDark ? 'bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 border-indigo-500/30' : 'bg-gradient-to-r from-indigo-50/50 via-white to-blue-50/50 border-indigo-200 shadow-md'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-600 text-white">
                Bespoke Scoping
              </span>
              <span className="text-xs font-bold text-indigo-500 dark:text-indigo-400">
                Max Price Range: Up to ₨50,000 / $180
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              Need a Custom Automation or Tailor-Made Integration?
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Have a unique workflow, custom database trigger, multi-app connector, or specialized AI agent in mind? Tell Huzaif &amp; Muhammad what you want to automate. We will build, test, and host it within your budget.
            </p>
          </div>

          <div className="w-full md:w-auto shrink-0 flex flex-col gap-2">
            <input
              type="text"
              value={customAutomationIdea}
              onChange={(e) => setCustomAutomationIdea(e.target.value)}
              placeholder="e.g. Sync Shopify orders to WhatsApp & Google Sheets..."
              className={`w-full md:w-80 px-3.5 py-2.5 rounded-xl text-xs border ${
                isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            />
            <button
              type="button"
              onClick={handleCustomAutomationWhatsApp}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              Discuss on WhatsApp (Under ₨50k)
            </button>
          </div>
        </div>
      </div>

      {/* Add-on Checkbox Selector */}
      <div className={`rounded-2xl p-6 sm:p-8 border ${
        isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-md'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              Studio Add-Ons &amp; Infrastructure
            </h3>
            <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Select bespoke services to pair with your {currentPlan.name} deliverable for complete digital readiness.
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
              {currentPlan.name} + {selectedAddonIds.length} Studio Add-on{selectedAddonIds.length !== 1 ? 's' : ''}
            </h4>

            <div className="flex items-center gap-3 pt-1">
              {currentPlan.originalPricePKR && (
                <span className="line-through text-slate-400 text-sm font-bold">
                  {currentPlan.originalPricePKR}
                </span>
              )}
              <span className="text-xl font-black text-cyan-500 dark:text-cyan-400">
                {currentPlan.pricePKR} ({currentPlan.priceUSD})
              </span>
              {currentPlan.category === 'n8n' ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500/10 text-rose-500 border border-rose-500/20">
                  30% Discount Applied
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  Direct Developer Rate
                </span>
              )}
            </div>

            {/* Handle Objections Before CTA */}
            <div className="pt-2 space-y-1.5">
              <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Engineered directly by Huzaif &amp; Muhammad. Handcrafted code, private inquiry admin panel, and 12 months of high-speed cloud edge hosting included.
              </p>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold">
                <span className="flex items-center gap-1 text-emerald-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  Free 1-Yr Hosting &amp; SSL Included
                </span>
                <span className="flex items-center gap-1 text-blue-500">
                  <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  No Hidden Invoices
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Check className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  Free Scope Review Before Payment
                </span>
              </div>
            </div>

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

          <div className="shrink-0 flex flex-col items-center lg:items-end gap-1.5">
            <button
              type="button"
              onClick={handleRequestScope}
              className="w-full lg:w-auto px-7 py-3.5 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-105 active:scale-95"
            >
              <span>Get Free {currentPlan.name.split(' ')[0]} Scope &amp; Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-[10px] text-slate-400 font-medium">
              100% Free consultation • Direct WhatsApp reply
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
