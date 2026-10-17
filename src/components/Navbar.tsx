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
  MessageSquareText,
  Sparkles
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

  // Studio navigation items
  const navItems: { label: string; href: string; page: NavPage }[] = [
    { label: 'Home', href: '/', page: 'home' },
    { label: 'Work', href: '/work', page: 'work' },
    { label: 'Services', href: '/services', page: 'services' },
    { label: 'About Us', href: '/about', page: 'about' },
    { label: 'Process', href: '/services', page: 'services' },
    { label: 'FAQ', href: '/faq', page: 'faq' },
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

  return (
    <div className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-2 transition-all">
      {/* Skip to Main Content Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-6 focus:z-50 px-4 py-2 bg-[#B96545] text-white font-medium rounded-md shadow-md text-sm"
      >
        Skip to main content
      </a>

      <header
        className={`max-w-6xl mx-auto rounded-2xl transition-all duration-200 border ${
          isDark 
            ? 'bg-[#161514]/90 backdrop-blur-md border-[#2B2927] text-[#FAF9F6] shadow-sm' 
            : 'bg-[#FFFFFF]/90 backdrop-blur-md border-[#E7E3DD] text-[#191919] shadow-sm'
        } px-4 sm:px-6 py-3 flex items-center justify-between gap-4`}
      >
        {/* Left: Brand Identity & Studio Availability Status */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center focus:outline-none cursor-pointer"
            aria-label="Vayrox Creative Studio Home"
          >
            <Logo size="md" isDark={isDark} />
          </a>

          {/* Studio status indicator */}
          <div className="hidden md:flex items-center gap-2 pl-3 border-l border-[#E7E3DD] dark:border-[#2B2927] text-[11px] font-mono text-[#6E6861] dark:text-[#9E978E]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B96545]" />
            <span>Available for new projects</span>
          </div>
        </div>

        {/* Center: Editorial Nav Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.page)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#B96545] font-semibold bg-[#B96545]/10'
                    : isDark
                    ? 'text-[#C9C4BC] hover:text-[#FAF9F6] hover:bg-[#201F1D]'
                    : 'text-[#504B45] hover:text-[#191919] hover:bg-[#F4F1EA]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Inquiry CTA + Search + Staff + Theme */}
        <div className="flex items-center gap-2">
          {/* Quick Start Project CTA */}
          <button
            type="button"
            onClick={() => {
              onNavigate('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#B96545] hover:bg-[#A15234] text-white transition-all shadow-xs cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Search Trigger Button */}
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? 'border-[#2B2927] bg-[#1E1D1B] text-[#C9C4BC] hover:text-[#FAF9F6] hover:border-[#3D3A36]'
                  : 'border-[#E7E3DD] bg-[#F8F6F1] text-[#6E6861] hover:text-[#191919] hover:border-[#D1CCC4]'
              }`}
              title="Search (Ctrl + K)"
              aria-label="Search Studio"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          {/* Staff Vault Gate */}
          <button
            type="button"
            onClick={onOpenStaffGate}
            className={`relative w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              isStaffAuthenticated
                ? 'border-[#B96545] bg-[#B96545]/15 text-[#B96545]'
                : isDark
                ? 'border-[#2B2927] bg-[#1E1D1B] text-[#9E978E] hover:text-[#FAF9F6]'
                : 'border-[#E7E3DD] bg-[#F8F6F1] text-[#827C74] hover:text-[#191919]'
            }`}
            title={isStaffAuthenticated ? 'Staff Vault (Active)' : 'Staff Gate'}
            aria-label="Staff Access"
          >
            <Lock className="w-3.5 h-3.5" />
            {isStaffAuthenticated && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#B96545]" />
            )}
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              isDark
                ? 'border-[#2B2927] bg-[#1E1D1B] text-[#D8D2C7] hover:text-[#FAF9F6]'
                : 'border-[#E7E3DD] bg-[#F8F6F1] text-[#504B45] hover:text-[#191919]'
            }`}
            title={isDark ? 'Switch to warm light' : 'Switch to studio dark'}
            aria-label="Toggle visual theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#E29D52]" /> : <Moon className="w-4 h-4 text-[#504B45]" />}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              isDark
                ? 'border-[#2B2927] bg-[#1E1D1B] text-[#FAF9F6]'
                : 'border-[#E7E3DD] bg-[#F8F6F1] text-[#191919]'
            }`}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden max-w-6xl mx-auto mt-2 rounded-xl p-4 border transition-all ${
            isDark
              ? 'bg-[#181716] border-[#2B2927] text-[#FAF9F6] shadow-xl'
              : 'bg-[#FFFFFF] border-[#E7E3DD] text-[#191919] shadow-xl'
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, 'home')}
              className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'home'
                  ? 'bg-[#B96545]/10 text-[#B96545] font-semibold'
                  : 'hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Home
            </a>
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.page)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#B96545]/10 text-[#B96545] font-semibold'
                      : 'hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B96545]" />
                </a>
              );
            })}
          </div>

          <div className="mt-3 pt-3 border-t border-[#E7E3DD] dark:border-[#2B2927] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold bg-[#B96545] text-white flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <span>Start a Project with Huzaif &amp; Muhammad</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20saw%20your%20studio%20portfolio%20and%20would%20like%20to%20discuss%20a%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium text-center border flex items-center justify-center gap-1.5 ${
                isDark
                  ? 'border-[#2B2927] bg-[#1E1D1B] text-[#FAF9F6]'
                  : 'border-[#E7E3DD] bg-[#F8F6F1] text-[#191919]'
              }`}
            >
              <MessageSquareText className="w-3.5 h-3.5 text-[#B96545]" />
              <span>WhatsApp Direct: 0327 8280873</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
