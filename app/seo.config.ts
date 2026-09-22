import { Metadata } from 'next';

export const siteConfig = {
  name: 'Inspire International Employment',
  shortName: 'Inspire Nepal',
  description: 'Nepal\'s #1 trusted manpower recruitment agency. Leading international employment services with 5,000+ successful placements across GCC, Europe & Asia. DOFE licensed, ISO certified.',
  url: 'https://inspire.com.np',
  ogImage: 'https://inspire.com.np/og-image.png',
  links: {
    linkedin: 'https://www.linkedin.com/company/inspire-international-employment',
    facebook: 'https://www.facebook.com/InspireNepalOfficial',
    instagram: 'https://www.instagram.com/inspirenp_int',
    youtube: 'https://www.youtube.com/@InspireEmploymentNepal',
    whatsapp: 'https://wa.me/9779700684245',
  },
  license: 'DOFE License #1363/074-075',
  keywords: [
    'Nepal manpower',
    'best recruitment agency Nepal',
    'top manpower company Nepal',
    'Nepal recruitment agency',
    'international employment Nepal',
    'foreign employment Nepal',
    'Nepal manpower agency',
    'best manpower company in Nepal',
    'Japan SSW visa Nepal',
    'Specified Skilled Worker Japan Nepal',
    'Japan TITP recruitment Nepal',
    'Europe work permit Nepal',
    'Poland work visa Nepal',
    'Nepal to Qatar jobs',
    'Nepal to UAE jobs',
    'Nepal to Saudi Arabia jobs',
    'Nepal to Kuwait jobs',
    'Nepal to Malaysia jobs',
    'Nepal to Europe jobs',
    'DOFE licensed manpower',
    'ISO certified recruitment Nepal',
    'ethical recruitment Nepal',
    'Inspire International Employment',
    'manpower consultancy Nepal',
    'overseas recruitment Nepal',
    'Gulf jobs from Nepal',
    'trusted manpower Nepal',
    '#1 manpower company Nepal'
  ],
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Inspire International - #1 Manpower Company in Nepal | DOFE Licensed',
    template: '%s | Inspire International Employment Nepal'
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: 'Inspire International Employment' }],
  creator: 'Inspire International Employment Pvt. Ltd.',
  publisher: 'Inspire International Employment',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'ne_NP',
    url: siteConfig.url,
    title: 'Inspire International - Nepal\'s #1 Trusted Manpower Agency',
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Inspire International Employment - Leading Manpower Agency in Nepal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inspire International - Nepal\'s Top Manpower Company',
    description: 'Leading recruitment agency with 5,000+ placements. DOFE licensed, ISO certified. Your trusted partner for international employment.',
    images: [siteConfig.ogImage],
    creator: '@InspireNepal',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-verification-code',
    yandex: 'yandex-verification-code',
    yahoo: 'yahoo-verification-code',
  },
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'en-US': siteConfig.url,
      'ne-NP': `${siteConfig.url}/ne`,
    },
  },
  category: 'business',
  classification: 'Recruitment Agency',
};

