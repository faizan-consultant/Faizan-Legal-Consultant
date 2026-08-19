export interface CompanyConfig {
  name: string;
  shortName: string;
  tagline: string;
  alternativeTagline: string;
  description: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  address: string;
  city: string;
  country: string;
  businessHours: string;
  defaultWhatsAppMessage: string;
  socials: {
    facebook: string;
    linkedin: string;
    instagram: string;
    whatsapp: string;
  };
  disclaimer: string;
}

export const COMPANY_CONFIG: CompanyConfig = {
  name: 'Faizan Legal Consultant',
  shortName: 'Faizan Legal',
  tagline: 'Legal, Tax & Business Solutions You Can Trust',
  alternativeTagline: 'Professional Legal, Tax & Business Consultancy in Pakistan',
  description:
    'Faizan Legal Consultant provides professional legal, tax, and business consultancy services to individuals, entrepreneurs, startups, and established businesses in Pakistan. Our goal is to simplify complex registration, taxation, compliance, and business processes through professional guidance and practical solutions.',
  phone: '+92 321 2509607',
  phoneRaw: '923212509607',
  whatsapp: '+92 321 2509607',
  whatsappRaw: '923212509607',
  email: 'faizanconsultant00@gmail.com',
  address: 'Karachi, Pakistan',
  city: 'Karachi',
  country: 'Pakistan',
  businessHours: 'Call before Come',
  defaultWhatsAppMessage:
    'Hello, I would like to know more about your legal, tax and business consultancy services.',
  socials: {
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    whatsapp: 'https://wa.me/923212509607',
  },
  disclaimer:
    'Disclaimer: The information provided on this website is for general informational purposes and does not constitute legal, tax, or financial advice. Specific advice should be obtained based on individual circumstances and applicable laws and regulations.',
};

export const getWhatsAppLink = (customMessage?: string) => {
  const message = encodeURIComponent(
    customMessage || COMPANY_CONFIG.defaultWhatsAppMessage
  );
  return `https://wa.me/${COMPANY_CONFIG.whatsappRaw}?text=${message}`;
};

export const getServiceWhatsAppLink = (serviceName: string) => {
  const message = encodeURIComponent(
    `Hello Faizan Legal Consultant, I am interested in your "${serviceName}" service. Please guide me regarding the requirements, timeline, and procedure.`
  );
  return `https://wa.me/${COMPANY_CONFIG.whatsappRaw}?text=${message}`;
};
