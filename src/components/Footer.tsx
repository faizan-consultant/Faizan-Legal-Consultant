import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Scale,
  MessageSquare,
  Linkedin,
  Facebook,
  Instagram,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppLink } from '../config/company';

interface FooterProps {
  onOpenConsultation: (serviceName?: string) => void;
  onOpenLegalDocs: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenConsultation,
  onOpenLegalDocs,
}) => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Tax Estimator', href: '#tax-estimator' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ];

  const serviceLinks = [
    'NTN Registration',
    'Income Tax Return',
    'Sales Tax Return',
    'Company Formation',
    'Trademark Registration',
    'Legal Consultancy',
    'Business Consultancy',
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#001833] text-slate-400 border-t border-[#003366] text-sm">
      
      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#C5A059] flex items-center justify-center text-[#002147] font-bold shadow-sm">
                <Scale className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">
                  FAIZAN
                  <span className="text-[#C5A059] text-xs ml-1.5 uppercase font-medium">
                    Legal Consultant
                  </span>
                </h3>
                <p className="text-[11px] text-[#C5A059]/80 font-medium">
                  Legal, Tax & Business Consultancy
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Professional assistance for taxation, registration, company
              formation, trademark, legal consultancy, and business services in
              Pakistan.
            </p>

            {/* Social Media Links */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2.5">
                Connect With Us
              </p>
              <div className="flex items-center space-x-2">
                <a
                  id="footer-social-facebook"
                  href={COMPANY_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-sm bg-[#002147] border border-[#003366] hover:border-[#C5A059] flex items-center justify-center text-slate-300 hover:text-[#C5A059] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  id="footer-social-linkedin"
                  href={COMPANY_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-sm bg-[#002147] border border-[#003366] hover:border-[#C5A059] flex items-center justify-center text-slate-300 hover:text-[#C5A059] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  id="footer-social-instagram"
                  href={COMPANY_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-sm bg-[#002147] border border-[#003366] hover:border-[#C5A059] flex items-center justify-center text-slate-300 hover:text-[#C5A059] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  id="footer-social-whatsapp"
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-sm bg-[#002147] border border-[#003366] hover:border-emerald-500 flex items-center justify-center text-slate-300 hover:text-emerald-400 transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Core Services
            </h4>
            <ul className="space-y-2 text-xs">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => onOpenConsultation(service)}
                    className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <ChevronRight className="w-3 h-3 text-[#C5A059]/50" />
                    <span>{service}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:${COMPANY_CONFIG.phone}`}
                className="flex items-center gap-2 text-slate-300 hover:text-[#C5A059] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>{COMPANY_CONFIG.phone}</span>
              </a>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span>{COMPANY_CONFIG.whatsapp} (WhatsApp)</span>
              </a>

              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-[#C5A059] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>{COMPANY_CONFIG.email}</span>
              </a>

              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>{COMPANY_CONFIG.address}</span>
              </div>

              <div className="flex items-center gap-2 text-[#C5A059] font-medium">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Hours: {COMPANY_CONFIG.businessHours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer Box */}
        <div className="mt-12 pt-8 border-t border-[#003366]">
          <div className="bg-[#002147] border border-[#003366] rounded-sm p-4 text-[11px] text-slate-400 leading-relaxed flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
            <p>{COMPANY_CONFIG.disclaimer}</p>
          </div>
        </div>

        {/* Copyright & Legal Links */}
        <div className="mt-8 pt-6 border-t border-[#002147] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 FAIZAN LEGAL CONSULTANT. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-4">
            <button
              id="footer-privacy-btn"
              onClick={() => onOpenLegalDocs('privacy')}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>|</span>
            <button
              id="footer-terms-btn"
              onClick={() => onOpenLegalDocs('terms')}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

