import React, { useState } from 'react';
import { NavPage } from '../types';
import { Logo } from './Logo';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Lock, 
  ArrowUpRight,
  Search,
  MessageSquare,
  Sparkles,
  Layers,
  FolderGit2
} from 'lucide-react';

interface NavbarProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isStaffAuthenticated: boolean;
  onOpenStaffGate: () => void;
  onOpenSearch?: () => void;
  currentLanguage?: string;
  onSelectLanguage?: (lang: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
  isStaffAuthenticated,
  onOpenStaffGate,
  onOpenSearch
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dedicated multi-page navigation links - Updated to "My Projects"
  const navItems: { label: string; href: string; page: NavPage; icon?: any }[] = [
    { label: 'Home', href: '/', page: 'home' },
    { label: 'Services & Pricing', href: '/services', page: 'services' },
    { label: 'My Projects', href: '/work', page: 'work' },
    { label: 'About Founders', href: '/about', page: 'about' },
    { label: 'Customer Care', href: '/portal', page: 'portal' },
    { label: 'Contact', href: '/contact', page: 'contact' },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    page: NavPage
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStaffClick = () => {
    setMobileMenuOpen(false);
    onOpenStaffGate();
  };

  return (
    <div className="sticky top-2 sm:top-4 z-50 w-full px-2 sm:px-6 pointer-events-none">
      {/* Skip to Main Content Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-6 focus:z-50 px-5 py-3 bg-cyan-400 text-slate-950 font-black rounded-xl shadow-2xl pointer-events-auto outline-none ring-4 ring-cyan-500 text-sm"
      >
        Skip to main content
      </a>

      <header
        className={`max-w-7xl mx-auto rounded-2xl sm:rounded-3xl transition-all duration-300 pointer-events-auto border ${
          isDark 
            ? 'bg-[#090F20]/90 backdrop-blur-xl border-slate-700/60 shadow-2xl shadow-black/60 text-white' 
            : 'bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-xl shadow-slate-300/40 text-slate-800'
        } px-3.5 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-6`}
      >
        {/* Left: macOS Window Control Dots + Brand Logo */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden lg:flex items-center gap-2 pl-0.5">
            <span 
              title="Close window"
              className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/60 shadow-xs hover:opacity-80 cursor-pointer transition-opacity" 
            />
            <span 
              title="Minimize"
              className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/60 shadow-xs hover:opacity-80 cursor-pointer transition-opacity" 
            />
            <span 
              title="Maximize"
              className="w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/60 shadow-xs hover:opacity-80 cursor-pointer transition-opacity" 
            />
          </div>

          <div className="hidden lg:block h-6 w-[1px] bg-slate-300 dark:bg-slate-700/70" />

          {/* Logo with Home navigation - Bigger and Prominent */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center focus:outline-none cursor-pointer group transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Vayrox Development Home"
          >
            <Logo size="md" isDark={isDark} />
          </a>
        </div>

        {/* Center: Bigger, Spacious Navigation Bar with Polished Hover & Glow */}
        <nav
          aria-label="Main Navigation"
          className={`hidden lg:flex items-center gap-1.5 p-1.5 rounded-2xl border transition-all ${
            isDark 
              ? 'bg-slate-900/70 border-slate-700/70 shadow-inner' 
              : 'bg-slate-100/90 border-slate-200 shadow-inner'
          }`}
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.page)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold tracking-tight transition-all duration-200 cursor-pointer min-h-[44px] flex items-center justify-center group ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-600/30 scale-[1.02]'
                    : isDark
                    ? 'text-slate-200 hover:text-white hover:bg-slate-800/90 hover:scale-[1.03]'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/90 hover:scale-[1.03]'
                }`}
              >
                {/* Active or Hover Indicator */}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-1 bg-cyan-300 rounded-full shadow-sm" />
                )}

                <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                  {item.page === 'work' && <FolderGit2 className="w-4 h-4 text-cyan-300" />}
                  <span>{item.label}</span>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Big Action Buttons, Search, Theme Toggle, WhatsApp & CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Trigger Button (Ctrl+K) - Bigger Touch Target */}
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className={`h-11 px-3 sm:px-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-2 font-semibold text-xs shadow-xs focus-visible:ring-2 focus-visible:ring-cyan-500 outline-none hover:scale-105 ${
                isDark
                  ? 'bg-slate-800/90 border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-300/80 text-slate-700 hover:bg-white hover:text-slate-950'
              }`}
              title="Search Site (Ctrl + K)"
              aria-label="Open Search (Ctrl+K)"
            >
              <Search className="w-4 h-4 text-cyan-400" />
              <kbd className="hidden xl:inline px-2 py-0.5 rounded-md bg-slate-900 text-[11px] font-mono font-bold text-slate-300 border border-slate-700">
                ⌘K
              </kbd>
            </button>
          )}

          {/* Theme Toggle Button - Bigger Touch Target */}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`w-11 h-11 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-center shadow-xs focus-visible:ring-2 focus-visible:ring-cyan-500 outline-none hover:scale-105 ${
              isDark
                ? 'bg-slate-800/90 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-slate-100 border-slate-300/80 text-slate-800 hover:bg-white'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle visual theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-800" />}
          </button>

          {/* WhatsApp Button - Big and Easy to Click */}
          <a
            href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20saw%20your%20projects%20and%20I%20am%20interested%20in%20building%20a%20website%20with%20Vayrox%20Development."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-11 px-4 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/25 transition-all duration-200 cursor-pointer hover:scale-105 shadow-xs"
            title="Chat directly on WhatsApp"
          >
            <span className="text-base">💬</span>
            <span className="hidden md:inline">WhatsApp</span>
          </a>

          {/* Start Project CTA - Big High-Impact Button */}
          <a
            href="/contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hidden sm:inline-flex items-center gap-2 h-11 px-5 rounded-2xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-600/30 transition-all duration-200 cursor-pointer hover:scale-105"
          >
            <span>Start Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Mobile Menu Hamburger - Big and Easy to Tap */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden w-11 h-11 rounded-2xl border flex items-center justify-center cursor-pointer transition-transform duration-200 active:scale-95 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-100'
                : 'bg-white border-slate-300 text-slate-800 shadow-xs'
            }`}
            aria-label="Toggle Mobile Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer with Extra Large, High-Contrast Touch Targets */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden max-w-7xl mx-auto mt-2.5 rounded-3xl p-4 border shadow-2xl pointer-events-auto transition-all ${
            isDark
              ? 'bg-[#090F20]/95 backdrop-blur-2xl border-slate-800 text-slate-100 ring-1 ring-white/10'
              : 'bg-white/95 backdrop-blur-2xl border-slate-200 text-slate-900'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.page)}
                  className={`px-4 py-3.5 rounded-2xl text-sm font-bold flex items-center justify-between cursor-pointer transition-all min-h-[48px] ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-600/30'
                      : isDark
                      ? 'bg-slate-800/80 text-slate-200 hover:bg-slate-800'
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.page === 'work' && <FolderGit2 className="w-4 h-4 text-cyan-400" />}
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </a>
              );
            })}
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
            {onOpenSearch && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className={`w-full py-3.5 px-4 rounded-2xl text-sm font-bold text-center border flex items-center justify-center gap-2.5 min-h-[48px] ${
                  isDark ? 'bg-slate-800/90 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <Search className="w-4 h-4 text-cyan-400" />
                <span>Search Pages &amp; Packages (Ctrl + K)</span>
              </button>
            )}

            <a
              href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20saw%20your%20projects%20and%20I%20want%20to%20build%20a%20website%20with%20Vayrox%20Development."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-2xl text-sm font-bold text-center bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 min-h-[48px]"
            >
              <span className="text-lg">💬</span>
              <span>Chat Directly on WhatsApp</span>
            </a>

            <div className="flex items-center justify-between gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleStaffClick}
                className="flex-1 px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 bg-slate-500/10 text-cyan-400 border border-cyan-500/20 min-h-[44px]"
              >
                <Lock className="w-4 h-4" />
                <span>Staff Portal</span>
              </button>

              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="flex-1 px-4 py-3 rounded-2xl text-xs font-bold text-center bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center gap-1 min-h-[44px]"
              >
                <span>Start Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
