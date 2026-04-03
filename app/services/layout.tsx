import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services - Inspire International Employment | Recruitment & Manpower Solutions',
  description: 'Professional recruitment services for job seekers and employers. International job placement, visa support, talent sourcing, and workforce solutions across 10+ countries. Licensed by Nepal DOFE.',
  keywords: [
    'recruitment services Nepal',
    'manpower services',
    'international job placement',
    'overseas employment services',
    'visa support Nepal',
    'talent sourcing',
    'workforce solutions',
    'recruitment agency services',
    'job placement services',
    'employer solutions Nepal',
  ],
  openGraph: {
    title: 'Our Services - Inspire International Employment',
    description: 'Professional recruitment services for job seekers and employers. International job placement, visa support, talent sourcing, and workforce solutions.',
    url: 'https://inspire.com.np/services',
    siteName: 'Inspire International Employment',
    images: [
      {
        url: 'https://inspire.com.np/images/brand-logo.png',
        width: 1200,
        height: 630,
        alt: 'Inspire International Employment Services',
      },
    ],
    locale: 'en_NP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Services - Inspire International Employment',
    description: 'Professional recruitment services for job seekers and employers. International job placement, visa support, talent sourcing, and workforce solutions.',
    images: ['https://inspire.com.np/images/brand-logo.png'],
  },
  alternates: {
    canonical: 'https://inspire.com.np/services',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
