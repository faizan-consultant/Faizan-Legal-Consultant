import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppLink } from '../config/company';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {/* Tooltip speech bubble */}
      {showTooltip && (
        <div className="relative bg-white text-slate-800 text-xs font-semibold px-3.5 py-2 rounded-xl shadow-xl border border-slate-200 flex items-center gap-2 animate-bounce">
          <span>Need quick legal or tax advice?</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-600 ml-1"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          {/* Arrow pointing down */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-slate-200 rotate-45"></div>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        id="floating-whatsapp-btn"
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-emerald-600/40 transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 border-white/20"
        aria-label="Chat on WhatsApp with Faizan Legal Consultant"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-30 group-hover:opacity-60 animate-ping"></span>

        {/* WhatsApp Icon */}
        <div className="relative z-10 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 fill-current" />
        </div>

        <span className="relative z-10 font-bold text-xs sm:text-sm whitespace-nowrap pr-1">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
};
