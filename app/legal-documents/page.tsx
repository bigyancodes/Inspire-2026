'use client';

import { useState } from 'react';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';

const capsStyles = {
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
} as const;

const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

type DocumentType = 'privacy' | 'terms' | 'cookies';

const documents = {
  privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'September 2026',
    content: `
      <h2>1. Information We Collect</h2>
      <p>Inspire International Employment Pvt. Ltd. ("Inspire", "we", "us", or "our") collects information you provide directly to us, such as when you create an account, submit a job application, contact us, or otherwise interact with our services.</p>

      <h3>Personal Information & Biometrics</h3>
      <ul>
        <li>Name, email address, and phone number</li>
        <li>Date of birth, nationality, and citizenship details</li>
        <li>Educational qualifications and certified trade experience</li>
        <li>Passport, visa, and Government DOFE labor approval records</li>
        <li>Medical fitness certificates and mandatory biometric enrollment for FEIMS</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Process job applications and match candidates with employers</li>
        <li>Verify identity and conduct background checks</li>
        <li>Communicate about opportunities and application status</li>
        <li>Comply with legal and regulatory requirements</li>
        <li>Improve our services and user experience</li>
      </ul>

      <h2>3. Information Sharing</h2>
      <p>We may share your information with:</p>
      <ul>
        <li>Prospective employers (with your consent)</li>
        <li>Government authorities for visa and work permit processing</li>
        <li>Partner agencies for document verification</li>
        <li>Service providers who assist in our operations</li>
      </ul>

      <h2>4. Data Security</h2>
      <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>

      <h2>5. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access your personal information</li>
        <li>Correct inaccurate data</li>
        <li>Request deletion of your data</li>
        <li>Object to processing of your information</li>
        <li>Data portability</li>
      </ul>

      <h2>6. Contact Us</h2>
      <p>If you have questions about this Privacy Policy, please contact us at:</p>
      <p>Email: info@inspireintl.com.np<br/>
      Phone: 01-5919190<br/>
      Address: Battisputali, Kathmandu, Nepal</p>
    `
  },
  terms: {
    title: 'Terms of Service',
    lastUpdated: 'November 1, 2024',
    content: `
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing or using the services of Inspire International Employment Pvt. Ltd., you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>

      <h2>2. Services Description</h2>
      <p>Inspire provides international recruitment and employment services, including but not limited to:</p>
      <ul>
        <li>Job placement assistance</li>
        <li>Documentation and visa processing</li>
        <li>Pre-departure orientation</li>
        <li>Post-placement support</li>
      </ul>

      <h2>3. User Obligations</h2>
      <p>You agree to:</p>
      <ul>
        <li>Provide accurate and complete information</li>
        <li>Maintain the confidentiality of your account</li>
        <li>Notify us of any unauthorized use</li>
        <li>Comply with all applicable laws</li>
        <li>Not misuse our services</li>
      </ul>

      <h2>4. Fees and Payment</h2>
      <p>Our services are free for job seekers. We do not charge candidates for:</p>
      <ul>
        <li>Job application processing</li>
        <li>Interview coordination</li>
        <li>Basic documentation assistance</li>
      </ul>
      <p>Any fees for special services will be clearly communicated in advance.</p>

      <h2>5. Limitation of Liability</h2>
      <p>Inspire shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our services.</p>

      <h2>6. Disclaimer</h2>
      <p>While we strive to match candidates with suitable employers, we do not guarantee employment. Final hiring decisions rest with employers.</p>

      <h2>7. Termination</h2>
      <p>We reserve the right to terminate or suspend your access to our services at our sole discretion, without notice, for conduct that we believe violates these Terms.</p>

      <h2>8. Governing Law</h2>
      <p>These Terms shall be governed by the laws of Nepal. Any disputes shall be subject to the exclusive jurisdiction of the courts in Kathmandu.</p>

      <h2>9. Contact Information</h2>
      <p>For questions about these Terms, contact us at:<br/>
      Email: info@inspireintl.com.np<br/>
      Phone: 01-5919190</p>
    `
  },
  cookies: {
    title: 'Cookie Policy',
    lastUpdated: 'November 1, 2024',
    content: `
      <h2>1. What Are Cookies</h2>
      <p>Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience and allow certain features to work.</p>

      <h2>2. Types of Cookies We Use</h2>

      <h3>Essential Cookies</h3>
      <p>These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas.</p>

      <h3>Analytics Cookies</h3>
      <p>We use analytics cookies to understand how visitors interact with our website. This helps us improve our website and services.</p>

      <h3>Functional Cookies</h3>
      <p>These cookies enable personalized features such as remembering your preferences and choices.</p>

      <h3>Marketing Cookies</h3>
      <p>These cookies may be set by our advertising partners to build a profile of your interests and show relevant advertisements on other sites.</p>

      <h2>3. Managing Cookies</h2>
      <p>You can control and manage cookies in various ways:</p>
      <ul>
        <li>Browser settings - Most browsers allow you to refuse or accept cookies</li>
        <li>Delete cookies - You can delete cookies already stored on your device</li>
        <li>Block cookies - You can set your browser to block all or certain cookies</li>
      </ul>

      <h2>4. Third-Party Cookies</h2>
      <p>We may use third-party services that set their own cookies, including:</p>
      <ul>
        <li>Google Analytics for website analytics</li>
        <li>Facebook Pixel for advertising</li>
        <li>LinkedIn Insights for professional networking features</li>
      </ul>

      <h2>5. Updates to This Policy</h2>
      <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>

      <h2>6. Contact Us</h2>
      <p>If you have questions about our use of cookies, please contact us at:<br/>
      Email: info@inspireintl.com.np<br/>
      Phone: 01-5919190</p>
    `
  }
};

