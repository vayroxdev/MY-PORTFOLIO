import React from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShieldCheck, Lock } from 'lucide-react';

interface PrivacyViewProps {
  onNavigate: (page: NavPage) => void;
  isDark?: boolean;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ onNavigate }) => {
  return (
    <div className="w-full pb-24 bg-[#10100F] text-[#EAE4DA] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'Privacy Policy', page: 'privacy' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        {/* Header */}
        <div className="text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[#C66A3B]/30 bg-[#1C1A17] text-[#C66A3B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Studio Governance &bull; Data Protection</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#EAE4DA] tracking-tight">
            Privacy &amp; Data Protection
          </h1>
          <p className="text-xs sm:text-sm font-mono text-[#A59C90]">
            Last updated: October 2026 &bull; Governed strictly by Vayrox Development founders
          </p>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl border border-[rgba(234,228,218,0.12)] bg-[#151412] space-y-8 leading-relaxed text-sm text-[#A59C90] shadow-xl">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA]">
              1. Client Codebase &amp; Intellectual Property
            </h2>
            <p>
              At Vayrox Development, all code written for commissioned builds belongs solely to the client upon project completion and final settlement. We do not retain proprietary lock-in on custom business logic, assets, or software architecture.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA]">
              2. Confidentiality &amp; Non-Disclosure
            </h2>
            <p>
              We sign and respect Non-Disclosure Agreements (NDAs) prior to commencing sensitive commercial builds. We will not publicly showcase client designs, product roadmaps, or case studies without explicit, prior written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA]">
              3. Information Collected
            </h2>
            <p>
              Information submitted via our contact and scoping forms (including names, business emails, and project requirements) is utilized exclusively to provide tailored proposals and execute development milestones. We never sell, rent, or distribute client contact data to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA]">
              4. Security Standards &amp; Direct Contact
            </h2>
            <p>
              All lead transmissions are protected via SSL encryption. If you have any inquiries regarding data protection or wish to request the deletion of your inquiry details, contact Huzaif and Muhammad directly at{' '}
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="text-[#C66A3B] font-semibold underline hover:text-[#A94E26]"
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
