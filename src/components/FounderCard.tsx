import React, { useState, useRef, useEffect } from 'react';
import { Founder } from '../types';
import { Terminal, Cpu, CheckCircle2, MessageSquare, ArrowUpRight } from 'lucide-react';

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
  const isHuzaif = founder.name.toLowerCase().includes('huzaif');

  return (
    <div
      ref={cardRef}
      className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between h-full transition-all duration-200 ${
        isDark
          ? 'bg-[#171615] border-[#2B2927] text-[#FAF9F6]'
          : 'bg-[#FFFFFF] border-[#E7E3DD] text-[#191919] shadow-xs'
      }`}
    >
      <div>
        {/* Top Controls Bar */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E7E3DD] dark:border-[#2B2927] text-[10px]">
          <span className="font-mono text-[#B96545] font-semibold uppercase tracking-wider">
            {isHuzaif ? 'Backend & Automations Lead' : 'Creative Frontend & UI Lead'}
          </span>

          <div className="flex items-center gap-1 bg-[#F4F1EA] dark:bg-[#1F1E1C] p-0.5 rounded border border-[#E7E3DD] dark:border-[#2B2927]">
            <button
              type="button"
              onClick={() => switchMode('photo')}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                cardMode === 'photo'
                  ? 'bg-[#B96545] text-white font-medium'
                  : 'text-[#6E6861] dark:text-[#9E978E]'
              }`}
            >
              Photo
            </button>
            <button
              type="button"
              onClick={() => switchMode('vector')}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                cardMode === 'vector'
                  ? 'bg-[#B96545] text-white font-medium'
                  : 'text-[#6E6861] dark:text-[#9E978E]'
              }`}
            >
              Badge
            </button>
            <button
              type="button"
              onClick={() => switchMode('minimal')}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                cardMode === 'minimal'
                  ? 'bg-[#B96545] text-white font-medium'
                  : 'text-[#6E6861] dark:text-[#9E978E]'
              }`}
            >
              Minimal
            </button>
          </div>
        </div>

        {/* Founder Header */}
        <div className="flex items-start sm:items-center gap-4 mb-4">
          {cardMode !== 'minimal' && (
            <div className="relative shrink-0">
              <div className="w-16 h-16 rounded-xl border border-[#B96545]/30 overflow-hidden bg-[#FAF9F6] dark:bg-[#1C1A19] flex items-center justify-center">
                {cardMode === 'photo' && activeAvatar ? (
                  <img
                    src={activeAvatar}
                    alt={`${founder.name} - Co-Founder at Vayrox Development`}
                    loading="lazy"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="font-serif font-bold text-3xl text-[#B96545]">
                    {founder.initials}
                  </div>
                )}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#B96545] border-2 border-white dark:border-[#171615]" />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#191919] dark:text-[#FAF9F6]">
              {founder.name}
            </h3>
            <p className="text-xs font-mono text-[#B96545] mt-0.5">
              {founder.role}
            </p>
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs sm:text-sm text-[#6E6861] dark:text-[#A7A196] leading-relaxed mb-4">
          {founder.bio}
        </p>

        {/* Focus Areas */}
        <div className="space-y-1.5 pt-2 border-t border-[#E7E3DD] dark:border-[#2B2927]">
          <span className="text-[10px] font-mono text-[#827C74] uppercase tracking-wider block">
            Focus Areas:
          </span>
          <div className="flex flex-wrap gap-1">
            {founder.focusAreas.map((area, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono px-2 py-0.5 rounded border border-[#E7E3DD] dark:border-[#2B2927] text-[#504B45] dark:text-[#C9C4BC] bg-[#F4F1EA] dark:bg-[#1E1D1B]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Direct Contact Button */}
      <div className="pt-5 mt-5 border-t border-[#E7E3DD] dark:border-[#2B2927] flex items-center justify-between">
        <span className="text-xs font-mono text-[#6E6861] dark:text-[#9E978E]">
          Direct Consultation
        </span>
        <a
          href={`https://wa.me/923278280873?text=Hello%20${founder.name},%20I%20am%20interested%20in%20discussing%20a%20project%20with%20Vayrox%20Development.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#B96545] hover:underline"
        >
          <span>Chat with {founder.name}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
