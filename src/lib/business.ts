export interface SiteSettings {
  id: string;
  centreName: string;
  ownerName: string;
  phone: string;
  whatsapp: string;
  email: string;
  websiteUrl: string;
  addressHi: string;
  addressEn: string;
  googleMapsUrl: string;
  googleBusinessProfileUrl: string;
  businessHoursHi: string;
  businessHoursEn: string;
  heroHeadlineHi: string;
  heroHeadlineEn: string;
  heroSubtitleHi: string;
  heroSubtitleEn: string;
  updatedAt?: string;
}

export type ServiceCategory =
  | 'identity'
  | 'government_schemes'
  | 'certificates'
  | 'jobs_exams'
  | 'banking_utility'
  | 'document_services';

export interface CscService {
  id: string;
  slug: string;
  category: ServiceCategory;
  titleHi: string;
  titleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  iconName: string;
  requiresAuthorizationNote: boolean;
  authorizationNoteHi: string;
  authorizationNoteEn: string;
  isActive: boolean;
  isPopular: boolean;
  sortOrder: number;
}

export type EnquiryStatus = 'new' | 'contacted' | 'in_progress' | 'completed' | 'cancelled';

export interface LeadEnquiry {
  id: string;
  customerName: string;
  phone: string;
  serviceSlug: string;
  serviceName: string;
  preferredContact: 'whatsapp' | 'call';
  message: string;
  consentGiven: boolean;
  status: EnquiryStatus;
  internalNotes: string;
  sourcePage: string;
  createdAt: string;
  updatedAt: string;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://cityconnectmbd.com';
export const DEFAULT_PHONE = '9760440055';
export const DEFAULT_WHATSAPP = '919760440055';

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 'default',
  centreName: 'City Connect',
  ownerName: 'MOHD KASEEM',
  phone: DEFAULT_PHONE,
  whatsapp: DEFAULT_WHATSAPP,
  // Intentionally blank until the owner confirms a complete email address (cityconnectmbd.com is a domain).
  email: '',
  websiteUrl: 'https://cityconnectmbd.com',
  addressHi: 'पूरा पता जल्द अपडेट होगा — मुरादाबाद, उत्तर प्रदेश',
  addressEn: 'Full street address pending confirmation — Moradabad, Uttar Pradesh',
  googleMapsUrl: '',
  googleBusinessProfileUrl: '',
  businessHoursHi: 'सोमवार–शनिवार: सुबह 9:30 – शाम 7:30 (एडमिन से अपडेट करें)',
  businessHoursEn: 'Mon–Sat: 9:30 AM – 7:30 PM (configurable in Admin)',
  heroHeadlineHi: 'आपकी सभी डिजिटल सेवाएं, अब आपके अपने शहर में',
  heroHeadlineEn: 'All Your Digital & CSC Services, Right Here in Moradabad',
  heroSubtitleHi:
    'सिटी कनेक्ट (City Connect) मुरादाबाद में ऑनलाइन फॉर्म, प्रमाण पत्र, पैन कार्ड सहायता, सरकारी योजना आवेदन और दस्तावेज़ सेवाओं के लिए आपका स्थानीय डिजिटल सेवा केंद्र है।',
  heroSubtitleEn:
    'City Connect is your local digital service centre in Moradabad for online forms, certificates, PAN card assistance, government scheme guidance, and document services.',
};

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, { hi: string; en: string }> = {
  identity: { hi: 'पहचान व कार्ड सेवाएं', en: 'Identity & Card Services' },
  government_schemes: { hi: 'सरकारी योजना सहायता', en: 'Government Scheme Assistance' },
  certificates: { hi: 'प्रमाण पत्र सेवाएं', en: 'Certificate Services' },
  jobs_exams: { hi: 'नौकरी व परीक्षा फॉर्म', en: 'Jobs & Exam Applications' },
  banking_utility: { hi: 'बैंकिंग व बिल भुगतान', en: 'Banking & Utility Payments' },
  document_services: { hi: 'प्रिंट, स्कैन व दस्तावेज़', en: 'Printing & Document Services' },
};

