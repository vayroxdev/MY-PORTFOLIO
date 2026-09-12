import React from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';

interface PrivacyViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ onNavigate, isDark }) => {
  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Privacy & Data Protection Policy', page: 'privacy' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          Data Governance
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Studio Privacy & Confidentiality Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Last updated: September 2026 • Governed by Vayrox Development
        </p>
      </div>

      <div className={`p-8 sm:p-10 rounded-2xl border space-y-8 leading-relaxed text-xs sm:text-sm ${
        isDark ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
      }`}>
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            1. Client Codebase & Intellectual Property
          </h2>
          <p>
            At Vayrox Development, all code written for commissioned builds belongs solely to the client upon project completion and final settlement. We do not retain proprietary lock-in on custom business logic, assets, or software architecture.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            2. Confidentiality & Non-Disclosure
          </h2>
          <p>
            We sign and respect Non-Disclosure Agreements (NDAs) prior to commencing sensitive commercial builds. We will not publicly showcase client designs, product roadmaps, or case studies without explicit, prior written permission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            3. Information Collected
          </h2>
          <p>
            Information submitted via our contact and scoping forms (including names, business emails, and project requirements) is utilized exclusively to provide tailored proposals and execute development milestones. We never sell, rent, or distribute client contact data to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            4. Security Standards & Direct Contact
          </h2>
          <p>
            All lead transmissions are protected via SSL encryption. If you have any inquiries regarding data protection or wish to request the deletion of your inquiry details, contact Huzaif and Muhammad directly at{' '}
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="text-blue-500 font-semibold underline hover:text-blue-400"
            >
              {STUDIO_INFO.email}
            </a>.
          </p>
        </section>
      </div>
    </div>
  </div>
  );
};
