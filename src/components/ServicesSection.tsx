import React, { useState } from 'react';
import {
  FileText,
  Receipt,
  Calculator,
  ShieldAlert,
  Building2,
  Award,
  Scale,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  ArrowRight,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '../data/servicesData';
import { ServiceItem, ServiceCategory } from '../types';

interface ServicesSectionProps {
  onOpenConsultation: (serviceName?: string) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
}

const iconMap: Record<string, React.ElementType> = {
  FileText,
  ReceiptCheck: Receipt,
  Calculator,
  ShieldAlert,
  Building2,
  Award,
  Scale,
  TrendingUp,
  ShieldCheck,
  Briefcase,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenConsultation,
  onSelectServiceDetail,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (selectedCategory === 'all') return true;
    return s.category === selectedCategory;
  });

  return (
    <section id="services" className="py-20 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 pb-4 border-b border-slate-200 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
              Specialized Legal & Tax Practice
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002147]">
              Our Professional Services
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-1">
              Comprehensive legal, tax and business solutions tailored to your needs.
            </p>
          </div>
          <div className="text-xs text-slate-400 font-mono tracking-wider hidden lg:block">
            PROFESSIONAL GUIDANCE • RELIABLE SERVICE • BUSINESS-FOCUSED
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              id={`service-cat-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id as ServiceCategory)}
              className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#002147] text-[#C5A059] shadow-sm border border-[#002147]'
                  : 'bg-white text-slate-600 hover:text-[#002147] hover:border-[#C5A059] border border-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || FileText;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="bg-white p-6 border border-slate-200 rounded-sm shadow-sm hover:border-[#C5A059] transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar inside Card */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 bg-slate-100 flex items-center justify-center rounded-sm group-hover:bg-[#002147] transition-colors">
                      <IconComponent className="w-5 h-5 text-[#002147] group-hover:text-[#C5A059] transition-colors" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      0{service.number}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-lg font-bold text-[#002147] group-hover:text-[#003366] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Sub-services pills if present */}
                  {service.subServices && service.subServices.length > 0 && (
                    <div className="mb-5 pt-3 border-t border-slate-100">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Includes:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {service.subServices.slice(0, 3).map((sub, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-sm"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#C5A059]" />
                            {sub}
                          </span>
                        ))}
                        {service.subServices.length > 3 && (
                          <span className="text-[11px] text-slate-500 font-medium px-1.5 py-0.5">
                            +{service.subServices.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  <button
                    id={`service-learn-more-${service.id}`}
                    onClick={() => onSelectServiceDetail(service)}
                    className="flex-1 py-2 px-3 rounded-sm bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5 text-slate-600" />
                    <span>Details</span>
                  </button>

                  <button
                    id={`service-get-consult-${service.id}`}
                    onClick={() => onOpenConsultation(service.title)}
                    className="flex-1 py-2 px-3 rounded-sm bg-[#002147] hover:bg-[#003366] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <span>Consult</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner inside Services */}
        <div className="mt-12 p-6 sm:p-8 rounded-sm bg-[#002147] text-white flex flex-col sm:flex-row items-center justify-between gap-6 border-t-2 border-[#C5A059] shadow-lg">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Have a Custom or Multi-Service Requirement?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              We provide unified packages for new companies (SECP Registration +
              NTN + STRN + Bank Account Resolution + Trademark).
            </p>
          </div>
          <button
            id="services-custom-package-btn"
            onClick={() => onOpenConsultation('Complete Business Startup Package')}
            className="whitespace-nowrap px-6 py-3 rounded-sm bg-[#C5A059] hover:bg-[#D9B978] text-[#002147] font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
          >
            Request Custom Package
          </button>
        </div>

      </div>
    </section>
  );
};

