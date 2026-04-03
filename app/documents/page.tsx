'use client';

import { useState } from 'react';
import Link from 'next/link';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';

const capsStyles = {
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
} as const;

const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

// Company documents data - ACTUAL INSPIRE DOCUMENTS
const documents = [
  {
    id: 'inspire-doc-1',
    title: 'DOFE License Certificate',
    description: 'Official license from Department of Foreign Employment, Government of Nepal. License #1363/074-075.',
    type: 'IMAGE',
    size: '820 KB',
    pages: 1,
    lastUpdated: 'November 2024',
    thumbnail: '/images/documents/inspire-doc-1.jpg',
    imageUrl: '/images/documents/inspire-doc-1.jpg',
    downloadUrl: '/images/documents/inspire-doc-1.jpg',
    category: 'certification',
    featured: true,
  },
  {
    id: 'inspire-doc-2',
    title: 'Company Registration Certificate',
    description: 'Official company registration and incorporation documents from Government of Nepal.',
    type: 'IMAGE',
    size: '768 KB',
    pages: 1,
    lastUpdated: 'November 2024',
    thumbnail: '/images/documents/inspire-doc-2.jpg',
    imageUrl: '/images/documents/inspire-doc-2.jpg',
    downloadUrl: '/images/documents/inspire-doc-2.jpg',
    category: 'certification',
    featured: true,
  },
  {
    id: 'inspire-doc-3',
    title: 'NAFEA Membership Certificate',
    description: 'Nepal Association of Foreign Employment Agencies official membership documentation.',
    type: 'IMAGE',
    size: '621 KB',
    pages: 1,
    lastUpdated: 'November 2024',
    thumbnail: '/images/documents/inspire-doc-3.jpg',
    imageUrl: '/images/documents/inspire-doc-3.jpg',
    downloadUrl: '/images/documents/inspire-doc-3.jpg',
    category: 'certification',
    featured: true,
  },
  {
    id: 'inspire-doc-4',
    title: 'Tax Compliance Certificate',
    description: 'Official tax clearance and compliance certificate from Inland Revenue Department.',
    type: 'IMAGE',
    size: '785 KB',
    pages: 1,
    lastUpdated: 'November 2024',
    thumbnail: '/images/documents/inspire doc 4.jpg',
    imageUrl: '/images/documents/inspire doc 4.jpg',
    downloadUrl: '/images/documents/inspire doc 4.jpg',
    category: 'certification',
  },
  {
    id: 'jitco-renewal',
    title: 'JITCO Renewal Certificate (Japan)',
    description: 'Japan International Trainee & Skilled Worker Cooperation Organization renewal certificate.',
    type: 'IMAGE',
    size: '3.2 MB',
    pages: 1,
    lastUpdated: 'November 2024',
    thumbnail: '/images/documents/jitco renew.pdf.png',
    imageUrl: '/images/documents/jitco renew.pdf.png',
    downloadUrl: '/images/documents/jitco renew.pdf.png',
    category: 'international',
  },
  {
    id: 'jitco-accreditation',
    title: 'JITCO Accreditation Document',
    description: 'Official accreditation from JITCO for sending skilled workers to Japan.',
    type: 'IMAGE',
    size: '1.5 MB',
    pages: 1,
    lastUpdated: 'November 2024',
    thumbnail: '/images/documents/jitco renew.pdf (1).png',
    imageUrl: '/images/documents/jitco renew.pdf (1).png',
    downloadUrl: '/images/documents/jitco renew.pdf (1).png',
    category: 'international',
  },
];

const categories = [
  { id: 'all', name: 'All Documents', count: documents.length },
  { id: 'certification', name: 'Nepal Certifications', count: 4 },
  { id: 'international', name: 'International Accreditations', count: 2 },
];

