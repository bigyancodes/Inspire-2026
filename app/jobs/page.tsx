'use client';

import Link from 'next/link';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import JobApplicationModal from '@/components/JobApplicationModal';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jobCategories } from '@/components/constants';

const capsStyles = {
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
  stat: 'text-sm font-medium uppercase tracking-[0.2em]',
} as const;

const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

interface Job {
  id: number | string;
  title: string;
  company: string;
  location: string;
  salary: string;
  category: string;
  type: string;
  experience: string;
  urgent: boolean;
  image: string;
}

const initialJobListings: Job[] = [];

export default function JobsPage() {
  const [jobListings, setJobListings] = useState<Job[]>(initialJobListings);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const [selectedJobForApplication, setSelectedJobForApplication] = useState<string | null>(null);
  const [isGeneralApplication, setIsGeneralApplication] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch('/api/jobs');
        if (res.ok) {
          const data = await res.json();
          setJobListings(data);
        }
      } catch (error) {
        console.error('Failed to fetch jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const filteredJobs = jobListings.filter((job) => {
    const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
    const matchesCountry = selectedCountry === 'all' || job.location.toLowerCase().includes(selectedCountry.toLowerCase());
    const matchesUrgent = !urgentOnly || job.urgent;
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesCountry && matchesUrgent && matchesSearch;
  });

  const handleCloseModal = () => {
    setSelectedJobForApplication(null);
    setIsGeneralApplication(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />

      {/* Image Zoom Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative flex h-full w-full items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <span>Close</span>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <JobApplicationModal
        isOpen={!!selectedJobForApplication || isGeneralApplication}
        onClose={handleCloseModal}
        jobTitle={selectedJobForApplication || ''}
        isGeneralApplication={isGeneralApplication}
        jobCategories={jobCategories}
      />

      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-amber-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-amber-950/20" />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-24 top-24 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.20),_rgba(5,150,105,0.12),_transparent_65%)] blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 top-48 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,_rgba(245,158,11,0.22),_rgba(251,191,36,0.14),_transparent_65%)] blur-[140px]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Career Opportunities
            </span>

            <h1 className="text-5xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-6xl">
              Find Your <span className="bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] bg-clip-text text-transparent">Dream Job</span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Explore verified opportunities with trusted employers across GCC, Europe, and Asia-Pacific.
              Your next career milestone awaits.
            </p>

            {/* Search Bar */}
            <div className="mx-auto max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by job title, company, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-slate-200 bg-white px-6 py-4 pl-14 text-slate-900 placeholder-slate-400 shadow-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500"
                />
                <svg className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="flex w-full items-center justify-between rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 lg:hidden dark:bg-slate-900 dark:ring-slate-800"
              >
                <span className="font-bold text-slate-900 dark:text-white">
                  {showMobileFilters ? 'Hide Filters & Options' : 'Show Filters & Options'}
                </span>
                <svg
                  className={`h-5 w-5 text-slate-500 transition-transform ${showMobileFilters ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className={`space-y-6 ${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
                {/* Destination & Urgency Filter Card */}
                <div className={`${CARD} p-6 space-y-4`}>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">Filter Vacancies</h3>
                  
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                      Destination Country
                    </label>
                    <select
                      value={selectedCountry}
                      onChange={(e) => setSelectedCountry(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <option value="all">All Destinations</option>
                      <option value="Japan">Japan (SSW / TITP)</option>
                      <option value="UAE">United Arab Emirates (Dubai)</option>
                      <option value="Qatar">Qatar (Doha)</option>
                      <option value="Saudi">Saudi Arabia (Riyadh)</option>
                      <option value="Poland">Poland (European Union)</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={urgentOnly}
                      onChange={(e) => setUrgentOnly(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      ⚡ Urgent Deployments Only
                    </span>
                  </label>
                </div>

                {/* Join Talent Pool Card */}
                <div className={`${CARD} overflow-hidden border-2 border-emerald-500/20`}>
                  <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 p-6 dark:from-emerald-950/30 dark:to-cyan-950/30">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">General Application</h3>
                    <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
                      Don't see a match? Submit your application for future openings.
                    </p>
                    <button
                      onClick={() => setIsGeneralApplication(true)}
                      className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-700 hover:shadow-emerald-500/30"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>

                {/* Categories Filter */}
                <div className={`${CARD} p-6`}>
                  <h3 className="mb-4 font-bold text-slate-900 dark:text-white">Categories</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors ${selectedCategory === 'all'
                        ? 'bg-emerald-500 text-white'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                    >
                      <span>All Categories</span>
                      <span className="text-sm font-bold">{jobListings.length}</span>
                    </button>
                    {jobCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors ${selectedCategory === category.id
                          ? 'bg-emerald-500 text-white'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                      >
                        <span>{category.name}</span>
                        <span className="text-sm font-bold">{category.count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTA Card */}
                <div className={`${CARD} overflow-hidden`}>
                  <div className="bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 text-white">
                    <h3 className="mb-2 text-xl font-bold">Need Help?</h3>
                    <p className="mb-4 text-sm opacity-90">
                      Our career counselors are here to guide you
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50"
                    >
                      Contact Us
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Listings */}
            <div className="space-y-6">
              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
                </div>
              ) : filteredJobs.length > 0 ? (
                (filteredJobs || []).map((job) => (
                  <div key={job.id} className="group relative">
                    {/* Glow Effect Layer */}
                    <div className="absolute -inset-0.5 rounded-[40px] bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-emerald-500/30 opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-100" />

                    {/* Card Container */}
                    <div className="relative overflow-hidden rounded-[36px] border border-white/60 bg-white/80 p-3 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900/80 sm:p-4">
                      <div className="flex flex-col gap-6 md:flex-row">
                        {/* Image Section - Larger & Clearer with Zoom */}
                        <div
                          className="relative h-64 w-full shrink-0 cursor-zoom-in overflow-hidden rounded-[28px] shadow-lg md:h-64 md:w-80"
                          onClick={() => setSelectedImage({ src: job.image, alt: job.title })}
                        >
                          <div className="h-full w-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            <img
                              src={job.image}
                              alt={job.title}
                              className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          {/* Urgent Badge */}
                          {job.urgent && (
                            <div className="absolute left-3 top-3 z-20 overflow-hidden rounded-full border border-white/30 bg-red-500/90 px-3 py-1 backdrop-blur-md shadow-lg">
                              <span className="relative z-10 text-[10px] font-bold text-white tracking-widest uppercase">Urgent</span>
                              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                            </div>
                          )}

                          {/* Salary Badge Overlay */}
                          <div className="absolute bottom-3 right-3 z-20 overflow-hidden rounded-full border border-white/30 bg-black/60 px-4 py-1.5 backdrop-blur-md shadow-lg">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-medium text-emerald-400">Salary:</span>
                              <span className="text-sm font-bold text-white">{job.salary}</span>
                            </div>
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="flex flex-1 flex-col justify-between py-2 pr-4">
                          <div className="space-y-4">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                              <div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-cyan-600 transition-all duration-300">
                                  {job.title}
                                </h3>
                                <p className="text-base font-medium text-slate-500 dark:text-slate-400">
                                  {job.company}
                                </p>
                              </div>
                              <span className="self-start rounded-full border border-emerald-100 bg-emerald-50 px-4 py-1.5 text-xs font-bold tracking-wide text-emerald-700 uppercase dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                                {job.type}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                              {job.location && (
                                <span className="flex items-center gap-2">
                                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                  </div>
                                  {job.location}
                                </span>
                              )}
                              {job.experience && job.experience !== 'Not specified' && (
                                <span className="flex items-center gap-2">
                                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                  </div>
                                  {job.experience}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="mt-6 flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                </svg>
                                DOFE Pre-Approved
                              </span>
                              <span className="text-slate-300 dark:text-slate-700">·</span>
                              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Verified Vacancy</span>
                            </div>
                            <button
                              onClick={() => setSelectedJobForApplication(job.title)}
                              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/30 dark:bg-white dark:text-slate-900"
                            >
                              <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                              <span className="relative flex items-center gap-2 group-hover/btn:text-white">
                                Apply Now
                                <svg className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className={`${CARD} p-12 text-center`}>
                  <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">No jobs found</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    Try adjusting your search or filter to find what you're looking for.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl">
          <div className={`${CARD} bg-gradient-to-br from-emerald-500 to-cyan-500 p-12 text-center text-white`}>
            <h2 className="text-3xl font-bold">Can't Find What You're Looking For?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
              Register with us and we'll notify you when matching opportunities become available.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button
                onClick={() => setIsGeneralApplication(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-emerald-600 shadow-lg transition hover:bg-emerald-50 hover:scale-105 animate-pulse ring-4 ring-white/30"
              >
                Apply Now
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <Link
                href="/#process"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white bg-transparent px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Learn Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter variant="full" />
    </div>
  );
}