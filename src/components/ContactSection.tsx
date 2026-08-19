import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppLink } from '../config/company';
import { ConsultationFormData } from '../types';

interface ContactSectionProps {
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService = '',
}) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    serviceRequired: preselectedService || 'NTN Registration',
    message: '',
    preferredContact: 'whatsapp',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedType, setCopiedType] = useState<'phone' | 'email' | null>(null);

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
    'Other',
  ];

  const handleCopy = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save inquiry locally for client history
    const inquiries = JSON.parse(localStorage.getItem('faizan_inquiries') || '[]');
    inquiries.push({
      ...formData,
      id: Date.now(),
      date: new Date().toISOString(),
    });
    localStorage.setItem('faizan_inquiries', JSON.stringify(inquiries));

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleWhatsAppDirect = () => {
    const formattedMsg = `*New Inquiry for Faizan Legal Consultant*
• Name: ${formData.fullName || 'Client'}
• Phone: ${formData.phoneNumber || 'N/A'}
• Email: ${formData.email || 'N/A'}
• Service Required: ${formData.serviceRequired}
• Message: ${formData.message || 'I would like to get a consultation.'}`;

    const link = getWhatsAppLink(formattedMsg);
    window.open(link, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002147] tracking-tight">
            Contact Us
          </h2>
          <div className="w-12 h-1 bg-[#C5A059] mx-auto my-3 rounded-sm"></div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Have a question or need professional assistance? Contact us to
            discuss your requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Contact Cards & Office Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#002147] text-white rounded-sm p-6 sm:p-8 shadow-xl border-t-2 border-[#C5A059] space-y-6">
              
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  Faizan Legal Consultant
                </h3>
                <p className="text-xs text-[#C5A059] font-medium">
                  {COMPANY_CONFIG.tagline}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#003366]">
                {/* Phone */}
                <div className="flex items-start justify-between group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-sm bg-[#001833] border border-[#003366] text-[#C5A059] mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 font-mono">Phone Number</div>
                      <a
                        id="contact-info-phone"
                        href={`tel:${COMPANY_CONFIG.phone}`}
                        className="text-xs sm:text-sm font-bold text-white hover:text-[#C5A059] transition-colors"
                      >
                        {COMPANY_CONFIG.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(COMPANY_CONFIG.phone, 'phone')}
                    className="p-1.5 text-slate-400 hover:text-white rounded-sm hover:bg-[#001833] cursor-pointer"
                    title="Copy phone"
                  >
                    {copiedType === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-sm bg-emerald-950/80 text-emerald-400 border border-emerald-500/20 mt-0.5">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 font-mono">WhatsApp Support</div>
                    <a
                      id="contact-info-whatsapp"
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      {COMPANY_CONFIG.whatsapp}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start justify-between group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-sm bg-[#001833] border border-[#003366] text-[#C5A059] mt-0.5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 font-mono">Email Address</div>
                      <a
                        id="contact-info-email"
                        href={`mailto:${COMPANY_CONFIG.email}`}
                        className="text-xs sm:text-sm font-bold text-white hover:text-[#C5A059] transition-colors break-all"
                      >
                        {COMPANY_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(COMPANY_CONFIG.email, 'email')}
                    className="p-1.5 text-slate-400 hover:text-white rounded-sm hover:bg-[#001833] cursor-pointer"
                    title="Copy email"
                  >
                    {copiedType === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Office Location */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-sm bg-[#001833] border border-[#003366] text-[#C5A059] mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 font-mono">Office Location</div>
                    <div className="text-xs sm:text-sm font-medium text-white">
                      {COMPANY_CONFIG.address}
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-sm bg-[#001833] border border-[#003366] text-[#C5A059] mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 font-mono">Business Hours</div>
                    <div className="text-xs sm:text-sm font-bold text-[#C5A059]">
                      {COMPANY_CONFIG.businessHours}
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Instant WhatsApp Banner */}
              <div className="pt-2">
                <a
                  id="contact-direct-whatsapp-btn"
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-sm bg-[#C5A059] hover:bg-[#D9B978] text-[#002147] font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column: Contact & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-sm p-6 sm:p-8 shadow-sm">
              
              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#002147]">
                  Request a Consultation
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your details below and our consultant will respond promptly.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-white border border-emerald-300 rounded-sm p-8 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">
                    Inquiry Received Successfully
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                    Thank you for contacting us. We have received your inquiry
                    and will get back to you as soon as possible.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      id="contact-whatsapp-sync-btn"
                      onClick={handleWhatsAppDirect}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Also Send to WhatsApp</span>
                    </button>
                    <button
                      id="contact-submit-another-btn"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: '',
                          phoneNumber: '',
                          email: '',
                          serviceRequired: 'NTN Registration',
                          message: '',
                          preferredContact: 'whatsapp',
                        });
                      }}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-sm border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-form-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="e.g. Muhammad Faizan"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-form-phone"
                        type="tel"
                        required
                        value={formData.phoneNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phoneNumber: e.target.value,
                          })
                        }
                        placeholder="0321 2509607"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-form-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="client@example.com"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    {/* Service Required */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Service Required <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="contact-form-service-select"
                        value={formData.serviceRequired}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            serviceRequired: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#C5A059]"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Message / Requirement Details
                    </label>
                    <textarea
                      id="contact-form-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Please describe your tax, registration, or legal inquiry..."
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#C5A059]"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="contact-form-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-sm bg-[#002147] hover:bg-[#003366] text-[#C5A059] font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <span>Sending Inquiry...</span>
                      ) : (
                        <>
                          <span>Submit Consultation Request</span>
                          <Send className="w-4 h-4 text-[#C5A059]" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center pt-1">
                    🔒 All information is held in strict attorney-client
                    confidentiality. No spam.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