export const STATUS_LABELS: Record<EnquiryStatus, { hi: string; en: string; className: string }> = {
  new: { hi: 'नया', en: 'New', className: 'bg-blue-50 text-blue-800 border-blue-200' },
  contacted: { hi: 'संपर्क किया गया', en: 'Contacted', className: 'bg-amber-50 text-amber-800 border-amber-200' },
  in_progress: { hi: 'प्रक्रियाधीन', en: 'In Progress', className: 'bg-purple-50 text-purple-800 border-purple-200' },
  completed: { hi: 'पूर्ण', en: 'Completed', className: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  cancelled: { hi: 'रद्द', en: 'Cancelled', className: 'bg-slate-100 text-slate-700 border-slate-200' },
};

export const DEFAULT_SERVICES: CscService[] = [
  {
    id: 'srv-pan',
    slug: 'pan-card-services-moradabad',
    category: 'identity',
    titleHi: 'पैन कार्ड सेवाएं (नया / सुधार)',
    titleEn: 'PAN Card Services (New / Correction)',
    descriptionHi: 'नए पैन कार्ड आवेदन, नाम/जन्मतिथि सुधार और दस्तावेज़ मार्गदर्शन सहायता।',
    descriptionEn: 'Assistance for new PAN card applications, corrections, and document guidance.',
    iconName: 'CreditCard',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: true,
    sortOrder: 10,
  },
  {
    id: 'srv-aadhaar',
    slug: 'aadhaar-assistance-moradabad',
    category: 'identity',
    titleHi: 'आधार संबंधित सहायता (जहां अधिकृत हो)',
    titleEn: 'Aadhaar Assistance (Where Authorized)',
    descriptionHi: 'केवल अधिकृत केंद्र सेवा नियमों के अनुसार आधार स्थिति जांच व मार्गदर्शन सहायता।',
    descriptionEn: 'Aadhaar status checks and guidance strictly where authorized.',
    iconName: 'Fingerprint',
    requiresAuthorizationNote: true,
    authorizationNoteHi: 'उपलब्धता केवल वर्तमान प्राधिकरण के अधीन है — पहले कॉल करके पुष्टि करें।',
    authorizationNoteEn: 'Subject to active authorization — please call to confirm availability.',
    isActive: true,
    isPopular: false,
    sortOrder: 20,
  },
  {
    id: 'srv-voter',
    slug: 'voter-id-assistance-moradabad',
    category: 'identity',
    titleHi: 'वोटर आईडी सहायता',
    titleEn: 'Voter ID Assistance',
    descriptionHi: 'नए मतदाता पंजीकरण (फॉर्म-6), सुधार और मतदाता सूची खोज में ऑनलाइन सहायता।',
    descriptionEn: 'Online assistance for new voter registration (Form 6), corrections, and roll lookup.',
    iconName: 'IdCard',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: true,
    sortOrder: 30,
  },
  {
    id: 'srv-schemes',
    slug: 'government-scheme-assistance-moradabad',
    category: 'government_schemes',
    titleHi: 'सरकारी योजना आवेदन सहायता',
    titleEn: 'Government Scheme Application Assistance',
    descriptionHi: 'केंद्र व उत्तर प्रदेश सरकार की विभिन्न योजनाओं के ऑनलाइन आवेदन व पात्रता जानकारी।',
    descriptionEn: 'Online application assistance and guidance for central and UP government schemes.',
    iconName: 'Landmark',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: true,
    sortOrder: 40,
  },
  {
    id: 'srv-ayushman',
    slug: 'ayushman-bharat-assistance-moradabad',
    category: 'government_schemes',
    titleHi: 'आयुष्मान भारत कार्ड सहायता (जहां अधिकृत हो)',
    titleEn: 'Ayushman Bharat Assistance (Where Authorized)',
    descriptionHi: 'केवल अधिकृत सेवा उपलब्ध होने पर पात्रता जांच व आवेदन मार्गदर्शन।',
    descriptionEn: 'Eligibility check and application guidance strictly where authorized.',
    iconName: 'HeartPulse',
    requiresAuthorizationNote: true,
    authorizationNoteHi: 'उपलब्धता केंद्र के वर्तमान प्राधिकरण पर निर्भर करती है।',
    authorizationNoteEn: 'Availability depends on active centre authorization.',
    isActive: true,
    isPopular: false,
    sortOrder: 50,
  },
  {
    id: 'srv-pension',
    slug: 'pension-services-moradabad',
    category: 'government_schemes',
    titleHi: 'पेंशन संबंधी सेवाएं',
    titleEn: 'Pension-Related Services',
    descriptionHi: 'वृद्धावस्था, विधवा व दिव्यांगजन पेंशन फॉर्म भरने और स्थिति जांच में सहायता।',
    descriptionEn: 'Assistance with old-age, widow, and disability pension forms and status checks.',
    iconName: 'HandHeart',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: false,
    sortOrder: 60,
  },
  {
    id: 'srv-certs',
    slug: 'income-caste-domicile-certificates-moradabad',
    category: 'certificates',
    titleHi: 'आय, जाति व निवास प्रमाण पत्र सहायता',
    titleEn: 'Income, Caste & Domicile Certificates',
    descriptionHi: 'ई-डिस्ट्रिक्ट पोर्टल के लिए आय, जाति और मूल निवास प्रमाण पत्र आवेदन सहायता।',
    descriptionEn: 'Application support for income, caste, and domicile certificates.',
    iconName: 'FileCheck',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: true,
    sortOrder: 70,
  },
  {
    id: 'srv-online-govt',
    slug: 'online-government-applications-moradabad',
    category: 'certificates',
    titleHi: 'ऑनलाइन सरकारी आवेदन व फॉर्म',
    titleEn: 'Online Government Applications',
    descriptionHi: 'विभिन्न नागरिक सेवाओं व ऑनलाइन पोर्टल फॉर्म भरने की विश्वसनीय सहायता।',
    descriptionEn: 'Reliable assistance for citizen services and online portal form submissions.',
    iconName: 'Globe',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: false,
    sortOrder: 80,
  },
  {
    id: 'srv-jobs',
    slug: 'government-job-applications-moradabad',
    category: 'jobs_exams',
    titleHi: 'सरकारी नौकरी ऑनलाइन फॉर्म',
    titleEn: 'Government Job Application Assistance',
    descriptionHi: 'SSC, रेलवे, यूपी पुलिस, बैंक व राज्य स्तरीय भर्तियों के ऑनलाइन फॉर्म भरने में सहायता।',
    descriptionEn: 'Form-filling support for SSC, Railway, UP Police, banking, and state recruitments.',
    iconName: 'Briefcase',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: true,
    sortOrder: 90,
  },
  {
    id: 'srv-exams',
    slug: 'exam-registration-admit-card-moradabad',
    category: 'jobs_exams',
    titleHi: 'परीक्षा रजिस्ट्रेशन व एडमिट कार्ड',
    titleEn: 'Exam Registration & Admit Card',
    descriptionHi: 'छात्रों के लिए प्रवेश परीक्षा रजिस्ट्रेशन, एडमिट कार्ड डाउनलोड और रिजल्ट प्रिंट।',
    descriptionEn: 'Entrance exam registration, admit card downloads, and result printing for students.',
    iconName: 'GraduationCap',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: false,
    sortOrder: 100,
  },
  {
    id: 'srv-banking',
    slug: 'banking-financial-services-moradabad',
    category: 'banking_utility',
    titleHi: 'बैंकिंग व वित्तीय सहायता (जहां अधिकृत हो)',
    titleEn: 'Banking & Financial Services (Where Authorized)',
    descriptionHi: 'केवल अधिकृत सेवा माध्यमों के अनुसार बैंकिंग सहायता व डिजिटल लेनदेन मार्गदर्शन।',
    descriptionEn: 'Banking assistance strictly through authorized service channels.',
    iconName: 'Wallet',
    requiresAuthorizationNote: true,
    authorizationNoteHi: 'सेवा की पुष्टि के लिए कृपया केंद्र पर कॉल करें।',
    authorizationNoteEn: 'Please call the centre to confirm service availability.',
    isActive: true,
    isPopular: false,
    sortOrder: 110,
  },
  {
    id: 'srv-bills',
    slug: 'bill-payments-recharge-moradabad',
    category: 'banking_utility',
    titleHi: 'बिल भुगतान व मोबाइल रिचार्ज',
    titleEn: 'Bill Payments & Recharge',
    descriptionHi: 'बिजली बिल, पानी बिल, मोबाइल, DTH रिचार्ज व रसीद प्रिंट सुविधा।',
    descriptionEn: 'Electricity, water bill payments, mobile/DTH recharges, and payment receipts.',
    iconName: 'Zap',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: true,
    sortOrder: 120,
  },
  {
    id: 'srv-print',
    slug: 'printing-scanning-photocopy-moradabad',
    category: 'document_services',
    titleHi: 'प्रिंटिंग, स्कैनिंग व फोटोकॉपी',
    titleEn: 'Printing, Scanning & Photocopying',
    descriptionHi: 'कलर/ब्लैक एंड व्हाइट प्रिंटआउट, डॉक्यूमेंट स्कैनिंग, PDF और फोटोकॉपी सेवाएं।',
    descriptionEn: 'Colour/B&W printouts, document scanning, PDF creation, and photocopying.',
    iconName: 'Printer',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: false,
    sortOrder: 130,
  },
  {
    id: 'srv-docs',
    slug: 'online-forms-document-services-moradabad',
    category: 'document_services',
    titleHi: 'ऑनलाइन फॉर्म व दस्तावेज़ सेवाएं',
    titleEn: 'Online Forms & Document Services',
    descriptionHi: 'फोटो/साइन रिसाइज, PDF मर्ज, ऑनलाइन अपलोड और सामान्य दस्तावेज़ तैयारी।',
    descriptionEn: 'Photo/signature resizing, PDF merging, online uploads, and document prep.',
    iconName: 'FileText',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: false,
    sortOrder: 140,
  },
];

export const DEFAULT_FAQS = [
  {
    id: 'csc-faq-1',
    questionHi: 'क्या City Connect एक सरकारी कार्यालय है?',
    questionEn: 'Is City Connect a government office?',
    answerHi:
      'नहीं। City Connect मुरादाबाद में स्थित एक स्थानीय कॉमन सर्विस सेंटर (CSC) / डिजिटल सेवा केंद्र है, जो ग्राहकों को ऑनलाइन फॉर्म, दस्तावेज़ और डिजिटल सेवाओं में सहायता प्रदान करता है।',
    answerEn:
      'No. City Connect is a local Common Service Centre (CSC) / digital service business in Moradabad that assists customers with online forms, documents, and digital services.',
  },
  {
    id: 'csc-faq-2',
    questionHi: 'मैं सेवा के लिए कैसे संपर्क या अपॉइंटमेंट ले सकता हूँ?',
    questionEn: 'How can I contact City Connect for a service?',
    answerHi:
      'आप सीधे 9760440055 पर कॉल कर सकते हैं, व्हाट्सऐप पर संदेश भेज सकते हैं, या हमारी वेबसाइट पर सेवा अनुरोध (Enquiry) फॉर्म भर सकते हैं।',
    answerEn:
      'You can call 9760440055 directly, message us on WhatsApp, or submit a service enquiry through our website.',
  },
  {
    id: 'csc-faq-3',
    questionHi: 'क्या मुझे इस वेबसाइट पर आधार नंबर या OTP देना होगा?',
    questionEn: 'Do I need to enter my Aadhaar number or OTP on this website?',
    answerHi:
      'बिल्कुल नहीं। हमारा ऑनलाइन पूछताछ फॉर्म केवल आपका नाम, मोबाइल नंबर और आवश्यक सेवा का विवरण पूछता है। आधार, OTP, पासवर्ड या बैंक PIN कभी भी वेबसाइट फॉर्म में न भरें।',
    answerEn:
      'No. Our online enquiry form only asks for your name, mobile number, and required service. Never enter Aadhaar numbers, OTPs, passwords, or bank PINs into general enquiry forms.',
  },
  {
    id: 'csc-faq-4',
    questionHi: 'आधार, आयुष्मान या बैंकिंग जैसी सेवाएं कब उपलब्ध होती हैं?',
    questionEn: 'When are Aadhaar, Ayushman, or banking services available?',
    answerHi:
      'ऐसी सेवाएं केवल सक्रिय आधिकारिक प्राधिकरण के अधीन ही प्रदान की जाती हैं। केंद्र पर आने से पहले कृपया 9760440055 पर कॉल या व्हाट्सऐप करके उपलब्धता की पुष्टि कर लें।',
    answerEn:
      'These services are offered strictly where active authorization is available. Please call or WhatsApp 9760440055 to confirm availability before visiting.',
  },
];

export function buildWhatsAppLink(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/\D/g, '') || DEFAULT_WHATSAPP;
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export function buildTelLink(phone: string): string {
  const digits = phone.replace(/\D/g, '') || DEFAULT_PHONE;
  return `tel:+91${digits.slice(-10)}`;
}
