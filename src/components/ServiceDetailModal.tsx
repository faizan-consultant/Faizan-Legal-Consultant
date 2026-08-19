import React from 'react';
import {
  X,
  CheckCircle2,
  FileText,
  Clock,
  Users,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
  Building2,
  Receipt,
  Calculator,
  ShieldAlert,
  Award,
  Scale,
  TrendingUp,
  Briefcase,
} from 'lucide-react';
import { ServiceItem } from '../types';
import { getServiceWhatsAppLink } from '../config/company';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookConsultation: (serviceName: string) => void;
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

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookConsultation,
}) => {
  if (!service) return null;

  const IconComponent = iconMap[service.iconName] || FileText;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative bg-white w-full max-w-3xl rounded-sm shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-[#002147] text-white p-6 sm:p-8 relative border-t-2 border-[#C5A059]">
          <button
            id="service-modal-close-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-sm bg-[#001833] text-slate-300 hover:text-white hover:bg-[#003366] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#C5A059] text-[#002147] flex items-center justify-center shadow-sm font-bold shrink-0">
              <IconComponent className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059] bg-[#001833] px-2 py-0.5 rounded-sm border border-[#003366]">
                  Service #{service.number}
                </span>
                <span className="text-xs text-slate-300">Pakistan Jurisdiction</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {service.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* Detailed explanation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#002147] mb-2">
              Service Overview
            </h3>
            <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
              {service.detailedExplanation}
            </p>
          </div>

          {/* Sub-services list if applicable */}
          {service.subServices && service.subServices.length > 0 && (
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-sm p-4 sm:p-5">
              <h3 className="text-xs font-bold text-[#002147] mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                <span>Scope of Services Covered</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.subServices.map((sub, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></div>
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Benefits */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#002147] mb-3">
              Key Value & Benefits
            </h3>
            <div className="space-y-2">
              {service.keyBenefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 font-medium leading-normal">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Two-column layout for Documents & Process */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            
            {/* Documents Required */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-sm p-4">
              <h3 className="text-xs font-bold text-[#002147] mb-2.5 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#002147]" />
                <span>Documents Needed</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {service.documentsRequired.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#C5A059] font-bold">•</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typical Process */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-sm p-4">
              <h3 className="text-xs font-bold text-[#002147] mb-2.5 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C5A059]" />
                <span>Procedure & Steps</span>
              </h3>
              <ol className="space-y-1.5 text-xs text-slate-600 list-decimal list-inside">
                {service.processSteps.map((step, idx) => (
                  <li key={idx} className="text-slate-700">
                    <span className="text-slate-600">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Who Needs This */}
          <div>
            <h3 className="text-xs font-bold text-[#002147] mb-2 flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-700" />
              <span>Who is this service designed for?</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {service.whoNeedsThis.map((target, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-800 text-xs rounded-sm"
                >
                  {target}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            id="modal-whatsapp-service-btn"
            href={getServiceWhatsAppLink(service.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2.5 rounded-sm bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              id="modal-cancel-btn"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-sm border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              id="modal-book-consultation-btn"
              onClick={() => {
                onClose();
                onBookConsultation(service.title);
              }}
              className="flex-1 sm:flex-initial px-5 py-2.5 rounded-sm bg-[#002147] hover:bg-[#003366] text-[#C5A059] font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
