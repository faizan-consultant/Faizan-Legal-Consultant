import React from 'react';
import { X, Shield, FileText } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface LegalDocsModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalDocsModal: React.FC<LegalDocsModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative bg-white w-full max-w-2xl rounded-sm shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-[#002147] text-white p-6 relative border-t-2 border-[#C5A059]">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-sm bg-[#001833] text-slate-300 hover:text-white hover:bg-[#003366] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A059] mb-1">
            <Shield className="w-3.5 h-3.5" />
            <span>Faizan Legal Consultant</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-700 max-h-[65vh] overflow-y-auto leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                <strong>Effective Date:</strong> January 2026
              </p>
              <h3 className="font-bold text-[#002147] text-sm sm:text-base">
                1. Client Confidentiality
              </h3>
              <p>
                At Faizan Legal Consultant, we take the confidentiality of your
                personal, corporate, and financial records with the utmost
                seriousness. All documents, CNIC details, bank statements, and
                FBR credentials shared with us are strictly utilized for
                authorized tax and legal filing purposes.
              </p>
              <h3 className="font-bold text-[#002147] text-sm sm:text-base">
                2. Information Collection
              </h3>
              <p>
                We collect information provided directly by clients via website
                forms, WhatsApp communications, and direct consultation meetings
                to facilitate NTN registration, income tax filing, SECP company
                incorporation, or legal deed drafting.
              </p>
              <h3 className="font-bold text-[#002147] text-sm sm:text-base">
                3. Third-Party Sharing
              </h3>
              <p>
                We do not sell, rent, or lease your private information. Data is
                only transmitted to statutory government portals (such as FBR
                Iris, SECP eServices, IPO Pakistan) in accordance with client
                instructions and Pakistani law.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Effective Date:</strong> January 2026
              </p>
              <h3 className="font-bold text-[#002147] text-sm sm:text-base">
                1. Scope of Services
              </h3>
              <p>
                Faizan Legal Consultant provides professional legal, tax,
                registration, and business consultancy services in Pakistan.
                Services are executed based on documentation and representations
                provided by the client.
              </p>
              <h3 className="font-bold text-[#002147] text-sm sm:text-base">
                2. Legal & Tax Disclaimer
              </h3>
              <p>
                The information provided on this website is for general
                informational purposes and does not constitute formal legal, tax,
                or financial advice. Specific advisory is customized during
                formal consultation. We do not make misleading guarantees of
                unconditional approvals or outcomes outside statutory regulatory
                discretion.
              </p>
              <h3 className="font-bold text-[#002147] text-sm sm:text-base">
                3. Client Responsibilities
              </h3>
              <p>
                Clients are responsible for providing authentic, complete, and
                accurate records for tax return reconciliation, SECP filings,
                and statutory compliance.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#F8FAFC] border-t border-slate-200 p-4 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-sm bg-[#002147] text-[#C5A059] text-xs font-bold hover:bg-[#003366] transition-colors cursor-pointer"
          >
            I Understand & Close
          </button>
        </div>

      </div>
    </div>
  );
};
