import React from 'react';
import { NavPage } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Check, Zap, Layers, Rocket, ShieldCheck } from 'lucide-react';

interface ProcessViewProps {
  onNavigate: (page: NavPage) => void;
}

export const ProcessView: React.FC<ProcessViewProps> = ({ onNavigate }) => {
  const steps = [
    {
      number: '01',
      title: 'Understand',
      tagline: 'Discovery, Business Goals & Scope',
      desc: 'We begin with a direct conversation between you and both founders (Huzaif & Muhammad). We learn about your brand, audience, existing bottlenecks, and commercial objectives. No junior intermediaries or generic questionnaires.',
      deliverables: [
        'Target audience & conversion goals alignment',
        'Feature scope and content inventory',
        'Transparent fixed pricing and realistic timeline'
      ],
      icon: Zap
    },
    {
      number: '02',
      title: 'Plan and Design',
      tagline: 'Architecture, UX & Visual Direction',
      desc: 'We map the full user journey and design custom editorial layouts, typography systems, and interaction models tailored specifically for your sector—whether professional corporate clarity or immersive 3D presentation.',
      deliverables: [
        'Responsive layout wireframes & component hierarchy',
        'Typography pairing, color palette & dark/light modes',
        'Direct WhatsApp review and refinement cycle'
      ],
      icon: Layers
    },
    {
      number: '03',
      title: 'Build',
      tagline: 'High-Performance Engineering & Automations',
      desc: 'We handcraft your platform using React, TypeScript, and modern edge tools. Every project receives a private inquiry admin panel, sub-second performance optimization, and optional n8n WhatsApp automations.',
      deliverables: [
        'Clean, scalable TypeScript & modern React codebase',
        'Private Admin Control Panel for inquiries & leads',
        'Automated webhooks, WhatsApp alerts & database sync'
      ],
      icon: ShieldCheck
    },
    {
      number: '04',
      title: 'Review and Launch',
      tagline: 'Testing, Edge Deployment & 1-Yr Free Cloud Hosting',
      desc: 'We thoroughly test responsive breakpoints, form validations, and Core Web Vitals. Once approved, we deploy to global cloud edge infrastructure with automatic SSL and hand over full ownership.',
      deliverables: [
        '1 Year of managed high-speed cloud edge hosting included',
        'Automated TLS/SSL security certificate & domain linking',
        'Direct post-launch warranty and WhatsApp developer support'
      ],
      icon: Rocket
    }
  ];

  return (
    <div className="w-full pb-24 bg-[#171715] text-[#F4F0E8] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'Studio Process', page: 'process' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-20 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-mono font-medium tracking-wide border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#AAA69F]">
            <span className="w-2 h-2 rounded-full bg-[#C47748]" />
            <span>Methodology &bull; The Studio Workflow</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl text-[#F4F0E8] tracking-tight leading-[1.05]">
            How we take projects from idea to production.
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#AAA69F] leading-relaxed max-w-2xl font-normal">
            No convoluted agency layers. A transparent, 4-stage development process conducted directly with the two engineers writing your code.
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-8 relative">
          {/* Subtle vertical connecting guideline on desktop */}
          <div className="hidden lg:block absolute left-8 top-12 bottom-12 w-[1px] bg-gradient-to-b from-[#C47748]/40 via-[rgba(244,240,232,0.1)] to-[#C47748]/40" />

          {steps.map((step) => {
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-8 sm:p-10 space-y-6 transition-all hover:border-[#C47748]/50 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#171715] flex items-center justify-center border border-[rgba(244,240,232,0.1)] text-2xl font-serif text-[#C47748]">
                    {step.number}
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-serif text-[#F4F0E8]">{step.title}</h2>
                    <p className="text-sm font-mono text-[#AAA69F]">{step.tagline}</p>
                  </div>
                </div>

                <p className="text-base text-[#AAA69F] leading-relaxed">{step.desc}</p>
                
                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  {step.deliverables.map(d => (
                    <div key={d} className="flex items-center gap-2 text-xs text-[#F4F0E8]/80">
                      <Check className="w-4 h-4 text-[#C47748]" />
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
