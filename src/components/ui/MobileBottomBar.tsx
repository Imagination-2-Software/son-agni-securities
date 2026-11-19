import React from 'react';
import { Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';

interface MobileBottomBarProps {
  onOpenConnect?: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenConnect }) => {
  const whatsappUrl = `https://wa.me/919839000000?text=${encodeURIComponent(
    'Hello SON AGNI Security Services, I would like to connect and inquire about security solutions.'
  )}`;

  return (
    <aside
      aria-label="Mobile Bottom Quick Actions"
      className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-3 bg-white dark:bg-[#111317] border-t border-zinc-200 dark:border-[#292B31] shadow-[0_-4px_20px_rgba(0,0,0,0.12)] pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      {/* 1. Call */}
      <a
        href={`tel:${COMPANY_INFO.contact.mobileEmergency.replace(/\s+/g, '')}`}
        className="flex flex-col items-center justify-center py-2.5 sm:py-3 border-r border-zinc-200 dark:border-[#292B31] hover:bg-zinc-50 dark:hover:bg-zinc-800/40 active:bg-zinc-100 transition-colors group select-none"
        aria-label="Call SON AGNI Security Services"
      >
        <Phone className="w-5 h-5 text-[#8A1E2D] dark:text-[#E23B43] transition-transform group-hover:scale-110" />
        <span className="text-[11px] font-heading font-medium tracking-wide text-zinc-800 dark:text-zinc-200 mt-1">
          Call
        </span>
      </a>

      {/* 2. WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center py-2.5 sm:py-3 border-r border-zinc-200 dark:border-[#292B31] hover:bg-zinc-50 dark:hover:bg-zinc-800/40 active:bg-zinc-100 transition-colors group select-none"
        aria-label="Chat with SON AGNI on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-[#8A1E2D] dark:text-[#E23B43] fill-current transition-transform group-hover:scale-110"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.14 0-.36.05-.54.25-.19.2-.72.7-.72 1.72s.74 2 1.01 2.37c.27.36 1.45 2.21 3.51 3.1 2.06.88 2.06.59 2.43.55.37-.04 1.2-.49 1.37-.96.17-.48.17-.89.12-.97-.05-.08-.19-.13-.4-.23-.21-.11-1.2-.59-1.39-.66-.18-.07-.32-.1-.45.1-.14.2-.54.67-.66.81-.12.14-.24.16-.45.05-.21-.1-.89-.33-1.69-1.05-.62-.56-1.04-1.24-1.16-1.45-.12-.21-.01-.32.09-.43.1-.1.21-.24.32-.36.11-.12.14-.21.21-.35.07-.14.04-.26-.02-.37-.05-.11-.46-1.1-.64-1.51-.17-.4-.35-.35-.48-.35h-.41z" />
        </svg>
        <span className="text-[11px] font-heading font-medium tracking-wide text-zinc-800 dark:text-zinc-200 mt-1">
          WhatsApp
        </span>
      </a>

      {/* 3. Connect (Solid red background with white icon and bold text) */}
      <button
        onClick={onOpenConnect}
        type="button"
        className="flex flex-col items-center justify-center py-2.5 sm:py-3 bg-[#8A1E2D] hover:bg-[#781926] active:bg-[#681520] transition-colors group select-none text-white cursor-pointer"
        aria-label="Connect with SON AGNI"
      >
        <Send className="w-5 h-5 text-white transition-transform group-hover:scale-110" />
        <span className="text-[11px] font-heading font-bold tracking-wide text-white mt-1">
          Connect
        </span>
      </button>
    </aside>
  );
};
