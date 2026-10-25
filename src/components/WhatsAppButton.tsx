import React from 'react';
import { MessageSquare } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface WhatsAppButtonProps {
  isDark?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = () => {
  const prefilled = STUDIO_INFO.whatsappPrefilledText || "Hi Vayrox, I saw your website and I'd like to talk about a project.";
  const whatsappUrl = `https://wa.me/92${STUDIO_INFO.phone.replace(/^0+/, '')}?text=${encodeURIComponent(prefilled)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Vayrox Development"
      className="fixed bottom-4 left-4 sm:bottom-20 sm:right-5 sm:left-auto z-40 group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#20201D] text-[#F4F0E8] border border-[rgba(244,240,232,0.18)] shadow-2xl hover:border-[#25D366] transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md">
        <MessageSquare className="w-4 h-4 fill-white" />
      </div>
      <div className="flex flex-col text-left pr-1">
        <span className="text-[11px] sm:text-xs font-semibold leading-tight text-[#F4F0E8] group-hover:text-[#25D366] transition-colors">
          Chat on WhatsApp
        </span>
        <span className="text-[9px] sm:text-[10px] font-mono text-[#AAA69F] hidden xs:inline">
          {STUDIO_INFO.phoneFormatted}
        </span>
      </div>
    </a>
  );
};
