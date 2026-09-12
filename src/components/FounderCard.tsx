import React, { useState, useRef, useEffect } from 'react';
import { Founder } from '../types';
import { Terminal, Cpu, CheckCircle2 } from 'lucide-react';

interface FounderCardProps {
  founder: Founder;
  isDark: boolean;
  displayMode?: 'photo' | 'vector' | 'minimal';
  onToggleDisplayMode?: (mode: 'photo' | 'vector' | 'minimal') => void;
}

export const FounderCard: React.FC<FounderCardProps> = ({
  founder,
  isDark,
  displayMode = 'photo',
  onToggleDisplayMode
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Exact photo stored and managed securely via Staff Vault
  const storageKey = `vayrox_exact_photo_${founder.name.toLowerCase()}`;
  const [exactPhoto, setExactPhoto] = useState<string | null>(() => {
    return localStorage.getItem(storageKey);
  });

  // Local card display preference
  const localModeKey = `vayrox_founder_mode_${founder.name.toLowerCase()}`;
  const [cardMode, setCardMode] = useState<'photo' | 'vector' | 'minimal'>(() => {
    const saved = localStorage.getItem(localModeKey);
    if (saved === 'vector' || saved === 'minimal' || saved === 'photo') return saved;
    return displayMode;
  });

  useEffect(() => {
    if (displayMode) {
      setCardMode(displayMode);
    }
  }, [displayMode]);

  useEffect(() => {
    const handlePhotoSync = () => {
      const stored = localStorage.getItem(storageKey);
      setExactPhoto(stored);
      setImageError(false);
    };

    window.addEventListener('vayrox_photo_updated', handlePhotoSync);
    window.addEventListener('storage', handlePhotoSync);
    return () => {
      window.removeEventListener('vayrox_photo_updated', handlePhotoSync);
      window.removeEventListener('storage', handlePhotoSync);
    };
  }, [storageKey]);

  const switchMode = (mode: 'photo' | 'vector' | 'minimal') => {
    setCardMode(mode);
    localStorage.setItem(localModeKey, mode);
    if (onToggleDisplayMode) onToggleDisplayMode(mode);
  };

  const activeAvatar = exactPhoto || (founder.avatarUrl && !imageError ? founder.avatarUrl : null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -6;
    const rY = ((x - centerX) / centerX) * 6;
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const isHuzaif = founder.name.toLowerCase().includes('huzaif');

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1000px' }}
      className="w-full"
    >
      <div
        style={{
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.4s ease-out',
        }}
        className={`relative rounded-3xl p-5 sm:p-7 transition-all duration-300 border flex flex-col justify-between h-full ${
          isDark
            ? 'bg-[#0A1022]/90 border-slate-800/80 text-white shadow-xl shadow-black/40 hover:border-cyan-500/40 hover:shadow-cyan-500/10'
            : 'bg-white border-slate-200 text-slate-900 shadow-md shadow-slate-200/60 hover:border-blue-500 hover:shadow-blue-500/10'
        }`}
      >
        {/* Ambient Top Glow */}
        <div
          className={`absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-20 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
            isHovered ? 'opacity-80 bg-cyan-500/20' : 'opacity-20 bg-blue-600/10'
          }`}
        />

        <div>
          {/* Top Quick Actions Bar (Photo / Vector / Text display switcher) */}
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200/80 dark:border-slate-800/80 text-[10px]">
            <span className="font-mono text-slate-400 font-semibold uppercase tracking-wider">
              {isHuzaif ? 'Backend & Automation Lead' : 'Frontend & 3D WebGL Lead'}
            </span>

            <div className="flex items-center gap-1 bg-slate-500/10 p-0.5 rounded-lg border border-slate-500/15">
              <button
                type="button"
                onClick={() => switchMode('photo')}
                title="View Photo"
                className={`px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                  cardMode === 'photo'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Photo
              </button>
              <button
                type="button"
                onClick={() => switchMode('vector')}
                title="View Vector Monogram"
                className={`px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                  cardMode === 'vector'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Vector
              </button>
              <button
                type="button"
                onClick={() => switchMode('minimal')}
                title="Text Only"
                className={`px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                  cardMode === 'minimal'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Text
              </button>
            </div>
          </div>

          {/* Header & Avatar */}
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 mb-4 sm:mb-5">
            {cardMode !== 'minimal' && (
              <div className="relative shrink-0">
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-[1.5px] shadow-md shadow-blue-600/25 overflow-hidden relative"
                >
                  {cardMode === 'photo' && activeAvatar ? (
                    <img
                      src={activeAvatar}
                      alt={`${founder.name} - Co-Founder & Developer at Vayrox Development`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => {
                        setImageError(true);
                      }}
                      className="w-full h-full object-cover object-center rounded-[14px]"
                    />
                  ) : (
                    <div
                      className={`w-full h-full rounded-[14px] flex flex-col items-center justify-center relative overflow-hidden ${
                        isHuzaif
                          ? 'bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-900 text-cyan-300'
                          : 'bg-gradient-to-br from-cyan-950 via-slate-900 to-indigo-900 text-blue-300'
                      }`}
                    >
                      <div className="font-mono font-extrabold text-xl sm:text-2xl tracking-tighter">
                        {founder.initials}
                      </div>
                      <span className="text-[8px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                        {isHuzaif ? 'ARCH' : 'WebGL'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Online Pulse Status Dot */}
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 pointer-events-none">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-900"></span>
                </span>
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className={`font-display text-lg sm:text-2xl font-bold tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  {founder.name}
                </h3>

                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  Equal Founder
                </span>
              </div>

              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-500/10 text-cyan-500 dark:text-cyan-400 border border-blue-500/20">
                  {founder.role}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  {isHuzaif ? 'Custom Admin & Automations' : 'Responsive UI & 3D Engine'}
                </span>
              </div>
            </div>
          </div>

          {/* Bio Statement */}
          <p
            className={`text-xs sm:text-sm leading-relaxed mb-4 ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {founder.bio}
          </p>

          {/* Key Engineering Pillars */}
          <div className="mb-3">
            <h4 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-cyan-500" />
              Focus Areas
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {founder.focusAreas.map((area, idx) => (
                <span
                  key={idx}
                  className={`text-[11px] px-2 py-0.5 rounded-md border font-medium ${
                    isDark
                      ? 'bg-slate-800/60 border-slate-700/80 text-slate-200'
                      : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Hobbies & Passions */}
          {founder.hobbies && founder.hobbies.length > 0 && (
            <div className="mb-4">
              <h4 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5">
                <span className="text-xs">🎮</span>
                Hobbies & Passions
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {founder.hobbies.map((hobby, idx) => (
                  <span
                    key={idx}
                    className={`text-[10px] px-2 py-0.5 rounded-md border ${
                      isDark
                        ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300'
                        : 'bg-cyan-50 border-cyan-200 text-cyan-800'
                    }`}
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tech Stack Pills at bottom */}
        <div className={`pt-3 border-t ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Terminal className="w-3 h-3 text-cyan-500" />
              Stack
            </span>
            <span className="font-medium text-cyan-500 dark:text-cyan-400 truncate max-w-[200px]">
              {founder.technicalPillars.join(' • ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

