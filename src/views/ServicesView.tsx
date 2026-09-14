import React from 'react';
import { NavPage } from '../types';
import { PackagePicker } from '../components/PackagePicker';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HelpCircle, Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface ServicesViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  onSelectPlanAndNavigate: (plan: string, addons: string[]) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  isDark,
  onSelectPlanAndNavigate
}) => {
  const faqs = [
    {
      q: 'Is hosting included in the price?',
      a: 'Yes! Every single plan — from our ₨20,000 Starter package to our Bespoke Enterprise tier — includes 1 Full Year of High-Speed Cloud Hosting with free auto-renewing SSL security certificates. You can easily connect your existing custom domain or we can assist you with domain DNS setup.'
    },
    {
      q: 'Do you build on WordPress or Webflow?',
      a: 'No. We write 100% custom code from scratch using React, Vite, Tailwind CSS, and modern web standards. Custom code ensures sub-second load speeds, total design freedom, clean SEO markup, and zero vulnerability to bloated plugin exploits.'
    },
    {
      q: 'How does pricing work?',
      a: 'Every business has distinct scope requirements, page counts, and integrations. Our starting tiers are clearly published with 1 year free cloud hosting and SSL included. We provide a transparent, fixed-scope proposal after reviewing your exact requirements with zero hidden fees.'
    },
    {
      q: 'What is included in Managed Cloud Hosting & SSL?',
      a: 'We configure lightning-fast global edge deployments (such as Vercel or Railway), automated Git-triggered builds, free auto-renewing SSL certificates, and custom domain DNS routing.'
    },
    {
      q: 'Will my website rank on Google?',
      a: 'Yes. Every project includes clean semantic HTML5 markup, optimized Open Graph meta tags, fast Core Web Vitals, sitemaps, and robots.txt configuration.'
    },
    {
      q: 'Who will I communicate with during the project?',
      a: 'You communicate directly with Huzaif and Muhammad — the two equal developers who actually write and ship your code. You never deal with junior interns or account salespeople.'
    }
  ];

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Services & Scope Packages', page: 'services' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Bespoke Service Offerings
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Architected for your specific scale
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Choose a frontend foundation level and select the exact growth and infrastructure add-ons your business requires.
          </p>
        </div>

        {/* Interactive Package Picker & Scope Calculator */}
        <PackagePicker
          isDark={isDark}
          onSelectPlanAndNavigate={onSelectPlanAndNavigate}
        />

        {/* Engineering Standards Checklist */}
        <div className={`rounded-2xl p-8 border ${
          isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <h2 className="font-display text-xl font-bold tracking-tight mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-500" />
            Guaranteed Studio Standards on Every Build
          </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              1 Year Free Cloud Hosting &amp; SSL
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Every plan includes 12 months of high-speed cloud edge hosting and automated SSL security certificates.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Direct Developer Line
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              No account managers or middlemen. You speak directly to the engineers building your software.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Full Source Code Handover
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              You maintain 100% intellectual property and ownership of your codebase, repository, and assets.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Zero Bloatware Guarantee
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Every package is tuned for sub-second loading, clean asset minification, and Google PageSpeed excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-500">
            Clarity & Expectations
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl p-6 border ${
                isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-2 flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
  );
};
