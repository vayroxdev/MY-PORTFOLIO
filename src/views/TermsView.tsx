import React from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO } from '../data/studioData';
import { FileText } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface TermsViewProps {
  onNavigate: (page: NavPage) => void;
  isDark?: boolean;
}

export const TermsView: React.FC<TermsViewProps> = ({ onNavigate }) => {
  return (
    <div className="w-full pb-24 bg-[#10100F] text-[#EAE4DA] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'Terms of Service', page: 'terms' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        {/* Header */}
        <div className="text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[#C66A3B]/30 bg-[#1C1A17] text-[#C66A3B]">
            <FileText className="w-3.5 h-3.5" />
            <span>Studio Agreement &bull; Commercial Standards</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#EAE4DA] tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm font-mono text-[#A59C90]">
            Effective Date: October 2026 &bull; Published by Vayrox Development
          </p>
        </div>

        {/* Content Body */}
        <div className="p-8 sm:p-12 rounded-3xl border border-[rgba(234,228,218,0.12)] bg-[#151412] space-y-8 leading-relaxed text-sm text-[#A59C90] shadow-xl">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA] flex items-center gap-2">
              <span className="text-[#C66A3B]">1.</span> Scope of Web Services
            </h2>
            <p>
              Vayrox Development crafts custom software, web platforms, and automated workflows. Each commission includes design mockups, responsive development, testing across modern browsers, and deployment to high-availability infrastructure as specified in your proposal.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA] flex items-center gap-2">
              <span className="text-[#C66A3B]">2.</span> Complimentary 1-Year Cloud Hosting
            </h2>
            <p>
              All core packages include twelve (12) consecutive months of complimentary high-speed cloud edge hosting with automated SSL encryption. After the first year, hosting can be renewed at cost with zero lock-in or migrated to the client&apos;s own cloud hosting provider.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA] flex items-center gap-2">
              <span className="text-[#C66A3B]">3.</span> Milestone Approvals &amp; Revisions
            </h2>
            <p>
              Projects proceed through transparent stages: Discovery, Planning &amp; UX, Development, and Launch. Each milestone requires client sign-off. We provide iterative refinement rounds during the active build phase to ensure complete satisfaction before public deployment.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA] flex items-center gap-2">
              <span className="text-[#C66A3B]">4.</span> Intellectual Property Transfer
            </h2>
            <p>
              Upon receipt of final project payment, all custom design files, frontend code, database schemas, and credentials become the exclusive intellectual property of the client.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#EAE4DA] flex items-center gap-2">
              <span className="text-[#C66A3B]">5.</span> Direct Founder Support
            </h2>
            <p>
              Clients communicate directly with founders Huzaif and Muhammad through WhatsApp or email at{' '}
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="text-[#C66A3B] font-semibold underline hover:text-[#A94E26]"
              >
                {STUDIO_INFO.email}
              </a>{' '}
              for ongoing post-launch warranty and technical questions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
