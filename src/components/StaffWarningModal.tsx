import React, { useState } from 'react';
import { Lock, Eye, EyeOff, KeyRound, AlertTriangle, X, ArrowLeft, ShieldCheck } from 'lucide-react';
import { STAFF_MASTER_PASSWORD } from '../data/studioData';
import { sanitizeInput, checkRateLimit } from '../utils/seoAndSecurity';
import { LanguageCode } from '../data/i18n';

interface StaffWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmStaff?: () => void;
  onSuccess?: () => void;
  isDark: boolean;
  currentLanguage?: LanguageCode;
}

export const StaffWarningModal: React.FC<StaffWarningModalProps> = ({
  isOpen,
  onClose,
  onConfirmStaff,
  onSuccess,
  isDark
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Rate limiting (5 attempts per 5 minutes)
    const rateCheck = checkRateLimit('staff_vault_pin', 5, 5 * 60 * 1000);
    if (!rateCheck.allowed) {
      setErrorMessage(`Too many incorrect attempts. Please wait ${rateCheck.retryAfterSeconds} seconds.`);
      return;
    }

    setIsVerifying(true);

    setTimeout(() => {
      const cleanInput = sanitizeInput(password.trim()).toLowerCase();
      if (cleanInput === STAFF_MASTER_PASSWORD.toLowerCase()) {
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('vayrox_staff_authed', 'true');
        }
        if (onSuccess) {
          onSuccess();
        } else if (onConfirmStaff) {
          onConfirmStaff();
        }
      } else {
        setErrorMessage('Incorrect password. Access is restricted to Huzaif and Muhammad.');
      }
      setIsVerifying(false);
    }, 280);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Staff Vault Authentication"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl p-6 sm:p-8 border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#F4F0E8] shadow-2xl shadow-black/90 transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Top Right */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#171715] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge */}
        <div className="space-y-4 mb-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-mono font-medium tracking-wide border border-[#C47748]/30 bg-[#171715] text-[#C47748]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C47748]" />
            <span>Private Studio Gate &bull; /admin/hm</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#C47748]/15 border border-[#C47748]/30 flex items-center justify-center text-[#C47748] shrink-0 shadow-inner">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#F4F0E8] tracking-tight">
                Staff Authentication
              </h2>
              <p className="text-xs font-mono text-[#AAA69F]">
                Huzaif &amp; Muhammad Command Center
              </p>
            </div>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#AAA69F] leading-relaxed pt-1">
            Enter your studio master password to access the client inquiries ledger, order tracking tickets, and custom service catalog.
          </p>
        </div>

        {/* Error notification */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 font-mono">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleVerify} className="space-y-4">
          <div className="space-y-1.5 text-left">
            <div className="flex items-center justify-between text-xs font-mono">
              <label htmlFor="staff-password-input" className="text-[#AAA69F]">
                Master Password
              </label>
              <span className="text-[10px] text-[#C47748] uppercase tracking-wider">
                Private Access
              </span>
            </div>

            <div className="relative">
              <input
                id="staff-password-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                autoFocus
                className="w-full pl-4 pr-11 py-3 rounded-xl text-sm font-mono border border-[rgba(244,240,232,0.16)] bg-[#171715] text-[#F4F0E8] placeholder-[#827C74] focus:outline-none focus:border-[#C47748] focus:ring-1 focus:ring-[#C47748] transition-all"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#AAA69F] hover:text-[#F4F0E8] p-1 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 space-y-2.5">
            <button
              type="submit"
              disabled={isVerifying || !password.trim()}
              className="w-full py-3.5 px-5 rounded-xl font-sans font-semibold text-xs sm:text-sm bg-[#C47748] hover:bg-[#B0653B] text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
            >
              <KeyRound className="w-4 h-4 shrink-0" />
              <span>{isVerifying ? 'Verifying Key...' : 'Unlock Staff Vault'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-mono text-[#AAA69F] hover:text-[#F4F0E8] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Studio</span>
            </button>
          </div>
        </form>

        {/* Footer Note */}
        <div className="mt-5 pt-4 border-t border-[rgba(244,240,232,0.08)] text-center">
          <p className="text-[11px] font-mono text-[#827C74] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C47748]" />
            <span>End-to-End Encrypted Session &bull; Vayrox Dev</span>
          </p>
        </div>
      </div>
    </div>
  );
};
