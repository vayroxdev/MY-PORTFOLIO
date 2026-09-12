import React from 'react';
import { ShieldAlert, ArrowLeft, KeyRound, AlertTriangle, X } from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../data/i18n';

interface StaffWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmStaff: () => void;
  isDark: boolean;
  currentLanguage: LanguageCode;
}

export const StaffWarningModal: React.FC<StaffWarningModalProps> = ({
  isOpen,
  onClose,
  onConfirmStaff,
  isDark,
  currentLanguage
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[currentLanguage];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className={`relative w-full max-w-lg rounded-3xl p-6 sm:p-8 border shadow-2xl transition-all ${
          isDark
            ? 'bg-[#090F1F] border-cyan-500/30 text-white shadow-cyan-500/10'
            : 'bg-white border-slate-300 text-slate-900 shadow-xl'
        }`}
      >
        {/* Close Button Top Right */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-500 mb-1">
              <AlertTriangle className="w-3 h-3" />
              Restricted Area
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
              {t.staffModal.warningTitle}
            </h2>
          </div>
        </div>

        {/* Explanation Text */}
        <div className="space-y-3 mb-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.staffModal.warningSubtitle}
          </p>

          <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
            isDark 
              ? 'bg-slate-800/40 border-slate-700/60 text-slate-400' 
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}>
            <span className="font-semibold text-cyan-500">For Clients & Visitors:</span> If you are looking to hire Huzaif and Muhammad, view our services, or start a project, please click <strong className="text-slate-800 dark:text-slate-200">Go Back</strong> to return to our main site.
          </div>
        </div>

        {/* Two Decisive Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {/* Button 1: Staff Continue */}
          <button
            type="button"
            onClick={onConfirmStaff}
            className="flex-1 px-5 py-3 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>{t.staffModal.btnContinue}</span>
          </button>

          {/* Button 2: Client Go Back */}
          <button
            type="button"
            onClick={onClose}
            className={`flex-1 px-5 py-3 rounded-xl font-display font-semibold text-xs border flex items-center justify-center gap-2 cursor-pointer transition-all ${
              isDark
                ? 'border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200'
                : 'border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800'
            }`}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{t.staffModal.btnGoBack}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
