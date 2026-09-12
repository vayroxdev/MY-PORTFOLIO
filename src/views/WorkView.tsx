import React from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Cpu, 
  Lock, 
  CheckCircle2, 
  ShieldCheck,
  Eye,
  ExternalLink,
  Smartphone,
  Zap,
  Clock
} from 'lucide-react';

interface WorkViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
}

export const WorkView: React.FC<WorkViewProps> = ({ onNavigate, isDark }) => {
  const activePipelines = [
    {
      title: 'Local Retail & Service Business Website',
      category: 'Local Business + Admin Panel',
      status: 'In Final Staging',
      turnaround: 'Completed in 4 Days',
      description: 'Clean, mobile-first website for a local service provider with integrated Google Maps, WhatsApp instant chat button, and a private custom Admin Panel to view client messages.',
      stack: ['React', 'Tailwind CSS', 'Admin Portal', 'WhatsApp Click-to-Chat', 'Local SEO'],
      features: ['Private Inquiries Dashboard', 'Sub-second mobile speed', 'Google Search verified']
    },
    {
      title: 'Modern Brand Showcase with Interactive 3D',
      category: 'Interactive 3D WebGL',
      status: 'Staging & Client Review',
      turnaround: 'Completed in 7 Days',
      description: 'High-impact brand presence featuring interactive 3D WebGL hero visuals, smooth motion cards, custom analytics tracking, and instant quote generator.',
      stack: ['Three.js / WebGL', 'Motion', 'Vite', 'Google Analytics 4', 'Meta Pixel'],
      features: ['Interactive 3D card tilt', 'Core Web Vitals 98/100', 'Automated lead tracking']
    },
    {
      title: 'Automated Lead Engine with n8n Workflows',
      category: 'Business Suite + Automation',
      status: 'Under Active Rollout',
      turnaround: 'Completed in 9 Days',
      description: 'Full business site where customer inquiries automatically trigger instant WhatsApp alerts to the owner, sync new leads into Google Sheets, and send confirmation emails.',
      stack: ['n8n Automations', 'Google Sheets API', 'WhatsApp Business API', 'TypeScript', 'Secure Cloud'],
      features: ['Zero manual data entry', 'Real-time phone notifications', 'Client intake CRM sync']
    }
  ];

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Work Showcase & Pipelines', page: 'work' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          <Layers className="w-3.5 h-3.5" />
          Active Engineering Portfolio
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}>
          Recent Builds & Staging Pipelines
        </h1>
        <p className={`text-xs sm:text-sm leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}>
          Real websites built from scratch by Huzaif and Muhammad for local businesses, shops, and modern ventures.
        </p>
      </div>

      {/* Active Pipeline Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {activePipelines.map((project, idx) => (
          <div
            key={idx}
            className={`rounded-2xl p-5 sm:p-6 border flex flex-col justify-between transition-all duration-300 ${
              isDark
                ? 'bg-[#0A1022]/90 border-slate-800/80 hover:border-cyan-500/40 text-white'
                : 'bg-white border-slate-200 hover:border-blue-500 shadow-md text-slate-900'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  {project.status}
                </span>
              </div>

              <h3 className={`font-display text-lg font-bold tracking-tight mb-2 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {project.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="space-y-1.5 mb-4">
                {project.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80">
              <div className="flex flex-wrap gap-1 mb-3">
                {project.stack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] px-2 py-0.5 rounded font-mono bg-slate-800/80 text-slate-300 border border-slate-700/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-cyan-400" />
                <span>{project.turnaround}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Honest Transparency Notice */}
      <div
        className={`rounded-2xl p-6 sm:p-8 border text-center space-y-4 max-w-3xl mx-auto ${
          isDark
            ? 'bg-slate-900/60 border-slate-800'
            : 'bg-white border-slate-200 shadow-lg'
        }`}
      >
        <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
          <Lock className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <h2 className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Live Case Studies & Staging Domains
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            We are actively completing live builds for clients. Once client staging and public launch milestones wrap up, direct live URLs will be attached here. Want to see a custom live demo for your local business?
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
          <a
            href={STUDIO_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-display font-bold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>💬 Chat on WhatsApp with Huzaif & Muhammad</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-display font-bold text-xs bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  </div>
  );
};
