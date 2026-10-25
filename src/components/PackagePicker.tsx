import React, { useState } from 'react';
import { ALL_UNIFIED_PLANS, SERVICE_ADDONS } from '../data/studioData';
import { PlanItem } from '../types';
import { 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Gift, 
  Server, 
  Workflow, 
  Globe, 
  MessageSquare
} from 'lucide-react';

interface PackagePickerProps {
  isDark?: boolean;
  onSelectPlanAndNavigate: (planName: string, addons: string[]) => void;
  plans?: PlanItem[];
  preselectedPlan?: string;
  preselectedAddons?: string[];
  initialCategory?: 'all' | 'web' | 'n8n';
}

export const PackagePicker: React.FC<PackagePickerProps> = ({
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
  // F13: Pricing starting in PKR, with optional USD toggle for international visitors
  const [currency, setCurrency] = useState<'PKR' | 'USD'>('PKR');

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Deduplicate plans strictly by id to guarantee uniqueness
  const uniquePlans = plans.filter((p, index, self) => index === self.findIndex(t => t.id === p.id));
  const currentPlan = uniquePlans.find((p) => p.id === selectedPlanId) || uniquePlans[0] || ALL_UNIFIED_PLANS[0];

  const filteredPlans = uniquePlans.filter((p) => {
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
    <div className="w-full space-y-10">
      {/* 1 Year Free Cloud Hosting Banner */}
      <div className="rounded-2xl p-6 border border-[rgba(244,240,232,0.12)] bg-[#20201D] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#C47748]/15 text-[#C47748] border border-[#C47748]/30 flex items-center justify-center shrink-0">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-serif text-xl sm:text-2xl text-[#F4F0E8]">
                1 Year Free High-Speed Cloud Edge Hosting &amp; SSL
              </span>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-[#C47748] text-white font-semibold">
                Included with Any Plan
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#AAA69F] mt-1 leading-relaxed">
              Zero hidden server fees. Every web build and n8n AI webhook package comes with 12 months of high-speed managed cloud edge hosting and automated SSL certificates.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono shrink-0 text-[#AAA69F]">
          <span className="flex items-center gap-1.5">
            <Server className="w-4 h-4 text-[#C47748]" /> 1-Yr Hosting
          </span>
          <span className="text-[#6E6861]">&bull;</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#C47748]" /> TLS 1.3 SSL
          </span>
        </div>
      </div>

      {/* Plan Category Filter Buttons & Currency Toggle (F13) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 sm:px-5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#C47748] text-white font-semibold shadow-md'
                : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D] border border-[rgba(244,240,232,0.1)]'
            }`}
          >
            All Packages ({uniquePlans.length})
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('web')}
            className={`px-4 sm:px-5 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
              selectedCategory === 'web'
                ? 'bg-[#C47748] text-white font-semibold shadow-md'
                : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D] border border-[rgba(244,240,232,0.1)]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            Web Platforms ({uniquePlans.filter(p => p.category === 'web').length})
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('n8n')}
            className={`px-4 sm:px-5 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
              selectedCategory === 'n8n'
                ? 'bg-[#C47748] text-white font-semibold shadow-md'
                : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D] border border-[rgba(244,240,232,0.1)]'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            n8n Automations ({uniquePlans.filter(p => p.category === 'n8n').length})
          </button>
        </div>

        {/* F13: Currency Toggle: PKR starting rate by default, with optional USD toggle */}
        <div className="inline-flex items-center p-1 rounded-xl bg-[#1C1C19] border border-[rgba(244,240,232,0.12)] text-xs font-mono">
          <button
            type="button"
            onClick={() => setCurrency('PKR')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              currency === 'PKR'
                ? 'bg-[#C47748] text-white font-bold shadow-sm'
                : 'text-[#AAA69F] hover:text-[#F4F0E8]'
            }`}
          >
            ₨ PKR
          </button>
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              currency === 'USD'
                ? 'bg-[#C47748] text-white font-bold shadow-sm'
                : 'text-[#AAA69F] hover:text-[#F4F0E8]'
            }`}
          >
            $ USD
          </button>
        </div>
      </div>

      {/* PLANS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlans.map((tier, index) => {
          const isSelected = selectedPlanId === tier.id;
          const isN8N = tier.category === 'n8n';

          return (
            <div
              key={`plan-tier-${tier.id}-${index}`}
              onClick={() => setSelectedPlanId(tier.id)}
              className={`relative cursor-pointer rounded-2xl p-6 sm:p-7 transition-all border flex flex-col justify-between h-full group ${
                isSelected
                  ? 'border-[#C47748] ring-1 ring-[#C47748]/50 bg-[#20201D] shadow-2xl'
                  : 'bg-[#1C1C19] border-[rgba(244,240,232,0.1)] hover:border-[rgba(244,240,232,0.25)] hover:bg-[#20201D]'
              }`}
            >
              {/* Optional Badge */}
              {tier.badge && (
                <div className="absolute top-5 right-5">
                  <span className="px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider bg-[#C47748]/15 text-[#C47748] border border-[#C47748]/30">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div>
                {/* Category indicator */}
                <div className="mb-2">
                  <span className="text-[10px] font-mono text-[#AAA69F] uppercase tracking-widest">
                    {isN8N ? 'Automation' : 'Web App'}
                  </span>
                </div>

                {/* Plan Header */}
                <div className="pr-16 mb-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8] leading-snug">
                    {tier.name}
                  </h3>
                </div>

                {/* Pricing per F13 */}
                <div className="mb-4">
                  {currency === 'PKR' ? (
                    <>
                      {tier.originalPricePKR && (
                        <div className="flex items-center gap-2 mb-1 text-xs font-mono text-[#AAA69F]">
                          <span className="line-through">{tier.originalPricePKR}</span>
                          {tier.discountPercent && (
                            <span className="text-[#C47748] font-semibold">{tier.discountPercent}% OFF</span>
                          )}
                        </div>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-3xl sm:text-4xl text-[#F4F0E8] tracking-tight">
                          {tier.pricePKR}
                        </span>
                        {tier.priceUSD && (
                          <span className="text-xs font-mono text-[#AAA69F]">
                            ≈ {tier.priceUSD}
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      {tier.originalPriceUSD && (
                        <div className="flex items-center gap-2 mb-1 text-xs font-mono text-[#AAA69F]">
                          <span className="line-through">{tier.originalPriceUSD}</span>
                          {tier.discountPercent && (
                            <span className="text-[#C47748] font-semibold">{tier.discountPercent}% OFF</span>
                          )}
                        </div>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-3xl sm:text-4xl text-[#F4F0E8] tracking-tight">
                          {tier.priceUSD || tier.pricePKR}
                        </span>
                        {tier.pricePKR && (
                          <span className="text-xs font-mono text-[#AAA69F]">
                            ≈ {tier.pricePKR}
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </div>

                <p className="text-xs font-mono text-[#C47748] mb-3">
                  {tier.tagline}
                </p>

                <p className="text-xs text-[#AAA69F] leading-relaxed mb-4">
                  {tier.description}
                </p>

                <div className="p-3 rounded-lg bg-[#171715] border border-[rgba(244,240,232,0.08)] text-xs font-mono text-[#AAA69F] mb-5">
                  Turnaround: <strong className="text-[#F4F0E8]">{tier.turnaround}</strong>
                </div>

                {/* Features List */}
                <div className="space-y-2 mb-6 pt-4 border-t border-[rgba(244,240,232,0.08)]">
                  <span className="text-[10px] font-mono text-[#AAA69F] uppercase tracking-wider block mb-2">
                    Deliverables:
                  </span>
                  {tier.features.slice(0, 5).map((feat, i) => (
                    <div key={`feat-${tier.id}-${i}-${feat.slice(0, 10)}`} className="flex items-start gap-2.5 text-xs">
                      <Check className="w-3.5 h-3.5 text-[#C47748] shrink-0 mt-0.5" />
                      <span className="text-[#E0DDD5]">{feat}</span>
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
                className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-auto ${
                  isSelected
                    ? 'bg-[#C47748] text-white shadow-md'
                    : 'border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] hover:bg-[#252420]'
                }`}
              >
                <span>{isSelected ? 'Active Plan Selected ✓' : 'Select Plan'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom Automation Box */}
      <div className="rounded-2xl p-6 sm:p-8 border border-[rgba(244,240,232,0.12)] bg-[#20201D] shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-left">
            <span className="font-mono text-xs text-[#C47748] uppercase tracking-wider font-semibold">
              Bespoke Requirements &bull; Up to ₨50,000 / $180 Max Range
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8]">
              Need a Custom Automation or Web Feature?
            </h3>
            <p className="text-xs sm:text-sm text-[#AAA69F] leading-relaxed">
              Have a unique workflow, database connector, or specialized AI voice/chat agent in mind? Tell Huzaif &amp; Muhammad what you want to automate. We will build, test, and host it within your budget.
            </p>
          </div>

          <div className="w-full md:w-auto shrink-0 flex flex-col gap-2.5">
            <input
              type="text"
              value={customAutomationIdea}
              onChange={(e) => setCustomAutomationIdea(e.target.value)}
              placeholder="e.g. Sync Shopify orders to WhatsApp & Google Sheets..."
              className="w-full md:w-80 px-4 py-3 rounded-lg text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] focus:border-[#C47748] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCustomAutomationWhatsApp}
              className="w-full py-3 px-4 rounded-lg text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Discuss on WhatsApp (Under ₨50k)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Add-on Checkbox Selector */}
      <div className="rounded-2xl p-6 sm:p-8 border border-[rgba(244,240,232,0.12)] bg-[#20201D] shadow-xl">
        <div className="mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8]">
            Studio Add-Ons &amp; Infrastructure
          </h3>
          <p className="text-xs sm:text-sm text-[#AAA69F] mt-1">
            Pair with your {currentPlan.name} for complete commercial readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_ADDONS.map((addon, aIdx) => {
            const isChecked = selectedAddonIds.includes(addon.id);
            return (
              <div
                key={`addon-option-${addon.id}-${aIdx}`}
                onClick={() => toggleAddon(addon.id)}
                className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all ${
                  isChecked
                    ? 'border-[#C47748] bg-[#C47748]/10 ring-1 ring-[#C47748]/40'
                    : 'border-[rgba(244,240,232,0.1)] bg-[#171715] hover:border-[rgba(244,240,232,0.25)]'
                }`}
              >
                <div
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-[#C47748] text-white'
                      : 'border border-[rgba(244,240,232,0.2)] bg-[#20201D]'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#F4F0E8]">
                    {addon.title}
                  </h4>
                  <p className="text-[11px] text-[#AAA69F] mt-1 leading-relaxed">
                    {addon.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Scope Summary */}
      <div className="rounded-2xl p-6 sm:p-8 border border-[rgba(244,240,232,0.12)] bg-[#20201D] flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-[#C47748] text-white font-semibold">
              Selected Scope
            </span>
            <span className="text-xs font-mono text-[#AAA69F]">
              Custom Studio Deliverable
            </span>
          </div>

          <h4 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8]">
            {currentPlan.name} + {selectedAddonIds.length} Add-on{selectedAddonIds.length !== 1 ? 's' : ''}
          </h4>

          <div className="flex items-baseline gap-2 pt-1">
            <span className="font-serif text-3xl sm:text-4xl text-[#C47748]">
              {currentPlan.pricePKR} ({currentPlan.priceUSD})
            </span>
          </div>

          <p className="text-xs text-[#AAA69F] max-w-xl leading-relaxed">
            Engineered directly by Huzaif &amp; Muhammad. Handcrafted code, private inquiry admin panel, and 12 months of high-speed cloud edge hosting included.
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
          <button
            type="button"
            onClick={handleRequestScope}
            className="px-7 py-3.5 rounded-lg text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>Proceed to Scope &amp; Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-[10px] font-mono text-[#AAA69F]">
            Free consultation &bull; Direct WhatsApp reply
          </span>
        </div>
      </div>
    </div>
  );
};
