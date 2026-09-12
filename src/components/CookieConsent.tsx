import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, Check, X, Settings } from 'lucide-react';

interface CookieConsentProps {
  isDark: boolean;
  onOpenPrivacy: () => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ isDark, onOpenPrivacy }) => {
  const [consentState, setConsentState] = useState<'granted' | 'essential' | 'pending'>(() => {
    const saved = localStorage.getItem('vayrox_cookie_consent');
    if (saved === 'granted' || saved === 'essential') return saved;
    return 'pending';
  });

  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  if (consentState !== 'pending') return null;

  const handleAcceptAll = () => {
    localStorage.setItem('vayrox_cookie_consent', 'granted');
    localStorage.setItem('vayrox_analytics_enabled', 'true');
    setConsentState('granted');
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('vayrox_cookie_consent', 'essential');
    localStorage.setItem('vayrox_analytics_enabled', 'false');
    setConsentState('essential');
  };

  const handleSaveCustom = () => {
    const status = analyticsEnabled ? 'granted' : 'essential';
    localStorage.setItem('vayrox_cookie_consent', status);
    localStorage.setItem('vayrox_analytics_enabled', analyticsEnabled ? 'true' : 'false');
    setConsentState(status);
  };

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div
        className={`p-5 rounded-2xl border shadow-2xl backdrop-blur-xl space-y-4 ${
          isDark
            ? 'bg-[#0A1022]/95 border-slate-700/80 text-slate-200'
            : 'bg-white/95 border-slate-200 text-slate-800 shadow-slate-900/10'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-display font-bold text-sm tracking-tight flex items-center gap-1.5">
              Privacy & Cookie Preferences
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                GDPR & CCPA
              </span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We use minimal essential local cookies to remember your theme and language preferences, alongside privacy-friendly analytics to measure page load performance.
            </p>
          </div>
        </div>

        {showCustomize && (
          <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-200">Strictly Necessary</div>
                <div className="text-[11px] text-slate-400">Theme, session security, CSRF protection</div>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Always Active</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
              <div>
                <div className="font-semibold text-slate-200">Performance & Analytics</div>
                <div className="text-[11px] text-slate-400">Anonymized traffic & Google Analytics 4</div>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="w-4 h-4 rounded text-cyan-500 focus:ring-cyan-500"
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onOpenPrivacy()}
            className="text-[11px] text-slate-400 hover:text-cyan-400 underline underline-offset-2 transition-colors cursor-pointer"
          >
            Read Privacy Policy
          </button>

          <div className="flex items-center gap-2">
            {!showCustomize ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowCustomize(true)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 text-slate-300 hover:bg-slate-800/60 transition-colors cursor-pointer"
                >
                  Options
                </button>
                <button
                  type="button"
                  onClick={handleEssentialOnly}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 text-slate-300 hover:bg-slate-800/60 transition-colors cursor-pointer"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-md shadow-cyan-500/20 cursor-pointer"
                >
                  Accept All
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all cursor-pointer"
              >
                Save Preferences
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
