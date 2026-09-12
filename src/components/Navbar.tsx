import React, { useState, useEffect, useRef } from 'react';
import { NavPage } from '../types';
import { Logo } from './Logo';
import { 
  LanguageCode, 
  SUPPORTED_LANGUAGES, 
  TRANSLATIONS 
} from '../data/i18n';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Lock, 
  Globe, 
  Check, 
  ArrowUpRight,
  ShieldAlert,
  ChevronDown,
  Search
} from 'lucide-react';

interface NavbarProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isStaffAuthenticated: boolean;
  currentLanguage: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  onOpenStaffGate: () => void;
  onOpenSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
  isStaffAuthenticated,
  currentLanguage,
  onSelectLanguage,
  onOpenStaffGate,
  onOpenSearch
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[currentLanguage];

  // Close lang dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { label: string; page: NavPage }[] = [
    { label: t.nav.home, page: 'home' },
    { label: t.nav.services, page: 'services' },
    { label: t.nav.work, page: 'work' },
    { label: t.nav.about, page: 'about' },
    { label: 'Customer Care & Orders', page: 'portal' },
    { label: t.nav.contact, page: 'contact' },
  ];

  const handleNavClick = (page: NavPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStaffClick = () => {
    setMobileMenuOpen(false);
    onOpenStaffGate();
  };

  const currentLangObj = SUPPORTED_LANGUAGES.find(l => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="sticky top-2 sm:top-3 z-50 w-full px-2 sm:px-4 pointer-events-none">
      {/* Skip to Main Content Link for WCAG Keyboard Navigation (Item 46) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 px-4 py-2 bg-cyan-500 text-slate-950 font-bold rounded-xl shadow-xl pointer-events-auto outline-none ring-2 ring-white text-xs"
      >
        Skip to main content
      </a>

      <header
        className={`max-w-6xl mx-auto rounded-2xl transition-all duration-300 pointer-events-auto ${
          isDark ? 'mac-dock-dark text-white' : 'mac-dock-light text-slate-800'
        } px-3 sm:px-5 py-2.5 flex items-center justify-between`}
      >
        {/* Left: macOS Window Dots + Brand Logo */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* macOS Window Control Dots */}
          <div className="hidden sm:flex items-center gap-1.5 pl-0.5">
            <span 
              title="Close window"
              className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50 shadow-sm hover:opacity-80 cursor-pointer transition-opacity" 
            />
            <span 
              title="Minimize"
              className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50 shadow-sm hover:opacity-80 cursor-pointer transition-opacity" 
            />
            <span 
              title="Maximize"
              className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50 shadow-sm hover:opacity-80 cursor-pointer transition-opacity" 
            />
          </div>

          <div className="hidden sm:block h-5 w-[1px] bg-slate-400/20 dark:bg-slate-700/50" />

          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center focus:outline-none cursor-pointer"
          >
            <Logo size="sm" isDark={isDark} />
          </button>
        </div>

        {/* Center: MacBook Dock Navigation Items */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-200/50 dark:bg-slate-800/40 p-1 rounded-xl border border-slate-300/40 dark:border-white/5">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer relative ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : isDark
                    ? 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Language Dropdown, Theme Toggle, Staff Button & Contact Mini CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Selector Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-800/70 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
              title="Select Language"
            >
              <span className="text-sm leading-none">{currentLangObj.flag}</span>
              <span className="hidden sm:inline font-mono text-[11px] uppercase">{currentLangObj.code}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>

            {langDropdownOpen && (
              <div
                className={`absolute right-0 mt-2 w-44 rounded-xl shadow-2xl border p-1.5 z-50 ${
                  isDark
                    ? 'bg-[#0B1328] border-slate-700 text-slate-200'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Select Language
                </div>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      onSelectLanguage(lang.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      currentLanguage === lang.code
                        ? 'bg-blue-600 text-white font-semibold'
                        : isDark
                        ? 'hover:bg-slate-800 text-slate-300 hover:text-white'
                        : 'hover:bg-slate-100 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.nativeLabel}</span>
                    </span>
                    {currentLanguage === lang.code && (
                      <Check className="w-3.5 h-3.5" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Trigger Button (Item 47 / Ctrl+K) */}
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-cyan-500 outline-none ${
                isDark
                  ? 'bg-slate-800/70 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
              title="Search Site (Ctrl + K)"
              aria-label="Open Search (Ctrl+K)"
            >
              <Search className="w-4 h-4" />
              <kbd className="hidden xl:inline px-1.5 py-0.2 rounded bg-slate-800 dark:bg-slate-900 text-[10px] font-mono text-slate-400 border border-slate-700">
                ⌘K
              </kbd>
            </button>
          )}

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-cyan-500 outline-none ${
              isDark
                ? 'bg-slate-800/70 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-blue-600" />}
          </button>

          {/* Staff Lock Gatekeeper Button */}
          <button
            type="button"
            onClick={handleStaffClick}
            className={`px-2 sm:px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
              isStaffAuthenticated
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                : isDark
                ? 'bg-slate-800/50 border-slate-700/70 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-400'
            }`}
            title="Internal Staff Vault"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden lg:inline text-[11px]">{t.nav.staff}</span>
            {isStaffAuthenticated && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </button>

          {/* WhatsApp Direct Action Button */}
          <a
            href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20am%20interested%20in%20building%20a%20website%20with%20Vayrox%20Development."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer"
            title="Chat on WhatsApp"
          >
            <span className="text-sm">💬</span>
            <span className="text-[11px]">WhatsApp</span>
          </a>

          {/* Start Project CTA */}
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-md shadow-blue-600/30 transition-all cursor-pointer"
          >
            <span>{t.nav.startProject}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-1.5 rounded-xl border cursor-pointer ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
            aria-label="Toggle Mobile Navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer (Compact & Snappy) */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden max-w-6xl mx-auto mt-2 rounded-2xl p-3 border shadow-2xl pointer-events-auto transition-all ${
            isDark
              ? 'bg-[#090F1F] border-slate-800 text-slate-100'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNavClick(item.page)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-center cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : isDark
                      ? 'bg-slate-800/60 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
            {onOpenSearch && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className={`w-full py-2 px-3 rounded-xl text-xs font-semibold text-center border flex items-center justify-center gap-2 ${
                  isDark ? 'bg-slate-800/60 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <Search className="w-3.5 h-3.5 text-cyan-400" />
                <span>Search Pages & Packages (Ctrl + K)</span>
              </button>
            )}

            <a
              href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20am%20interested%20in%20building%20a%20website%20with%20Vayrox%20Development."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-xl text-xs font-bold text-center bg-emerald-500 text-slate-950 flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20"
            >
              <span className="text-sm">💬</span>
              <span>Chat Directly on WhatsApp</span>
            </a>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleStaffClick}
                className="flex-1 px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 bg-slate-500/10 text-cyan-400 border border-cyan-500/20"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{t.nav.staff}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="flex-1 px-3 py-2 rounded-xl text-xs font-bold text-center bg-blue-600 text-white shadow-md shadow-blue-600/30"
              >
                {t.nav.startProject}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
