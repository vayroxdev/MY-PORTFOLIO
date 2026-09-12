import React, { useEffect } from 'react';
import { X, CheckCircle2, Eye, Keyboard, Sparkles } from 'lucide-react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({ isOpen, onClose, isDark }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Accessibility Statement"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-xl rounded-2xl border p-6 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto ${
          isDark ? 'bg-[#090F1F] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg">
                Accessibility Statement (WCAG 2.1 AA)
              </h3>
              <p className="text-xs text-slate-400">
                Digital inclusion commitments by Vayrox Development
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-300 dark:text-slate-300">
          <p className="leading-relaxed">
            Vayrox Development is firmly dedicated to providing digital experiences that are fully accessible to individuals with diverse perceptual abilities, including assistive technology users.
          </p>

          <div className="space-y-2">
            <h4 className="font-semibold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Conformance Standards Implemented:
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400 pl-2">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span><strong>High-Contrast Color Ratios:</strong> Text and visual cues maintain a minimum 4.5:1 contrast ratio passing WCAG AA guidelines.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span><strong>Full Keyboard Navigation:</strong> All navigation docks, buttons, dropdowns, and forms operate seamlessly using Tab, Enter, Space, and Escape.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span><strong>Screen Reader Optimized:</strong> ARIA labels, semantic landmark roles (header, nav, main, footer), and descriptive alt text are explicitly defined across all media.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span><strong>RTL Language Direction:</strong> Right-to-Left orientation support for Urdu and Arabic ensuring native reading hierarchy.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span><strong>Reduced Motion Respect:</strong> Respects the system <code>prefers-reduced-motion</code> setting for subtle animations.</span>
              </li>
            </ul>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-xs">
            <span className="font-semibold text-white">Feedback & Remediation:</span> If you encounter any accessibility barrier on our studio site, please email founders Huzaif and Muhammad directly at <a href="mailto:vayroxdevolopment@gmail.com" className="text-cyan-400 underline">vayroxdevolopment@gmail.com</a>. We remediate reports within 24 business hours.
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
