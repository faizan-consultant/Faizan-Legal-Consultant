import React from 'react';
import {
  ShieldCheck,
  Award,
  TrendingUp,
  FileCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Scale,
  Building2,
  Receipt,
  FileText,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface HeroProps {
  onOpenConsultation: (serviceName?: string) => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onExploreServices,
}) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-36 lg:pb-24 bg-[#002147] text-white overflow-hidden"
    >
      {/* Background Subtle Corporate Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(rgba(197, 160, 89, 0.3) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5">
            
            {/* Top Subtitle in theme gold */}
            <h2 className="text-[#C5A059] text-xs sm:text-sm uppercase font-bold tracking-widest">
              Legal, Tax & Business Solutions You Can Trust
            </h2>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Professional Legal, Tax & Business Consultancy
            </h1>

            {/* Supporting text */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              Reliable solutions for taxation, business registration, company
              formation, and trademark protection in Pakistan.
            </p>

            {/* Trust statement */}
            <div className="pt-1 pb-1">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-4 text-xs sm:text-sm font-semibold text-[#D9B978] bg-black/25 border border-[#C5A059]/30 px-4 py-2 rounded-sm">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  Professional Guidance
                </span>
                <span className="text-[#C5A059]/50 hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  Reliable Service
                </span>
                <span className="text-[#C5A059]/50 hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  Business-Focused Solutions
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-book-consultation-btn"
                onClick={() => onOpenConsultation()}
                className="w-full sm:w-auto px-7 py-3.5 rounded-sm bg-[#C5A059] hover:bg-[#D9B978] text-[#002147] font-bold text-sm sm:text-base shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-explore-services-btn"
                onClick={onExploreServices}
                className="w-full sm:w-auto px-7 py-3.5 rounded-sm border border-slate-400 text-white hover:bg-white hover:text-[#002147] font-medium text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Services</span>
              </button>
            </div>

            {/* Quick Contact Micro-bar */}
            <div className="pt-2 text-xs text-slate-400 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <span className="flex items-center gap-1.5 text-slate-300">
                <PhoneCall className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Direct Line: {COMPANY_CONFIG.phone}</span>
              </span>
              <span className="text-slate-600">•</span>
              <span>Karachi & Nationwide Advisory</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Card with Quick Services Matrix & Polish Quote */}
          <div className="lg:col-span-5">
            <div className="relative bg-slate-900/90 border-2 border-slate-700/80 rounded-sm p-6 sm:p-7 shadow-2xl backdrop-blur-md space-y-5">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#002147] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Practice Areas & Advisory
                    </h2>
                    <p className="text-xs text-slate-400">
                      Taxation, SECP & Legal Consultancy
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-sm text-[11px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                  Active
                </span>
              </div>

              {/* Quick Feature Services List */}
              <div className="space-y-2.5">
                <div
                  onClick={() => onOpenConsultation('NTN Registration & Tax Filing')}
                  className="group flex items-center justify-between p-3 rounded-sm bg-slate-800/60 hover:bg-[#002147] border border-slate-700/60 hover:border-[#C5A059] transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-sm bg-slate-700/50 text-[#C5A059] group-hover:bg-[#003366] transition-colors">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-[#D9B978] transition-colors">
                        NTN & Income Tax Returns
                      </h3>
                      <p className="text-xs text-slate-400">
                        FBR Iris Filing & Active Taxpayer List (ATL)
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#C5A059] font-bold group-hover:translate-x-0.5 transition-transform">
                    Inquire →
                  </span>
                </div>

                <div
                  onClick={() => onOpenConsultation('Company Formation (SECP)')}
                  className="group flex items-center justify-between p-3 rounded-sm bg-slate-800/60 hover:bg-[#002147] border border-slate-700/60 hover:border-[#C5A059] transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-sm bg-slate-700/50 text-[#C5A059] group-hover:bg-[#003366] transition-colors">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-[#D9B978] transition-colors">
                        Company Formation (SECP)
                      </h3>
                      <p className="text-xs text-slate-400">
                        Pvt Ltd, SMC-Pvt, AOP & Partnership Deeds
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#C5A059] font-bold group-hover:translate-x-0.5 transition-transform">
                    Inquire →
                  </span>
                </div>

                <div
                  onClick={() => onOpenConsultation('Trademark Registration (IPO)')}
                  className="group flex items-center justify-between p-3 rounded-sm bg-slate-800/60 hover:bg-[#002147] border border-slate-700/60 hover:border-[#C5A059] transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-sm bg-slate-700/50 text-[#C5A059] group-hover:bg-[#003366] transition-colors">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-[#D9B978] transition-colors">
                        Trademark & Brand Protection
                      </h3>
                      <p className="text-xs text-slate-400">
                        IPO Pakistan Search, TM-1 Filing & Copyright
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#C5A059] font-bold group-hover:translate-x-0.5 transition-transform">
                    Inquire →
                  </span>
                </div>
              </div>

              {/* Theme Signature Quote Box */}
              <div className="p-3.5 border-l-4 border-[#C5A059] bg-black/40 backdrop-blur-sm rounded-r-sm">
                <p className="text-white text-xs sm:text-sm italic font-serif leading-relaxed">
                  "Providing professional legal, tax and regulatory guidance for individuals and businesses across Pakistan."
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Confidential & Compliant
                </span>
                <button
                  onClick={() => onOpenConsultation()}
                  className="text-[#C5A059] hover:text-[#D9B978] font-bold underline underline-offset-4 cursor-pointer"
                >
                  Schedule Case Assessment
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

