import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  isDark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', isDark = true }) => {
  const sizeClasses = {
    sm: { box: 'w-8 h-8', vText: 'w-5 h-5', text: 'text-base', subText: 'text-[9px]' },
    md: { box: 'w-10 h-10', vText: 'w-6 h-6', text: 'text-lg sm:text-xl', subText: 'text-[10px]' },
    lg: { box: 'w-14 h-14', vText: 'w-8 h-8', text: 'text-2xl', subText: 'text-xs' }
  }[size];

  return (
    <div className="flex items-center gap-3 select-none group">
      {/* Precision Cyber Polygonal Badge */}
      <div className={`relative ${sizeClasses.box} rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-[1.5px] shadow-lg shadow-blue-600/30 group-hover:shadow-cyan-500/40 transition-all duration-300 group-hover:scale-105`}>
        <div className="w-full h-full bg-[#070C18] rounded-[10px] flex items-center justify-center relative overflow-hidden">
          {/* Subtle neon grid reflection */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-cyan-400/10 pointer-events-none" />
          
          <svg className={`${sizeClasses.vText} text-cyan-400`} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 9 L15 9 L20 27 L25 9 L32 9 L23 32 L17 32 Z" fill="url(#logoGrad)" />
            <polygon points="20,18 17,25 23,25" fill="#38BDF8" opacity="0.9" />
            <defs>
              <linearGradient id="logoGrad" x1="8" y1="9" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" />
                <stop offset="0.5" stopColor="#2563EB" />
                <stop offset="1" stopColor="#818CF8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="flex flex-col text-left leading-tight">
        <span className={`font-display font-extrabold tracking-wider ${sizeClasses.text} ${isDark ? 'text-white' : 'text-slate-900'} group-hover:text-cyan-400 transition-colors`}>
          VAYROX
        </span>
        <span className={`font-mono font-bold uppercase tracking-widest text-cyan-500 dark:text-cyan-400 ${sizeClasses.subText} -mt-0.5 flex items-center gap-1`}>
          DEVELOPMENT <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        </span>
      </div>
    </div>
  );
};
