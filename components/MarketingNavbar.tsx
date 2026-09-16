'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type MarketingNavLink = {
  label: string;
  href: string;
};

type MarketingNavPageLink = {
  label: string;
  description: string;
  href: string;
};

type DropdownKey = 'company' | 'resources' | null;
type ThemeMode = 'light' | 'dark';

const capsStyles = {
  nav: 'text-sm font-medium tracking-tight',
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
} as const;

export const MARKETING_NAV_LINKS: MarketingNavLink[] = [
  { label: 'Home', href: '/#home' },
  { label: 'Services', href: '/services' },
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Japan', href: '/japan' },
  { label: 'Jobs', href: '/jobs' },
  { label: 'Contact', href: '/#contact' },
];

export const MARKETING_COMPANY_PAGES: MarketingNavPageLink[] = [
  {
    label: 'About Us',
    description: 'Mission, values, and what sets Inspire apart.',
    href: '/about',
  },
  {
    label: 'Leadership Team',
    description: 'Meet the people guiding Inspire every day.',
    href: '/leadership',
  },
  {
    label: "Chairman's Message",
    description: 'A personal commitment from Devi Prasad Kafle.',
    href: '/chairman-message',
  },
];

export const MARKETING_RESOURCE_PAGES: MarketingNavPageLink[] = [

  {
    label: 'Jobs Board',
    description: 'Search verified overseas jobs and apply instantly.',
    href: '/jobs',
  },
  {
    label: 'Documents',
    description: 'Official documents, licenses and certifications.',
    href: '/documents',
  },
];

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

type MarketingNavbarProps = {
  navigationLinks?: MarketingNavLink[];
  companyPages?: MarketingNavPageLink[];
  resourcePages?: MarketingNavPageLink[];
  offsetTop?: boolean;
  alwaysSolid?: boolean;
};

