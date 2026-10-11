import React, { useState } from 'react';
import { NavPage, PlanItem } from '../types';
import { PackagePicker } from '../components/PackagePicker';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ALL_UNIFIED_PLANS } from '../data/studioData';
import { HelpCircle, Sparkles, CheckCircle2, ShieldCheck, Zap, Workflow, Globe, PhoneCall } from 'lucide-react';

interface ServicesViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  onSelectPlanAndNavigate: (plan: string, addons: string[]) => void;
  plans?: PlanItem[];
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  isDark,
  onSelectPlanAndNavigate,
  plans = ALL_UNIFIED_PLANS
}) => {
  const faqs = [
    {
      q: 'How does our Pakistani Market Pricing & Discounts work?',
      a: 'All website packages feature direct discounted rates with strikethrough original prices for maximum commercial value (such as Starter + Admin at ₨20,000 from ₨30,000, 3D Web + Admin at ₨35,000 from ₨40,000, Business Suite at ₨45,000 from ₨60,000, Business Suite Pro at ₨65,000 from ₨80,000, and Custom Websites at ₨80,000 from 1 Lac). All n8n automation packages also feature direct discounted rates.'
    },
    {
      q: 'How does the n8n AI Voice & Calling Agent work with Google Calendar?',
      a: 'The AI Voice Calling Agent connects to your business phone number via Twilio/Vapi and n8n. When a customer calls, the AI speaks in a natural human voice, answers questions from your business knowledge base, checks your Google Calendar for available slots in real-time, books confirmed appointments, and sends instant WhatsApp confirmation to callers.'
    },
    {
      q: 'Are n8n plans designed with the same web package guarantees and cloud hosting?',
      a: 'Yes! All n8n automation and web development packages include 1 Full Year of Free High-Speed Managed Cloud Webhook/Server Hosting and automated SSL certificate security with full source workflows and zero locked contracts.'
    },
    {
      q: 'Can I request a custom automation under ₨50,000 / $180?',
      a: 'Yes! If you have a bespoke integration requirement (e.g. Shopify to WhatsApp, custom CRM sync, or multi-channel bot), we offer custom automation scoping strictly capped at a maximum of ₨50,000 / $180.'
    },
    {
      q: 'Who will engineer my website or automation?',
      a: 'You work directly with Huzaif and Muhammad — the two equal developers who build your software, design your interface, and configure your n8n workflow nodes. No junior interns or outsourced agencies.'
    }
  ];

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Services & Pricing Plans', page: 'services' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        {/* Header: Modern Web Agency Positioning */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Modern Agency Packages • Zero Hidden Costs
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Premium Web Development &amp; Automation Packages
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            From responsive company websites and 3D interactive platforms to e-commerce stores and autonomous AI agents. Every web platform includes a private admin dashboard and 12 months of high-speed cloud edge hosting.
          </p>
        </div>

        {/* UNIFIED PACKAGE PICKER (All Plans in Exact Same Card Box Design) */}
        <PackagePicker
          isDark={isDark}
          onSelectPlanAndNavigate={onSelectPlanAndNavigate}
          plans={plans}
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
                1 Year Free Cloud Hosting
              </div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Every web and automation plan includes 12 months of high-speed managed cloud edge hosting and free automated SSL security.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Direct Developer Line
              </div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                No account managers or middlemen. You speak directly to Huzaif &amp; Muhammad building your software.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Full Source Code Handover
              </div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                You maintain 100% intellectual property and ownership of your codebase, repository, and workflow nodes.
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
              Clarity &amp; Expectations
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