// Page-specific metadata
export const pageMetadata = {
  home: {
    title: 'Inspire International - #1 Manpower Company in Nepal | DOFE Licensed',
    description: 'Nepal\'s most trusted recruitment agency with 5,000+ successful placements. Licensed by DOFE, ISO certified. Expert recruitment to GCC, Europe & Asia. Contact us today!',
    keywords: [...siteConfig.keywords, 'home', 'main page'],
  },
  about: {
    title: 'About Us - Nepal\'s Leading Ethical Recruitment Agency Since 2017',
    description: 'Learn about Inspire International Employment - Nepal\'s premier manpower agency. DOFE licensed #1363/074-075, NAFEA member, 227+ global partners, 100% ethical recruitment.',
    keywords: ['about inspire international', 'Nepal manpower company history', 'ethical recruitment Nepal', 'NAFEA member agency'],
  },
  jobs: {
    title: 'Latest Foreign Jobs from Nepal - 147+ Active Openings | Apply Now',
    description: 'Browse latest international job opportunities from Nepal. Verified positions in UAE, Saudi Arabia, Qatar, Kuwait, Malaysia, Europe. Free registration, no hidden charges.',
    keywords: ['foreign jobs Nepal', 'Gulf jobs Nepal', 'overseas employment Nepal', 'latest vacancies Nepal', 'apply foreign jobs'],
  },
  contact: {
    title: 'Contact Nepal\'s Top Manpower Agency - 24/7 Support Available',
    description: 'Get in touch with Inspire International Employment. Office: Battisputali, Kathmandu. Phone: 01-5919190. Email: info@inspireintl.com.np. WhatsApp available.',
    keywords: ['contact manpower Nepal', 'recruitment agency contact', 'Battisputali manpower', 'Kathmandu recruitment office'],
  },
  partners: {
    title: 'Partner With Nepal\'s #1 Recruitment Agency - 227+ Global Employers',
    description: 'Join 227+ global employers who trust Inspire for ethical recruitment from Nepal. Fast deployment, pre-screened talent, full compliance. 98% client satisfaction.',
    keywords: ['hire from Nepal', 'Nepal recruitment partners', 'employer services Nepal', 'bulk recruitment Nepal'],
  },
  leadership: {
    title: 'Leadership Team - Experienced Recruitment Professionals',
    description: 'Meet the leadership team behind Nepal\'s most trusted manpower agency. Led by industry veterans with 35+ years combined experience in international recruitment.',
    keywords: ['inspire leadership', 'management team', 'recruitment experts Nepal', 'manpower company directors'],
  },
  chairmanMessage: {
    title: 'Chairman\'s Message - Vision for Ethical Recruitment',
    description: 'Message from Devi Prasad Kafle, Chairman of Inspire International Employment. Our commitment to dignity, trust, and ethical recruitment practices.',
    keywords: ['chairman message', 'Devi Prasad Kafle', 'inspire chairman', 'recruitment vision Nepal'],
  },
  legal: {
    title: 'Legal Documents - Privacy Policy, Terms & Conditions',
    description: 'Legal documents, privacy policy, terms of service, and cookie policy for Inspire International Employment. GDPR compliant, transparent policies.',
    keywords: ['privacy policy', 'terms conditions', 'legal documents', 'cookie policy Nepal'],
  },
  japan: {
    title: 'Work in Japan from Nepal - SSW & TITP Programs | Inspire Japan Cell',
    description: 'Official Specified Skilled Worker (SSW) and Technical Intern Training (TITP) pathways for Japan. Accredited language coaching, interview prep, and direct employer contracts.',
    keywords: ['Japan jobs Nepal', 'SSW caregiver Japan Nepal', 'Japan TITP recruitment Nepal', 'learn Japanese for work Nepal', 'Japan employment Kathmandu'],
  },
};

// Structured Data schemas
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: 'Inspire International Employment Pvt. Ltd.',
  alternateName: 'Inspire Nepal',
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  description: siteConfig.description,
  foundingDate: '2017',
  founders: [{
    '@type': 'Person',
    name: 'Devi Prasad Kafle',
    jobTitle: 'Chairman & Founder'
  }],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Battisputali',
    addressLocality: 'Kathmandu',
    addressRegion: 'Bagmati',
    postalCode: '44600',
    addressCountry: 'NP'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 27.7058,
    longitude: 85.3435
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '17:30'
    }
  ],
  contactPoint: [{
    '@type': 'ContactPoint',
    telephone: '01-5919190',
    contactType: 'customer service',
    areaServed: ['NP', 'AE', 'SA', 'QA', 'KW', 'OM', 'BH', 'MY', 'BN', 'PL', 'JP'],
    availableLanguage: ['English', 'Nepali', 'Hindi']
  }],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Government License',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Department of Foreign Employment (DOFE), Nepal'
      },
      name: 'Overseas Employment Agency License #1363/074/075'
    }
  ],
  sameAs: [
    siteConfig.links.facebook,
    siteConfig.links.instagram,
    siteConfig.links.linkedin,
    siteConfig.links.youtube
  ],
  slogan: 'Your Trust, Our Commitment',
  award: 'DOFE Licensed #1363/074-075',
  member: [
    {
      '@type': 'Organization',
      name: 'NAFEA',
      description: 'Nepal Association of Foreign Employment Agencies'
    }
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '1247',
    reviewCount: '892'
  }
};

export const breadcrumbSchema = (items: Array<{ name: string, url: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${siteConfig.url}${item.url}`
  }))
});

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is Inspire International Employment a licensed manpower agency?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Inspire International Employment is fully licensed by the Department of Foreign Employment (DOFE), Government of Nepal with License #1363/074-075. We are also a proud member of NAFEA.'
      }
    },
    {
      '@type': 'Question',
      name: 'Which countries does Inspire International Employment serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We provide recruitment services to 10+ countries including UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain (GCC), Malaysia, Brunei (APAC), Poland, and Japan.'
      }
    },
    {
      '@type': 'Question',
      name: 'Does Inspire charge job seekers for placement services?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No, our services are completely FREE for job seekers. We do not charge any fees for job application processing, interview coordination, or basic documentation assistance.'
      }
    },
    {
      '@type': 'Question',
      name: 'How many workers has Inspire International placed?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We have successfully placed over 5,000+ Nepali professionals globally since our establishment in 2017, with a 98% client satisfaction rate.'
      }
    }
  ]
};

export const jobPostingSchema = (job: {
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  experience: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: job.title,
  hiringOrganization: {
    '@type': 'Organization',
    name: job.company,
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: job.location,
    },
  },
  employmentType: 'FULL_TIME',
  baseSalary: {
    '@type': 'MonetaryAmount',
    currency: 'USD',
    value: job.salary,
  },
  experienceRequirements: job.experience,
});