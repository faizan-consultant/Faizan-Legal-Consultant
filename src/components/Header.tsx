import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  Menu,
  X,
  MessageSquare,
  Shield,
  ChevronRight,
  Scale,
} from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppLink } from '../config/company';

interface HeaderProps {
  onOpenConsultation: (serviceName?: string) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenConsultation,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About Us', href: '#about' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Tax Estimator', href: '#tax-estimator' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top Bar with Deep Oxford Navy */}
      <div className="bg-[#002147] text-slate-300 text-xs border-b border-[#003366] hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a
              id="topbar-phone-link"
              href={`tel:${COMPANY_CONFIG.phone}`}
              className="flex items-center hover:text-[#C5A059] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-[#C5A059]" />
              <span>{COMPANY_CONFIG.phone}</span>
            </a>
            <a
              id="topbar-email-link"
              href={`mailto:${COMPANY_CONFIG.email}`}
              className="flex items-center hover:text-[#C5A059] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 mr-1.5 text-[#C5A059]" />
              <span>{COMPANY_CONFIG.email}</span>
            </a>
            <div className="flex items-center text-slate-300">
              <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#C5A059]" />
              <span>{COMPANY_CONFIG.address}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-[#C5A059] font-medium">
              <Clock className="w-3.5 h-3.5 mr-1.5" />
              <span>Hours: {COMPANY_CONFIG.businessHours}</span>
            </div>
            <span className="text-slate-600">|</span>
            <a
              id="topbar-whatsapp-link"
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar - Clean Crisp White with shadow & subtle border */}
      <nav
        className={`bg-white transition-all duration-300 border-b border-slate-200 ${
          isScrolled ? 'shadow-md py-2.5' : 'shadow-sm py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Name */}
            <a
              id="brand-logo-link"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="flex items-center gap-3 group text-left"
            >
              <div className="w-9 h-9 bg-[#002147] flex items-center justify-center rounded-sm shadow-sm group-hover:bg-[#003366] transition-colors">
                <span className="text-[#C5A059] font-bold text-xl font-brand">F</span>
              </div>
              <div className="flex flex-col">
                <span className="font-brand text-lg sm:text-xl font-bold tracking-tight text-[#002147] leading-none">
                  FAIZAN
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">
                  Legal Consultant
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <button
                    key={item.label}
                    id={`nav-${item.href.replace('#', '')}`}
                    onClick={() => handleNavClick(item.href)}
                    className={`px-3 py-2 rounded-sm text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'text-[#002147] font-bold bg-slate-100 border-b-2 border-[#C5A059]'
                        : 'text-slate-600 hover:text-[#002147] hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Call to Action Button */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                id="header-consultation-btn"
                onClick={() => onOpenConsultation()}
                className="bg-[#002147] text-white px-5 py-2 rounded-sm hover:bg-[#003366] text-sm font-semibold transition-colors shadow-sm cursor-pointer hover:shadow"
              >
                Get Consultation
              </button>
            </div>

            {/* Mobile Hamburger Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                id="mobile-consultation-btn-compact"
                onClick={() => onOpenConsultation()}
                className="sm:hidden px-3 py-1.5 rounded-sm bg-[#002147] text-white font-semibold text-xs"
              >
                Consult
              </button>
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-sm text-slate-700 hover:text-[#002147] hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-lg animate-fadeIn">
            <div className="grid grid-cols-1 gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  id={`mobile-nav-${item.href.replace('#', '')}`}
                  onClick={() => handleNavClick(item.href)}
                  className="flex items-center justify-between w-full px-4 py-2.5 rounded-sm text-base font-medium text-slate-700 hover:text-[#002147] hover:bg-slate-50 text-left border-l-2 border-transparent hover:border-[#C5A059]"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <button
                id="mobile-drawer-consultation-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3 rounded-sm bg-[#002147] hover:bg-[#003366] text-white font-bold text-center text-sm shadow-md"
              >
                Book a Consultation
              </button>
              <a
                id="mobile-drawer-whatsapp-btn"
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-sm bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold text-center shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp (+92 321 2509607)</span>
              </a>
              <div className="text-center text-xs text-slate-500 pt-1">
                <span>📍 Karachi, Pakistan • ⏰ Call before Come</span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