export default function MarketingNavbar({
  navigationLinks = MARKETING_NAV_LINKS,
  companyPages = MARKETING_COMPANY_PAGES,
  resourcePages = MARKETING_RESOURCE_PAGES,
  offsetTop = true,
  alwaysSolid = false,
}: MarketingNavbarProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    setMounted(true);
    const stored = window.localStorage.getItem('theme') as ThemeMode | null;
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.scrollBehavior = 'smooth';
    window.localStorage.setItem('theme', theme);
  }, [theme, mounted]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Prevent hydration mismatch by rendering a placeholder or default until mounted
  // However, for SEO/Layout stability, we render the default (light) state initially
  // and only switch icon after mount if needed.
  // To avoid the specific hydration error on the SVG path, we can use the mounted check.

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled || alwaysSolid
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:bg-slate-900/95 dark:border-slate-800 dark:shadow-slate-900/50 py-0'
          : 'bg-transparent border-transparent py-2'
          }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo-transparent.png" alt="Inspire International Employment" width={180} height={48} priority className="h-12 w-auto" />
            <span className={`hidden ${capsStyles.badge} text-emerald-600/80 sm:inline-flex`}>Global Platform</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden flex-1 items-center justify-end gap-6 lg:flex">
            <div className="flex items-center gap-6">
              {(navigationLinks || []).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${capsStyles.nav} rounded-full px-3 py-2 text-slate-600 transition hover:bg-white/80 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-emerald-200`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('company')}
                  aria-haspopup="true"
                  aria-expanded={openDropdown === 'company'}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-2 ${capsStyles.nav} text-slate-600 transition hover:bg-white/80 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-emerald-200`}
                >
                  Company
                  <svg className={`h-3 w-3 transition-transform ${openDropdown === 'company' ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5l3 3 3-3" />
                  </svg>
                </button>
                {openDropdown === 'company' && (
                  <div className="absolute left-1/2 top-full z-50 mt-3 w-[340px] -translate-x-1/2 rounded-[26px] border border-emerald-100/70 bg-white/95 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur dark:border-slate-800 dark:bg-slate-900">
                    <p className={`${capsStyles.meta} mb-3 text-emerald-600 dark:text-emerald-300`}>Company</p>
                    <div className="space-y-2">
                      {(companyPages || []).map((page) => (
                        <Link
                          key={page.href}
                          href={page.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex flex-col rounded-2xl p-3 transition hover:bg-emerald-50/70 dark:hover:bg-white/5"
                        >
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">{page.label}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{page.description}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('resources')}
                  aria-haspopup="true"
                  aria-expanded={openDropdown === 'resources'}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-2 ${capsStyles.nav} text-slate-600 transition hover:bg-white/80 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-emerald-200`}
                >
                  Resources
                  <svg className={`h-3 w-3 transition-transform ${openDropdown === 'resources' ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5l3 3 3-3" />
                  </svg>
                </button>
                {openDropdown === 'resources' && (
                  <div className="absolute left-1/2 top-full z-50 mt-3 w-[360px] -translate-x-1/2 rounded-[26px] border border-emerald-100/70 bg-white/95 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur dark:border-slate-800 dark:bg-slate-900">
                    <p className={`${capsStyles.meta} mb-3 text-emerald-600 dark:text-emerald-300`}>Programs & Docs</p>
                    <div className="space-y-2">
                      {(resourcePages || []).map((page) => (
                        <Link
                          key={page.href}
                          href={page.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex flex-col rounded-2xl p-3 transition hover:bg-emerald-50/70 dark:hover:bg-white/5"
                        >
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">{page.label}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{page.description}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/9779700684245"
                target="_blank"
                rel="noreferrer"
                className="hidden lg:inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 hover:shadow-sm dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Helpline: +977 9700684245</span>
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-100/70 bg-white text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-900 dark:border-slate-700 dark:bg-slate-900/70 dark:text-emerald-200 dark:shadow-[0_0_20px_rgba(6,182,212,0.25)]"
              >
                {mounted && theme === 'dark' ? (
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="relative z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-100 bg-white text-emerald-700 shadow-sm transition-colors hover:bg-emerald-50 lg:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-emerald-400"
          >
            <span className="sr-only">Toggle menu</span>
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="h-0.5 w-5 bg-current transition-transform"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="h-0.5 w-5 bg-current transition-opacity"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="h-0.5 w-5 bg-current transition-transform"
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex flex-col bg-white/95 backdrop-blur-xl lg:hidden dark:bg-slate-900/95"
            >
              <div className="flex h-20 items-center justify-between px-4 sm:px-6">
                <Link href="/" onClick={closeMobileMenu} className="flex items-center gap-3">
                  <Image src="/images/brand-logo.png" alt="Inspire" width={120} height={32} className="h-8 w-auto" />
                </Link>
                {/* Close button is handled by the main toggle button which sits above this layer due to z-index */}
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-8">
                <div className="flex flex-col gap-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <p className={`${capsStyles.meta} mb-4 text-slate-400 dark:text-slate-500`}>Navigation</p>
                    <div className="flex flex-col gap-2">
                      {(navigationLinks || []).map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className="text-2xl font-bold text-slate-900 transition-colors hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className={`${capsStyles.meta} mb-4 text-slate-400 dark:text-slate-500`}>Company</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(companyPages || []).map((page) => (
                        <Link
                          key={page.href}
                          href={page.href}
                          onClick={closeMobileMenu}
                          className="rounded-xl bg-slate-50 p-4 transition-colors hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-slate-700"
                        >
                          <span className="block font-semibold text-slate-900 dark:text-white">{page.label}</span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{page.description}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className={`${capsStyles.meta} mb-4 text-slate-400 dark:text-slate-500`}>Resources</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(resourcePages || []).map((page) => (
                        <Link
                          key={page.href}
                          href={page.href}
                          onClick={closeMobileMenu}
                          className="rounded-xl bg-slate-50 p-4 transition-colors hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-slate-700"
                        >
                          <span className="block font-semibold text-slate-900 dark:text-white">{page.label}</span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{page.description}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="pt-4"
                  >
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-4 font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {theme === 'dark' ? (
                        <>
                          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                          Switch to Light Mode
                        </>
                      ) : (
                        <>
                          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                          </svg>
                          Switch to Dark Mode
                        </>
                      )}
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {offsetTop ? <div aria-hidden="true" className="h-20" /> : null}
    </>
  );
}
