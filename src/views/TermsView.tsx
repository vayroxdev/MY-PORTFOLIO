import React from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO } from '../data/studioData';
import { FileText, CheckCircle2, ShieldCheck, Clock, ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface TermsViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
}

export const TermsView: React.FC<TermsViewProps> = ({ onNavigate, isDark }) => {
  return (
    <div className="w-full">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[{ name: 'Terms of Service', page: 'terms' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
            <FileText className="w-3.5 h-3.5" />
            Client Agreement & Policies
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Studio Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Effective Date: September 2026 • Published by Vayrox Development
          </p>
        </div>

        {/* Content Body */}
        <div className={`p-6 sm:p-10 rounded-2xl border space-y-8 leading-relaxed text-xs sm:text-sm ${
          isDark ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
        }`}>
          <section className="space-y-2">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-cyan-500">1.</span> Scope of Web Services
            </h2>
            <p>
              Vayrox Development crafts custom software, web platforms, and automated workflows. Each commission includes design mockups, responsive development, testing across modern browsers, and deployment to high-availability infrastructure as specified in your proposal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-cyan-500">2.</span> Complimentary 1-Year Cloud Hosting &amp; SSL
            </h2>
            <p>
              All core packages include twelve (12) consecutive months of complimentary high-speed cloud edge hosting with automated SSL encryption. After the first year, cloud hosting can be renewed at direct cost with zero lock-in or migrated to the client's own cloud provider. Domain registration is provided by the client or configured on client's behalf with DNS routing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-cyan-500">3.</span> Milestone Payments & Project Delivery
            </h2>
            <p>
              Projects typically adhere to a transparent milestone schedule: 50% initial kickoff deposit upon project scope sign-off, and 50% final balance upon client approval and live production cutover. Source code and administrative credentials are transferred upon full settlement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-cyan-500">4.</span> Post-Launch Warranty & Bug-Fix Guarantee
            </h2>
            <p>
              Every delivered site includes a 30-day post-launch warranty during which any defect, layout flaw, or functional discrepancy from the agreed specification is rectified immediately at zero charge.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-cyan-500">5.</span> Client Intellectual Property & Independence
            </h2>
            <p>
              Clients hold 100% full intellectual property ownership of their website code, digital assets, and databases upon final settlement. Vayrox Development never imposes vendor lock-in or proprietary licensing hurdles.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-cyan-500">6.</span> Studio Contact Information
            </h2>
            <p>
              For legal notices, contract modifications, or invoice inquiries, contact founders Huzaif and Muhammad directly via email at{' '}
              <a href={`mailto:${STUDIO_INFO.email}`} className="text-cyan-500 underline font-semibold">
                {STUDIO_INFO.email}
              </a>{' '}
              or via WhatsApp at{' '}
              <a href="https://wa.me/923278280873" className="text-cyan-500 underline font-semibold">
                +92 327 8280873
              </a>.
            </p>
          </section>
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl font-display font-bold text-xs bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 cursor-pointer"
          >
            Start Your Commissioned Build
          </button>
        </div>
      </div>
    </div>
  );
};
