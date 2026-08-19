import React from 'react';
import {
  Users,
  Briefcase,
  Building,
  Scale,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';

export const StatsTrustBar: React.FC = () => {
  const audiences = [
    {
      title: 'Salaried Individuals',
      description: 'Income tax returns, wealth reconciliation & ATL active status.',
      icon: Users,
    },
    {
      title: 'Startups & Entrepreneurs',
      description: 'SECP company formation, SMC-Pvt incorporation & NTN setup.',
      icon: Briefcase,
    },
    {
      title: 'Traders & Commercial SMEs',
      description: 'Sales tax STRN, WeBOC customs ID & Chamber registration.',
      icon: Building,
    },
    {
      title: 'Established Companies',
      description: 'SECP Form 29, annual statutory returns & FBR audit advisory.',
      icon: Scale,
    },
  ];

  return (
    <div className="bg-[#002147] border-y border-[#003366] py-8 text-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <p className="text-xs uppercase tracking-widest text-[#C5A059] font-bold">
            Dedicated Advisory Across All Client Profiles
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
            Who We Provide Strategic Legal & Tax Support To
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {audiences.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-4 border border-slate-200 rounded-sm shadow-sm hover:border-[#C5A059] transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-slate-100 flex items-center justify-center rounded-sm group-hover:bg-[#002147] transition-colors">
                    <Icon className="w-4 h-4 text-[#002147] group-hover:text-[#C5A059] transition-colors" />
                  </div>
                  <h3 className="text-sm font-bold text-[#002147]">{item.title}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Credibility statement banner */}
        <div className="mt-6 pt-4 border-t border-[#003366] flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle className="w-4 h-4 text-[#C5A059]" />
            Strict Client Confidentiality
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle className="w-4 h-4 text-[#C5A059]" />
            Accurate FBR & SECP Compliance
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle className="w-4 h-4 text-[#C5A059]" />
            Transparent & Honest Advisory
          </span>
        </div>
      </div>
    </div>
  );
};

