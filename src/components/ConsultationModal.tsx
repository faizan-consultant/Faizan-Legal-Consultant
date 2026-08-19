import React, { useState, useEffect } from 'react';
import { X, Send, MessageSquare, CheckCircle2, Phone, Shield } from 'lucide-react';
import { ConsultationFormData } from '../types';
import { getWhatsAppLink } from '../config/company';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialService = 'NTN Registration',
}) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    serviceRequired: initialService || 'NTN Registration',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceRequired: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const serviceOptions = [
    'NTN Registration',
    'Income Tax Return',
    'Sales Tax Return',
    'Company Formation',
    'AOP Registration',
    'Private Limited Company',
    'Trademark Registration',
    'Legal Consultancy',
    'Business Consultancy',
    'Corporate Compliance',
    'Business Registration',
    'Other',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const inquiries = JSON.parse(localStorage.getItem('faizan_inquiries') || '[]');
    inquiries.push({
      ...formData,
      id: Date.now(),
      date: new Date().toISOString(),
    });
    localStorage.setItem('faizan_inquiries', JSON.stringify(inquiries));
    setSubmitted(true);
  };

  const handleWhatsAppSync = () => {
    const text = `*Consultation Request - Faizan Legal Consultant*
• Client Name: ${formData.fullName || 'Client'}
• Phone: ${formData.phoneNumber}
• Email: ${formData.email}
• Service: ${formData.serviceRequired}
• Note: ${formData.message || 'I would like to discuss my case.'}`;

    window.open(getWhatsAppLink(text), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative bg-white w-full max-w-xl rounded-sm shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-[#002147] text-white p-6 relative border-t-2 border-[#C5A059]">
          <button
            id="consultation-modal-close-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-sm bg-[#001833] text-slate-300 hover:text-white hover:bg-[#003366] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A059] mb-1">
            <Shield className="w-3.5 h-3.5" />
            <span>Faizan Legal Consultant</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Schedule a Consultation
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Discuss your legal, tax, or business registration needs with our consultant.
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#002147]">
                Inquiry Submitted Successfully!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                Thank you for contacting us. We have received your inquiry and will
                get back to you as soon as possible.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  onClick={handleWhatsAppSync}
                  className="px-5 py-2.5 rounded-sm bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send to WhatsApp</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-sm border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="modal-form-name"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Phone / Mobile <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="modal-form-phone"
                    type="tel"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, phoneNumber: e.target.value })
                    }
                    placeholder="0321 2509607"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="modal-form-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@domain.com"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Service Inquiring About
                </label>
                <select
                  id="modal-form-service"
                  value={formData.serviceRequired}
                  onChange={(e) =>
                    setFormData({ ...formData, serviceRequired: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-[#C5A059]"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Brief Note or Case Details
                </label>
                <textarea
                  id="modal-form-message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="How can we assist you with your tax or legal matter?"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-[#C5A059]"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  id="modal-form-submit-btn"
                  type="submit"
                  className="w-full py-3 rounded-sm bg-[#002147] hover:bg-[#003366] text-[#C5A059] font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Consultation Request</span>
                  <Send className="w-4 h-4 text-[#C5A059]" />
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