export default function LegalDocumentsPage() {
  const [activeDocument, setActiveDocument] = useState<DocumentType>('privacy');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />

      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-amber-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-amber-950/20" />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-24 top-24 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.15),_transparent_65%)] blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <div className="text-center space-y-6">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Legal Documents
            </span>

            <h1 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-5xl">
              Legal & Compliance
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Our commitment to transparency, privacy, and ethical practices.
            </p>
          </div>
        </div>
      </section>

      {/* Document Tabs */}
      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl">
          {/* Tab Navigation */}
          <div className="mb-8 flex flex-wrap gap-3 justify-center">
            {Object.entries(documents).map(([key, doc]) => (
              <button
                key={key}
                onClick={() => setActiveDocument(key as DocumentType)}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition-all ${activeDocument === key
                  ? 'bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] text-white shadow-lg'
                  : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  } ring-1 ${activeDocument === key
                    ? 'ring-transparent'
                    : 'ring-slate-200 dark:ring-slate-700'
                  }`}
              >
                {doc.title}
              </button>
            ))}
          </div>

          {/* Document Content */}
          <div className={`${CARD} p-8 sm:p-12`}>
            <div className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {documents[activeDocument].title}
              </h2>
              <p className={`mt-2 ${capsStyles.meta} text-slate-500 dark:text-slate-400`}>
                Last Updated: {documents[activeDocument].lastUpdated}
              </p>
            </div>

            <div
              className="prose prose-slate max-w-none dark:prose-invert prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-ul:my-4 prose-li:my-1"
              dangerouslySetInnerHTML={{ __html: documents[activeDocument].content }}
            />

            {/* Download/Print Options */}
            <div className="mt-12 flex flex-wrap gap-4 border-t border-slate-200 pt-8 dark:border-slate-700">
              <button className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </button>
              <button className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Document
              </button>
            </div>
          </div>

          {/* Contact Card */}
          <div className={`mt-8 ${CARD} bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-8`}>
            <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
              Questions About Our Policies?
            </h3>
            <p className="mb-6 text-slate-600 dark:text-slate-300">
              If you have any questions or concerns about our legal documents and policies, please don't hesitate to contact our legal team.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:info@inspireintl.com.np"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Legal Team
              </a>
              <a
                href="tel:015919190"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500 bg-white px-6 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:border-emerald-400 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-slate-800"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter variant="full" />
    </div>
  );
}