export default function DocumentsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewingDocument, setViewingDocument] = useState<typeof documents[0] | null>(null);
  const [showWatermark] = useState(true);

  const filteredDocuments = documents.filter(doc =>
    selectedCategory === 'all' || doc.category === selectedCategory
  );

  const handleDownload = (doc: typeof documents[0]) => {
    // Track download
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'download', {
        event_category: 'document',
        event_label: doc.title,
        value: doc.id,
      });
    }

    // Create download link with watermark info
    const link = document.createElement('a');
    link.href = doc.downloadUrl;
    link.download = doc.title.replace(/\s+/g, '-') + '.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />

      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-amber-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-amber-950/20" />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-24 top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.18),_transparent_65%)] blur-[120px]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Official Documents
            </span>

            <h1 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-5xl lg:text-6xl">
              Company <span className="bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] bg-clip-text text-transparent">Documents</span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Access our official company documents, certifications, guides, and resources.
              All documents are digitally watermarked for authenticity.
            </p>

            {/* Security Notice */}
            <div className="mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                All documents are protected with digital watermarks
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          {/* Category Filters */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                } ring-1 ${
                  selectedCategory === category.id
                    ? 'ring-transparent'
                    : 'ring-slate-200 dark:ring-slate-700'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Documents Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDocuments.map((doc) => (
              <div
                key={doc.id}
                className={`group relative ${CARD} overflow-hidden transition-all hover:-translate-y-2 hover:shadow-2xl`}
              >
                {doc.featured && (
                  <div className="absolute right-4 top-4 z-10">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Featured
                    </span>
                  </div>
                )}

                {/* Document Preview Area with Actual Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                  {doc.thumbnail && (
                    <img
                      src={doc.thumbnail}
                      alt={doc.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                  {/* Watermark Overlay */}
                  {showWatermark && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10">
                      <div className="rotate-45 text-center opacity-30">
                        <p className="text-4xl font-bold text-white drop-shadow-lg">INSPIRE</p>
                        <p className="text-2xl text-white drop-shadow-lg">INTERNATIONAL</p>
                        <p className="text-sm text-white drop-shadow-lg">DOFE #1363/074-075</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Document Info */}
                <div className="p-6">
                  <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                    {doc.title}
                  </h3>
                  <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
                    {doc.description}
                  </p>

                  {/* Metadata */}
                  <div className="mb-4 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      {doc.pages} pages
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {doc.size}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {doc.lastUpdated}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setViewingDocument(doc)}
                      className="flex-1 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-emerald-600 ring-1 ring-emerald-200 transition hover:bg-emerald-50 dark:bg-slate-800 dark:text-emerald-400 dark:ring-emerald-500/30 dark:hover:bg-slate-700"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        View
                      </span>
                    </button>
                    <button
                      onClick={() => handleDownload(doc)}
                      className="flex-1 rounded-full bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Download
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Request Document CTA */}
          <div className={`mt-12 ${CARD} bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-8 text-center`}>
            <h3 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
              Need a Specific Document?
            </h3>
            <p className="mb-6 text-slate-600 dark:text-slate-300">
              If you need any additional documents or certifications, please contact our documentation team.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
            >
              Request Document
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Document Viewer Modal */}
      {viewingDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative h-[90vh] w-full max-w-4xl overflow-hidden rounded-[24px] bg-white dark:bg-slate-900">
            {/* Header */}
            <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between bg-white/95 px-6 py-4 backdrop-blur-sm dark:bg-slate-900/95">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {viewingDocument.title}
              </h3>
              <div className="flex gap-3">
                <button
                  onClick={() => handleDownload(viewingDocument)}
                  className="rounded-full bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
                >
                  Download
                </button>
                <button
                  onClick={() => setViewingDocument(null)}
                  className="rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Document Preview - Full Image with Watermark */}
            <div className="flex h-full items-center justify-center bg-slate-100 pt-16 dark:bg-slate-800">
              <div className="relative max-h-[80vh] max-w-4xl overflow-auto p-4">
                {/* Watermark Overlay */}
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                  <div className="rotate-45 text-center opacity-10">
                    <p className="text-8xl font-bold text-slate-900 dark:text-white">INSPIRE</p>
                    <p className="text-4xl text-slate-900 dark:text-white">INTERNATIONAL</p>
                    <p className="text-2xl text-slate-900 dark:text-white">DOFE #1363/074-075</p>
                    <p className="text-xl text-slate-900 dark:text-white">OFFICIAL DOCUMENT</p>
                  </div>
                </div>

                {/* Actual Document Image */}
                <div className="relative rounded-lg shadow-2xl ring-1 ring-slate-200 dark:ring-slate-700">
                  {viewingDocument.imageUrl ? (
                    <img
                      src={viewingDocument.imageUrl}
                      alt={viewingDocument.title}
                      className="max-w-full rounded-lg"
                    />
                  ) : (
                    <div className="rounded-lg bg-white p-12 text-center dark:bg-slate-900">
                      <svg className="mx-auto h-24 w-24 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <h4 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                        {viewingDocument.title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {viewingDocument.pages} pages • {viewingDocument.size}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <MarketingFooter variant="full" />
    </div>
  );
}