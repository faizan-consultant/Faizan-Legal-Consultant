import React from 'react';
import {
  MessageSquare,
  Users2,
  FileCheck2,
  CheckCircle,
  ArrowRight,
  Shield,
} from 'lucide-react';

interface HowItWorksProps {
  onContactClick: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onContactClick }) => {
  const steps = [
    {
      stepNumber: '01',
      title: 'Contact Us',
      description: 'Tell us about your legal, tax, or business requirement.',
      icon: MessageSquare,
    },
    {
      stepNumber: '02',
      title: 'Consultation',
      description: 'Discuss your requirements with our consultant.',
      icon: Users2,
    },
    {
      stepNumber: '03',
      title: 'Documentation',
      description: 'We guide you regarding the required documents and information.',
      icon: FileCheck2,
    },
    {
      stepNumber: '04',
      title: 'Professional Assistance',
      description:
        'We assist you through the relevant registration, filing, or consultancy process.',
      icon: CheckCircle,
    },
  ];

  return (
    <section className="py-20 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
            Simple & Transparent Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002147] tracking-tight">
            How It Works
          </h2>
          <div className="w-12 h-1 bg-[#C5A059] mx-auto my-3 rounded-sm"></div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Our straightforward 4-step process ensures clear communication,
            timely filings, and complete peace of mind.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.stepNumber}
                id={`step-card-${index + 1}`}
                className="relative bg-white border border-slate-200 rounded-sm p-6 shadow-sm hover:border-[#C5A059] transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Step number badge & icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-mono font-bold text-[#C5A059]">
                      Step {item.stepNumber}
                    </span>
                    <div className="w-10 h-10 rounded-sm bg-slate-100 group-hover:bg-[#002147] transition-colors flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5 text-[#002147] group-hover:text-[#C5A059] transition-colors" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-[#002147] group-hover:text-[#003366] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1 text-[11px] text-slate-400 font-mono font-semibold uppercase tracking-wider">
                  <span>Phase {index + 1} of 4</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Block below */}
        <div className="mt-12 max-w-4xl mx-auto text-center bg-white border border-slate-200 rounded-sm p-8 sm:p-10 shadow-sm">
          <h3 className="text-xl sm:text-2xl font-bold text-[#002147] mb-2">
            Need Professional Assistance?
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto mb-6">
            Get in touch with Faizan Legal Consultant to discuss your case and
            get clear step-by-step guidance.
          </p>
          <button
            id="how-it-works-contact-btn"
            onClick={onContactClick}
            className="px-6 py-3 rounded-sm bg-[#002147] hover:bg-[#003366] text-[#C5A059] font-bold text-xs sm:text-sm shadow-sm transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Contact Us Today</span>
            <ArrowRight className="w-4 h-4 text-[#C5A059]" />
          </button>
        </div>

      </div>
    </section>
  );
};

