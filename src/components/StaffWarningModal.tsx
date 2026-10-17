import React from 'react';
import { ShieldAlert, ArrowLeft, KeyRound, AlertTriangle, X } from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../data/i18n';

interface StaffWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmStaff: () => void;
  isDark?: boolean;
  currentLanguage: LanguageCode;
}

export const StaffWarningModal: React.FC<StaffWarningModalProps> = ({
  isOpen,
  onClose,
  onConfirmStaff,
  currentLanguage
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-[rgba(234,228,218,0.14)] bg-[#151412] text-[#EAE4DA] shadow-2xl transition-all"
      >
        {/* Close Button Top Right */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#A59C90] hover:text-[#EAE4DA] hover:bg-[#1C1A17] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-[#C66A3B]/15 border border-[#C66A3B]/30 flex items-center justify-center text-[#C66A3B] shrink-0">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C66A3B]/10 border border-[#C66A3B]/20 text-[10px] font-mono font-medium uppercase tracking-wider text-[#C66A3B] mb-1">
              <AlertTriangle className="w-3 h-3" />
              Restricted Area
            </div>
            <h2 className="font-serif text-xl sm:text-2xl text-[#EAE4DA]">
              {t.staffModal.warningTitle}
            </h2>
          </div>
        </div>

        {/* Explanation Text */}
        <div className="space-y-3 mb-6">
          <p className="text-sm leading-relaxed text-[#A59C90]">
            {t.staffModal.warningSubtitle}
          </p>

          <div className="p-3.5 rounded-xl border border-[rgba(234,228,218,0.1)] bg-[#1C1A17] text-xs leading-relaxed text-[#A59C90]">
            <span className="font-semibold text-[#C66A3B]">For Clients &amp; Visitors:</span> If you are looking to hire Huzaif and Muhammad, view our services, or start a project, please click <strong className="text-[#EAE4DA]">Go Back</strong> to return to our public studio website.
          </div>
        </div>

        {/* Two Decisive Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {/* Button 1: Staff Continue */}
          <button
            type="button"
            onClick={onConfirmStaff}
            className="flex-1 px-5 py-3 rounded-xl font-sans font-semibold text-xs bg-[#C66A3B] hover:bg-[#A94E26] text-white shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>{t.staffModal.btnContinue}</span>
          </button>

          {/* Button 2: Client Go Back */}
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-5 py-3 rounded-xl font-sans font-semibold text-xs border border-[rgba(234,228,218,0.14)] bg-[#1C1A17] hover:bg-[#201F1B] text-[#EAE4DA] flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{t.staffModal.btnGoBack}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
