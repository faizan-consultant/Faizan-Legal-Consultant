export type ServiceCategory = 'tax' | 'company' | 'legal' | 'business' | 'all';

export interface ServiceItem {
  id: string;
  number: number;
  title: string;
  shortDesc: string;
  category: 'tax' | 'company' | 'legal' | 'business';
  iconName: string;
  popular?: boolean;
  detailedExplanation: string;
  keyBenefits: string[];
  subServices?: string[];
  documentsRequired: string[];
  whoNeedsThis: string[];
  processSteps: string[];
}

export interface ConsultationFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  serviceRequired: string;
  businessType?: string;
  city?: string;
  message: string;
  preferredContact?: 'whatsapp' | 'phone' | 'email';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Tax & Returns' | 'Company & SECP' | 'NTN & ATL' | 'Trademark';
}

export interface TaxCalculationResult {
  monthlySalary: number;
  annualSalary: number;
  annualTax: number;
  monthlyTax: number;
  effectiveRate: number;
  slabDescription: string;
  isSalaried: boolean;
}
