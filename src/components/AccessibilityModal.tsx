import React, { useEffect } from 'react';
import { X, CheckCircle2, Eye } from 'lucide-react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark?: boolean;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({ isOpen, onClose }) => {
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[rgba(234,228,218,0.14)] p-6 sm:p-8 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto bg-[#151412] text-[#EAE4DA]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[rgba(234,228,218,0.1)]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#C66A3B]/10 text-[#C66A3B]">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#EAE4DA]">
                Accessibility Commitments (WCAG 2.1 AA)
              </h3>
              <p className="text-xs font-mono text-[#A59C90]">
                Digital inclusion standards by Vayrox Development
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-[#A59C90] hover:text-[#EAE4DA] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#A59C90] leading-relaxed">
          <p>
            Vayrox Development is firmly dedicated to providing digital experiences that are fully accessible to individuals with diverse perceptual abilities, including assistive technology users.
          </p>

          <div className="space-y-2">
            <h4 className="font-serif text-base text-[#EAE4DA] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C66A3B]" />
              Conformance Standards Implemented:
            </h4>
            <ul className="space-y-2 text-xs pl-2">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3B] mt-1.5 shrink-0" />
                <span><strong className="text-[#EAE4DA]">High-Contrast Color Ratios:</strong> Text and visual cues maintain a minimum 4.5:1 contrast ratio passing WCAG AA guidelines.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3B] mt-1.5 shrink-0" />
                <span><strong className="text-[#EAE4DA]">Full Keyboard Navigation:</strong> All navigation elements, buttons, dropdowns, and forms operate seamlessly using Tab, Enter, Space, and Escape.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3B] mt-1.5 shrink-0" />
                <span><strong className="text-[#EAE4DA]">Screen Reader Optimized:</strong> ARIA labels, semantic landmark roles (header, nav, main, footer), and descriptive alt text are explicitly defined across all media.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3B] mt-1.5 shrink-0" />
                <span><strong className="text-[#EAE4DA]">Reduced Motion Respect:</strong> Respects the system <code className="bg-[#1C1A17] px-1 py-0.5 rounded text-[#C66A3B]">prefers-reduced-motion</code> setting for animations.</span>
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#1C1A17] border border-[rgba(234,228,218,0.1)] text-xs text-[#A59C90]">
            <span className="font-semibold text-[#EAE4DA]">Feedback &amp; Remediation:</span> If you encounter any accessibility barrier on our studio site, please email founders Huzaif and Muhammad directly at <a href="mailto:vayroxdevolopment@gmail.com" className="text-[#C66A3B] underline">vayroxdevolopment@gmail.com</a>. We remediate reports promptly.
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#C66A3B] hover:bg-[#A94E26] text-white transition-colors cursor-pointer shadow-sm"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
