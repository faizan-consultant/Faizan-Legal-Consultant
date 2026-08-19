import React from 'react';
import {
  Compass,
  CheckCircle,
  Briefcase,
  ShieldCheck,
  Building,
  Award,
  PhoneCall,
  Scale,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenConsultation,
}) => {
  const highlights = [
    {
      title: 'Professional Guidance',
      description:
        'Practical assistance based on your business and individual requirements.',
      icon: Compass,
    },
    {
      title: 'Reliable Service',
      description:
        'Clear communication and a professional approach throughout the process.',
      icon: ShieldCheck,
    },
    {
      title: 'Business-Focused Solutions',
      description:
        'Solutions designed to help businesses establish, manage, and grow with greater confidence.',
      icon: Briefcase,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual & Consultant Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-[#002147] rounded-sm p-8 text-white shadow-xl border-t-2 border-[#C5A059]">
              
              {/* Monogram / Seal */}
              <div className="flex items-center justify-between border-b border-[#003366] pb-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-sm bg-[#C5A059] text-[#002147] flex items-center justify-center font-bold shadow-sm">
                    <Scale className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      FAIZAN LEGAL
                    </h3>
                    <p className="text-xs text-[#C5A059]">
                      Consultancy • Karachi, Pakistan
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2.5 py-1 bg-[#003366] text-[#C5A059] rounded-sm text-xs font-semibold border border-[#C5A059]/30">
                    Trusted Advisory
                  </span>
                </div>
              </div>

              {/* Consultant Philosophy Statement */}
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                  "Our mission is to take the complexity out of legal statutes,
                  FBR tax laws, and corporate regulations so you can focus
                  entirely on growing your enterprise with complete confidence."
                </p>
                <div className="pt-2 border-t border-[#003366]">
                  <div className="font-semibold text-white text-base">
                    Faizan Legal Consultant
                  </div>
                  <div className="text-xs text-[#C5A059]">
                    Tax, Corporate & Legal Consultancy
                  </div>
                </div>
              </div>

              {/* Credentials badge grid */}
              <div className="mt-6 pt-6 border-t border-[#003366] grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#001833] p-3 rounded-sm border border-[#003366]">
                  <div className="text-[#C5A059] font-bold text-sm">FBR Iris</div>
                  <div className="text-slate-400 text-[11px]">Tax Returns & Filings</div>
                </div>
                <div className="bg-[#001833] p-3 rounded-sm border border-[#003366]">
                  <div className="text-[#C5A059] font-bold text-sm">SECP</div>
                  <div className="text-slate-400 text-[11px]">Company Formation</div>
                </div>
                <div className="bg-[#001833] p-3 rounded-sm border border-[#003366]">
                  <div className="text-[#C5A059] font-bold text-sm">IPO Pak</div>
                  <div className="text-slate-400 text-[11px]">Trademarks & IP</div>
                </div>
                <div className="bg-[#001833] p-3 rounded-sm border border-[#003366]">
                  <div className="text-[#C5A059] font-bold text-sm">SRB / PRA</div>
                  <div className="text-slate-400 text-[11px]">Sales Tax Portals</div>
                </div>
              </div>

              {/* Direct consultation request button inside card */}
              <div className="mt-6">
                <button
                  id="about-card-contact-btn"
                  onClick={onOpenConsultation}
                  className="w-full py-3 rounded-sm bg-[#C5A059] hover:bg-[#D9B978] text-[#002147] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book Case Assessment</span>
                </button>
              </div>

            </div>
          </div>

          {/* Right Column: Narrative & 3 Core Highlights */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block">
                Who We Are
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002147]">
                About Faizan Legal Consultant
              </h2>
              <div className="w-12 h-1 bg-[#C5A059] rounded-sm"></div>
              
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal pt-2">
                Faizan Legal Consultant provides professional legal, tax, and
                business consultancy services to individuals, entrepreneurs,
                startups, and established businesses in Pakistan. Our goal is to
                simplify complex registration, taxation, compliance, and
                business processes through professional guidance and practical
                solutions.
              </p>
              
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Whether you need immediate assistance resolving an FBR tax
                notice, filing annual income tax returns to remain active on the
                ATL, drafting commercial agreements, or incorporating a new
                Private Limited company under SECP guidelines, we provide
                transparent, ethical, and prompt consultancy services.
              </p>
            </div>

            {/* Three Highlights */}
            <div className="space-y-3 pt-2">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-sm bg-[#F8FAFC] border border-slate-200 hover:border-[#C5A059] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-sm bg-[#002147] text-[#C5A059] flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-bold text-[#002147]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Call to action note */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                In-person & Virtual Advisory
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                Prompt Turnaround
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                100% Confidential
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

