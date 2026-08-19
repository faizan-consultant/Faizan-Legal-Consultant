/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsTrustBar } from './components/StatsTrustBar';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { TaxCalculatorWidget } from './components/TaxCalculatorWidget';
import { CtaBanner } from './components/CtaBanner';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { ConsultationModal } from './components/ConsultationModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { LegalDocsModal } from './components/LegalDocsModal';
import { ServiceItem } from './types';

export default function App() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [selectedConsultationService, setSelectedConsultationService] = useState<string>('NTN Registration');
  const [detailedService, setDetailedService] = useState<ServiceItem | null>(null);
  const [legalDocType, setLegalDocType] = useState<'privacy' | 'terms' | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about', 'why-us', 'tax-estimator', 'faqs', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenConsultation = (serviceName?: string) => {
    if (serviceName) {
      setSelectedConsultationService(serviceName);
    }
    setIsConsultationModalOpen(true);
  };

  const handleExploreServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-200 selection:text-amber-950 font-sans">
      
      {/* Sticky Navigation Header */}
      <Header
        onOpenConsultation={handleOpenConsultation}
        activeSection={activeSection}
      />

      {/* Main Content Flow */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero
          onOpenConsultation={handleOpenConsultation}
          onExploreServices={handleExploreServices}
        />

        {/* 2. Target Audiences & Trust Commitment Bar */}
        <StatsTrustBar />

        {/* 3. Comprehensive Services Grid */}
        <ServicesSection
          onOpenConsultation={handleOpenConsultation}
          onSelectServiceDetail={(service) => setDetailedService(service)}
        />

        {/* 4. Interactive Pakistan FBR Income Tax Calculator */}
        <TaxCalculatorWidget onFileWithUs={handleOpenConsultation} />

        {/* 5. About Us & Credentials */}
        <AboutSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 6. Why Choose Us */}
        <WhyChooseUs />

        {/* 7. How It Works (4-Step Process) */}
        <HowItWorks onContactClick={handleContactClick} />

        {/* 8. Call To Action Banner */}
        <CtaBanner
          onBookConsultation={() => handleOpenConsultation()}
          onContactClick={handleContactClick}
        />

        {/* 9. FAQs Section */}
        <FaqSection />

        {/* 10. Contact Us Section */}
        <ContactSection preselectedService={selectedConsultationService} />
      </main>

      {/* Footer with Legal Disclaimer */}
      <Footer
        onOpenConsultation={handleOpenConsultation}
        onOpenLegalDocs={(type) => setLegalDocType(type)}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Modal Dialogs */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        initialService={selectedConsultationService}
      />

      <ServiceDetailModal
        service={detailedService}
        onClose={() => setDetailedService(null)}
        onBookConsultation={(srvName) => {
          setDetailedService(null);
          handleOpenConsultation(srvName);
        }}
      />

      <LegalDocsModal
        type={legalDocType}
        onClose={() => setLegalDocType(null)}
      />
    </div>
  );
}
