import React from 'react';
import { PhoneCall, ArrowRight, MessageSquare } from 'lucide-react';
import { getWhatsAppLink } from '../config/company';

interface CtaBannerProps {
  onBookConsultation: () => void;
  onContactClick: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  onBookConsultation,
  onContactClick,
}) => {
  return (
    <section className="relative py-16 bg-[#002147] text-white overflow-hidden border-y border-[#003366]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C5A059] px-3 py-1 bg-[#001833] border border-[#003366] rounded-sm">
            Direct Advisory
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            Need Help With Tax, Legal or Business Matters?
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Speak with our professional consultant and find the right solution for
            your requirements.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <button
              id="cta-book-consultation-btn"
              onClick={onBookConsultation}
              className="w-full sm:w-auto px-6 py-3 rounded-sm bg-[#C5A059] hover:bg-[#D9B978] text-[#002147] font-bold text-xs sm:text-sm shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="cta-contact-us-btn"
              onClick={onContactClick}
              className="w-full sm:w-auto px-6 py-3 rounded-sm bg-[#003366] hover:bg-[#002147] text-white font-semibold text-xs sm:text-sm border border-slate-600 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Contact Us</span>
            </button>

            <a
              id="cta-whatsapp-link"
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-sm bg-emerald-700/80 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm border border-emerald-500/30 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Now</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

