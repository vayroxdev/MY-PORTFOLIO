import React from 'react';
import { NavPage } from '../types';
import { STUDIO_INFO } from '../data/studioData';
import { Logo } from './Logo';
import { Mail, ArrowUpRight, ShieldCheck, Eye, CheckCircle2, MessageSquare, Facebook, Instagram } from 'lucide-react';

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
        isDark ? 'bg-[#141413] border-[#2B2927] text-[#9E978E]' : 'bg-[#FAF9F6] border-[#E7E3DD] text-[#6E6861]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <button 
              type="button" 
              onClick={() => onNavigate('home')} 
              className="focus:outline-none cursor-pointer"
            >
              <Logo size="md" isDark={isDark} />
            </button>

            <p className="text-xs sm:text-sm leading-relaxed max-w-sm text-[#6E6861] dark:text-[#9E978E]">
              {STUDIO_INFO.tagline}
            </p>

            <div className="pt-1 space-y-2 text-xs font-mono">
              <div>
                <a
                  href={STUDIO_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#B96545] hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp: {STUDIO_INFO.phoneFormatted}</span>
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-[#504B45] dark:text-[#D8D2C7] hover:text-[#B96545] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </div>

              {/* F12: Social Links (hidden if URL is empty) */}
              {(STUDIO_INFO.facebookUrl || STUDIO_INFO.instagramUrl) && (
                <div className="flex items-center gap-2 pt-2">
                  {STUDIO_INFO.facebookUrl && (
                    <a
                      href={STUDIO_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md border border-[rgba(244,240,232,0.1)] hover:text-[#B96545] transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {STUDIO_INFO.instagramUrl && (
                    <a
                      href={STUDIO_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md border border-[rgba(244,240,232,0.1)] hover:text-[#B96545] transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#191919] dark:text-[#FAF9F6]">
              Studio
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer"
                >
                  Selected Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer"
                >
                  Services &amp; Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer"
                >
                  About Founders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portal')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer text-[#B96545] font-semibold"
                >
                  Client Care &amp; Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#191919] dark:text-[#FAF9F6]">
              Craft &amp; Focus
            </h4>
            <ul className="space-y-2 text-xs text-[#6E6861] dark:text-[#9E978E]">
              <li>Business Platforms</li>
              <li>Branded &amp; Themed Sites</li>
              <li>Interactive 3D Experiences</li>
              <li>n8n WhatsApp Automations</li>
              <li>Custom Admin Control Panels</li>
              <li>Managed Cloud Edge Hosting</li>
            </ul>
          </div>

          {/* Legal & Standards */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#191919] dark:text-[#FAF9F6]">
              Standards
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#B96545] transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              {onOpenAccessibility && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenAccessibility}
                    className="flex items-center gap-1 hover:text-[#B96545] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3 h-3 text-[#B96545]" />
                    <span>Accessibility (WCAG AA)</span>
                  </button>
                </li>
              )}
              <li className="pt-2 text-[11px] font-mono text-[#827C74]">
                Huzaif &amp; Muhammad &bull; Independent Studio
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Dynamic Year */}
        <div className="pt-6 border-t border-[#E7E3DD] dark:border-[#2B2927] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} {STUDIO_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-[#6E6861] dark:text-[#9E978E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B96545]" />
              <span>Independent Web Studio</span>
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-[#6E6861] dark:text-[#9E978E] hover:text-[#B96545] transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
