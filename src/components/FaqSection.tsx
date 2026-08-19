import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare, Search } from 'lucide-react';
import { FAQS_DATA } from '../data/faqsData';
import { getWhatsAppLink } from '../config/company';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const categories = ['All', 'Tax & Returns', 'Company & SECP', 'NTN & ATL', 'General'];

  const filteredFaqs = FAQS_DATA.filter((faq) => {
    const matchesCat = selectedCat === 'All' || faq.category === selectedCat;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-20 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002147] tracking-tight">
            Clear Answers to Common Questions
          </h2>
          <div className="w-12 h-1 bg-[#C5A059] mx-auto my-3 rounded-sm"></div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Find immediate answers regarding taxation, company incorporation,
            NTN registration, and legal procedures in Pakistan.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="faq-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search frequently asked questions..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-sm text-sm text-slate-800 focus:outline-none focus:border-[#C5A059] shadow-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-sm text-xs font-semibold transition-all cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#002147] text-[#C5A059] shadow-sm border border-[#002147]'
                    : 'bg-white text-slate-600 hover:text-[#002147] hover:border-[#C5A059] border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  id={faq.id}
                  className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm hover:border-[#C5A059] transition-all duration-200"
                >
                  <button
                    id={`faq-toggle-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#002147]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C5A059] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 bg-white rounded-sm border border-slate-200 text-slate-500 text-sm">
              No FAQs matched your search query "{searchQuery}".
            </div>
          )}
        </div>

        {/* Still have questions? WhatsApp trigger */}
        <div className="mt-10 p-6 rounded-sm bg-white border border-slate-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-bold text-[#002147]">
              Have a specific question not covered above?
            </h3>
            <p className="text-xs text-slate-500">
              Speak directly with our consultant on WhatsApp or phone for immediate clarification.
            </p>
          </div>
          <a
            id="faq-whatsapp-ask-btn"
            href={getWhatsAppLink('Hello, I have a specific question regarding your legal/tax services.')}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap px-4 py-2.5 rounded-sm bg-[#002147] hover:bg-[#003366] text-[#C5A059] font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};

