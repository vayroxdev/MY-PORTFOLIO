import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  isDark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', isDark = true }) => {
  const sizeClasses = {
    sm: { box: 'w-7 h-7', vText: 'w-4 h-4', text: 'text-base', subText: 'text-[9px]' },
    md: { box: 'w-9 h-9', vText: 'w-5 h-5', text: 'text-lg', subText: 'text-[10px]' },
    lg: { box: 'w-12 h-12', vText: 'w-7 h-7', text: 'text-2xl', subText: 'text-xs' }
  }[size];

  return (
    <div className="flex items-center gap-2.5 select-none group">
      {/* Editorial Architectural Monogram */}
      <div 
        className={`relative ${sizeClasses.box} rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-105 border ${
          isDark 
            ? 'bg-[#1C1A18] border-[#2E2C29] text-[#FAF9F6]' 
            : 'bg-[#191919] border-[#191919] text-[#FAF9F6]'
        }`}
      >
        <svg 
          className={`${sizeClasses.vText}`} 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Architectural V with Terracotta Accent */}
          <path 
            d="M4 5L12 20L20 5" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <path 
            d="M12 20L15.5 13" 
            stroke="#B96545" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
        </svg>
      </div>

      <div className="flex flex-col text-left leading-none">
        <span className={`font-serif tracking-tight text-xl font-normal ${
          isDark ? 'text-[#FAF9F6]' : 'text-[#191919]'
        } group-hover:text-[#B96545] transition-colors`}>
          Vayrox
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#B96545] font-semibold mt-0.5">
          Creative Studio
        </span>
      </div>
    </div>
  );
};
