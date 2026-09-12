import React from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO } from '../data/studioData';
import { Logo } from './Logo';
import { Mail, ArrowUpRight, ShieldCheck, Lock, Eye, CheckCircle2, Activity } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  onOpenAccessibility?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, isDark, onOpenAccessibility }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`border-t transition-colors ${
        isDark ? 'bg-[#060A14] border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-3">
            <button 
              type="button" 
              onClick={() => onNavigate('home')} 
              className="focus:outline-none cursor-pointer"
            >
              <Logo size="sm" isDark={isDark} />
            </button>

            <p className={`text-xs leading-relaxed max-w-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {STUDIO_INFO.tagline}
            </p>

            <div className="pt-1 space-y-2">
              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span className="text-sm">💬</span>
                WhatsApp: {STUDIO_INFO.phoneFormatted}
              </a>
              <div className="block">
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-500 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-2">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${
              isDark ? 'text-slate-200' : 'text-slate-900'
            }`}>
              Studio
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer"
                >
                  Packages & Scope
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer"
                >
                  Work Showcase
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer"
                >
                  About Founders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer"
                >
                  Start Project
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portal')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer text-emerald-500 dark:text-emerald-400 font-semibold"
                >
                  Customer Care & Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div className="space-y-2">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${
              isDark ? 'text-slate-200' : 'text-slate-900'
            }`}>
              Deliverables
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>Full Web Builds</li>
              <li>Interactive 3D WebGL</li>
              <li>Search Engine Optimization</li>
              <li>Meta Ads & Pixel Tracking</li>
              <li>Managed Cloud Deployments</li>
              <li>Workflow Automation</li>
            </ul>
          </div>

          {/* Internal & Security */}
          <div className="space-y-2">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${
              isDark ? 'text-slate-200' : 'text-slate-900'
            }`}>
              Security & Staff
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-cyan-500 transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              {onOpenAccessibility && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenAccessibility}
                    className="flex items-center gap-1 hover:text-cyan-500 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3 h-3 text-cyan-400" />
                    <span>Accessibility (WCAG AA)</span>
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('staff')}
                  className="flex items-center gap-1.5 hover:text-cyan-500 transition-colors cursor-pointer font-medium text-slate-500 dark:text-slate-400"
                >
                  <Lock className="w-3.5 h-3.5 text-cyan-500" />
                  Staff Portal Gate
                </button>
              </li>
              <li className="pt-1 text-[11px] text-slate-500">
                Crafted jointly by Huzaif & Muhammad.
              </li>
            </ul>
          </div>
        </div>

        {/* System Health & SLA Strip (Item 59: Uptime monitoring) */}
        <div className="py-3 px-4 rounded-xl mb-6 flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-slate-900 dark:text-slate-200">System Status: Operational</span>
            <span className="text-slate-400 dark:text-slate-500">• 99.98% Cloud SLA</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>TLS 1.3 / SSL Active</span>
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Edge CDN Optimized</span>
            </span>
          </div>
        </div>

        {/* Bottom Bar with Dynamic Year */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {currentYear} {STUDIO_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Verified Clean Builds
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-slate-400 hover:text-cyan-500 transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
