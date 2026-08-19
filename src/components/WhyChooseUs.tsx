import React from 'react';
import {
  GraduationCap,
  Layers,
  Sparkles,
  UserCheck,
  Lock,
  Headphones,
  CheckCircle2,
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      id: 'feature-1',
      title: 'Professional Expertise',
      description: 'Professional guidance for legal, tax, and business matters.',
      icon: GraduationCap,
      badge: 'Certified Knowledge',
    },
    {
      id: 'feature-2',
      title: 'One-Stop Consultancy',
      description: 'Legal, tax, registration, and business services in one place.',
      icon: Layers,
      badge: 'Unified Solutions',
    },
    {
      id: 'feature-3',
      title: 'Clear Process',
      description: 'We explain requirements and procedures in straightforward language.',
      icon: Sparkles,
      badge: 'No Jargon',
    },
    {
      id: 'feature-4',
      title: 'Client-Focused Approach',
      description: 'Services are tailored according to each client’s needs.',
      icon: UserCheck,
      badge: 'Custom Tailored',
    },
    {
      id: 'feature-5',
      title: 'Confidentiality',
      description: 'Client information and business matters are handled professionally and confidentially.',
      icon: Lock,
      badge: '100% Secure',
    },
    {
      id: 'feature-6',
      title: 'Reliable Support',
      description: 'Ongoing assistance for business and compliance-related requirements.',
      icon: Headphones,
      badge: 'Dedicated Guidance',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-[#002147] text-white relative border-y border-[#003366]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
            Our Commitment & Values
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Why Choose Faizan Legal Consultant?
          </h2>
          <div className="w-12 h-1 bg-[#C5A059] mx-auto my-3 rounded-sm"></div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We combine rigorous legal diligence with practical tax and
            corporate insights to protect your business interests in Pakistan.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={`why-card-${index + 1}`}
                className="bg-[#001833] border border-[#003366] rounded-sm p-6 hover:border-[#C5A059] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-sm bg-[#002147] border border-[#003366] text-[#C5A059] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-[#002147] transition-all">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-300 bg-[#002147] px-2.5 py-0.5 rounded-sm border border-[#003366]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#C5A059] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#003366] flex items-center gap-1.5 text-xs text-[#C5A059] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Quality Assurance Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

