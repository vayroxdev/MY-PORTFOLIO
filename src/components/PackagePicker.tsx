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
      {/* 1 Year Free Cloud Hosting Banner */}
      <div className={`rounded-xl p-5 border flex flex-col md:flex-row items-center justify-between gap-4 ${
        isDark 
          ? 'bg-[#171615] border-[#2B2927]' 
          : 'bg-[#F4F1EA] border-[#E7E3DD]'
      }`}>
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#B96545]/15 text-[#B96545] border border-[#B96545]/30 flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-serif text-lg text-[#191919] dark:text-[#FAF9F6]">
                1 Year Free High-Speed Cloud Edge Hosting &amp; SSL
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wide bg-[#B96545] text-white">
                Included with Any Plan
              </span>
            </div>
            <p className="text-xs text-[#6E6861] dark:text-[#9E978E] mt-0.5">
              Zero hidden server fees. Every web build and n8n AI webhook package comes with 12 months of high-speed managed cloud edge hosting and automated SSL security.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono shrink-0 text-[#6E6861] dark:text-[#9E978E]">
          <span className="flex items-center gap-1">
            <Server className="w-3.5 h-3.5 text-[#B96545]" /> 1-Yr Free Hosting
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B96545]" /> TLS 1.3 SSL
          </span>
        </div>
      </div>

      {/* Plan Category Filter Buttons */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#B96545] text-white font-semibold'
              : isDark
              ? 'text-[#9E978E] hover:text-[#FAF9F6] hover:bg-[#201F1D] border border-[#2B2927]'
              : 'text-[#6E6861] hover:text-[#191919] hover:bg-[#F4F1EA] border border-[#E7E3DD]'
          }`}
        >
          All Packages ({plans.length})
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory('web')}
          className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'web'
              ? 'bg-[#B96545] text-white font-semibold'
              : isDark
              ? 'text-[#9E978E] hover:text-[#FAF9F6] hover:bg-[#201F1D] border border-[#2B2927]'
              : 'text-[#6E6861] hover:text-[#191919] hover:bg-[#F4F1EA] border border-[#E7E3DD]'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          Web Platforms ({plans.filter(p => p.category === 'web').length})
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory('n8n')}
          className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'n8n'
              ? 'bg-[#B96545] text-white font-semibold'
              : isDark
              ? 'text-[#9E978E] hover:text-[#FAF9F6] hover:bg-[#201F1D] border border-[#2B2927]'
              : 'text-[#6E6861] hover:text-[#191919] hover:bg-[#F4F1EA] border border-[#E7E3DD]'
          }`}
        >
          <Workflow className="w-3.5 h-3.5" />
          n8n Automations ({plans.filter(p => p.category === 'n8n').length})
        </button>
      </div>

      {/* PLANS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlans.map((tier, index) => {
          const isSelected = selectedPlanId === tier.id;
          const isN8N = tier.category === 'n8n';

          return (
            <div
              key={`plan-${tier.id}-${index}`}
              onClick={() => setSelectedPlanId(tier.id)}
              className={`relative cursor-pointer rounded-xl p-5 sm:p-6 transition-all border flex flex-col justify-between h-full ${
                isSelected
                  ? 'border-[#B96545] ring-1 ring-[#B96545]/40 bg-[#B96545]/5'
                  : isDark
                  ? 'bg-[#171615] border-[#2B2927] hover:border-[#3D3A36]'
                  : 'bg-[#FFFFFF] border-[#E7E3DD] hover:border-[#D1CCC4] shadow-xs'
              }`}
            >
              {/* Optional Badge */}
              {tier.badge && (
                <div className="absolute top-4 right-4">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#B96545]/15 text-[#B96545] border border-[#B96545]/30">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div>
                {/* Category indicator */}
                <div className="mb-2">
                  <span className="text-[10px] font-mono text-[#827C74] uppercase tracking-wider">
                    {isN8N ? 'Automation' : 'Web App'}
                  </span>
                </div>

                {/* Plan Header */}
                <div className="pr-16 mb-2">
                  <h3 className="font-serif text-2xl text-[#191919] dark:text-[#FAF9F6] leading-snug">
                    {tier.name}
                  </h3>
                </div>

                {/* Pricing */}
                <div className="mb-3">
                  {tier.originalPricePKR && (
                    <div className="flex items-center gap-1.5 mb-0.5 text-xs font-mono text-[#827C74]">
                      <span className="line-through">{tier.originalPricePKR}</span>
                      {tier.originalPriceUSD && <span>({tier.originalPriceUSD})</span>}
                      {tier.discountPercent && (
                        <span className="text-[#B96545] font-semibold">{tier.discountPercent}% OFF</span>
                      )}
                    </div>
                  )}

                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-3xl text-[#191919] dark:text-[#FAF9F6]">
                      {tier.pricePKR}
                    </span>
                    {tier.priceUSD && (
                      <span className="text-xs font-mono text-[#6E6861] dark:text-[#9E978E]">
                        / {tier.priceUSD}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs font-mono text-[#B96545] mb-2">
                  {tier.tagline}
                </p>

                <p className="text-xs text-[#6E6861] dark:text-[#9E978E] leading-relaxed mb-3">
                  {tier.description}
                </p>

                <div className="p-2 rounded bg-[#F4F1EA] dark:bg-[#1E1D1B] border border-[#E7E3DD] dark:border-[#2B2927] text-xs font-mono text-[#6E6861] dark:text-[#9E978E] mb-4">
                  Turnaround: <strong className="text-[#191919] dark:text-[#FAF9F6]">{tier.turnaround}</strong>
                </div>

                {/* Features List */}
                <div className="space-y-1.5 mb-5 pt-3 border-t border-[#E7E3DD] dark:border-[#2B2927]">
                  <span className="text-[10px] font-mono text-[#827C74] uppercase tracking-wider block mb-1">
                    Deliverables:
                  </span>
                  {tier.features.slice(0, 5).map((feat, i) => (
                    <div key={`${tier.id}-${index}-feat-${i}`} className="flex items-start gap-2 text-xs">
                      <Check className="w-3.5 h-3.5 text-[#B96545] shrink-0 mt-0.5" />
                      <span className="text-[#504B45] dark:text-[#C9C4BC]">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selection Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlanId(tier.id);
                }}
                className={`w-full py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer mt-auto ${
                  isSelected
                    ? 'bg-[#B96545] text-white shadow-xs'
                    : isDark
                    ? 'border border-[#2B2927] bg-[#1E1D1B] text-[#FAF9F6] hover:bg-[#252422]'
                    : 'border border-[#E7E3DD] bg-[#F8F6F1] text-[#191919] hover:bg-[#EBE7DF]'
                }`}
              >
                <span>{isSelected ? 'Active Plan Selected ✓' : 'Select Plan'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom Automation Box */}
      <div className={`rounded-xl p-6 sm:p-8 border ${
        isDark ? 'bg-[#171615] border-[#2B2927]' : 'bg-[#F4F1EA] border-[#E7E3DD]'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-left">
            <span className="font-mono text-xs text-[#B96545] uppercase tracking-wider font-semibold">
              Bespoke Requirements &bull; Up to ₨50,000 / $180 Max Range
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#191919] dark:text-[#FAF9F6]">
              Need a Custom Automation or Web Feature?
            </h3>
            <p className="text-xs sm:text-sm text-[#6E6861] dark:text-[#9E978E] leading-relaxed">
              Have a unique workflow, database connector, or specialized AI voice/chat agent in mind? Tell Huzaif &amp; Muhammad what you want to automate. We will build, test, and host it within your budget.
            </p>
          </div>

          <div className="w-full md:w-auto shrink-0 flex flex-col gap-2">
            <input
              type="text"
              value={customAutomationIdea}
              onChange={(e) => setCustomAutomationIdea(e.target.value)}
              placeholder="e.g. Sync Shopify orders to WhatsApp & Google Sheets..."
              className={`w-full md:w-80 px-3.5 py-2.5 rounded-lg text-xs border ${
                isDark ? 'bg-[#1F1E1C] border-[#2B2927] text-white' : 'bg-white border-[#E7E3DD] text-[#191919]'
              }`}
            />
            <button
              type="button"
              onClick={handleCustomAutomationWhatsApp}
              className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold bg-[#B96545] hover:bg-[#A15234] text-white flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Discuss on WhatsApp (Under ₨50k)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Add-on Checkbox Selector */}
      <div className={`rounded-xl p-6 sm:p-8 border ${
        isDark ? 'bg-[#171615] border-[#2B2927]' : 'bg-[#FFFFFF] border-[#E7E3DD] shadow-xs'
      }`}>
        <div className="mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl text-[#191919] dark:text-[#FAF9F6]">
            Studio Add-Ons &amp; Infrastructure
          </h3>
          <p className="text-xs sm:text-sm text-[#6E6861] dark:text-[#9E978E] mt-1">
            Pair with your {currentPlan.name} for complete commercial readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_ADDONS.map((addon) => {
            const isChecked = selectedAddonIds.includes(addon.id);
            return (
              <label
                key={`addon-${addon.id}`}
                onClick={() => toggleAddon(addon.id)}
                className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                  isChecked
                    ? 'border-[#B96545] bg-[#B96545]/5 ring-1 ring-[#B96545]/30'
                    : isDark
                    ? 'border-[#2B2927] bg-[#1E1D1B] hover:border-[#3D3A36]'
                    : 'border-[#E7E3DD] bg-[#F8F6F1] hover:border-[#D1CCC4]'
                }`}
              >
                <div
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-[#B96545] text-white'
                      : isDark
                      ? 'border border-[#3D3A36] bg-[#171615]'
                      : 'border border-[#D1CCC4] bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#191919] dark:text-[#FAF9F6]">
                    {addon.title}
                  </h4>
                  <p className="text-[11px] text-[#6E6861] dark:text-[#9E978E] mt-1 leading-relaxed">
                    {addon.description}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Selected Scope Summary */}
      <div className={`rounded-xl p-6 sm:p-8 border flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
        isDark ? 'bg-[#171615] border-[#2B2927]' : 'bg-[#F4F1EA] border-[#E7E3DD]'
      }`}>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#B96545] text-white">
              Selected Scope
            </span>
            <span className="text-xs font-mono text-[#6E6861] dark:text-[#9E978E]">
              Custom Studio Deliverable
            </span>
          </div>

          <h4 className="font-serif text-2xl sm:text-3xl text-[#191919] dark:text-[#FAF9F6]">
            {currentPlan.name} + {selectedAddonIds.length} Add-on{selectedAddonIds.length !== 1 ? 's' : ''}
          </h4>

          <div className="flex items-baseline gap-2 pt-1">
            <span className="font-serif text-3xl text-[#B96545]">
              {currentPlan.pricePKR} ({currentPlan.priceUSD})
            </span>
          </div>

          <p className="text-xs text-[#6E6861] dark:text-[#9E978E] max-w-xl leading-relaxed">
            Engineered directly by Huzaif &amp; Muhammad. Handcrafted code, private inquiry admin panel, and 12 months of high-speed cloud edge hosting included.
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-start lg:items-end gap-1.5">
          <button
            type="button"
            onClick={handleRequestScope}
            className="px-6 py-3 rounded-lg text-xs font-semibold bg-[#B96545] hover:bg-[#A15234] text-white shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>Proceed to Scope &amp; Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] font-mono text-[#827C74]">
            Free consultation &bull; Direct WhatsApp reply
          </span>
        </div>
      </div>
    </div>
  );
};
