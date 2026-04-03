'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Show banner after 2 seconds for better UX
      setTimeout(() => setShowBanner(true), 2000);
    } else {
      // Load saved preferences
      const saved = JSON.parse(consent);
      setPreferences(saved);
      applyCookieSettings(saved);
    }
  }, []);

  const applyCookieSettings = (settings: typeof preferences) => {
    // Apply cookie settings based on user preferences
    if (settings.analytics) {
      // Enable Google Analytics
      (window as any).gtag?.('consent', 'update', {
        analytics_storage: 'granted'
      });
    } else {
      (window as any).gtag?.('consent', 'update', {
        analytics_storage: 'denied'
      });
    }

    if (settings.marketing) {
      // Enable marketing cookies
      (window as any).gtag?.('consent', 'update', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
    } else {
      (window as any).gtag?.('consent', 'update', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  };

  const acceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    };
    setPreferences(allAccepted);
    localStorage.setItem('cookie-consent', JSON.stringify(allAccepted));
    localStorage.setItem('cookie-consent-date', new Date().toISOString());
    applyCookieSettings(allAccepted);
    setShowBanner(false);

    // Track consent event
    (window as any).gtag?.('event', 'cookie_consent', {
      consent_type: 'accept_all'
    });
  };

  const acceptSelected = () => {
    localStorage.setItem('cookie-consent', JSON.stringify(preferences));
    localStorage.setItem('cookie-consent-date', new Date().toISOString());
    applyCookieSettings(preferences);
    setShowBanner(false);
    setShowDetails(false);

    // Track consent event
    (window as any).gtag?.('event', 'cookie_consent', {
      consent_type: 'accept_selected',
      analytics: preferences.analytics,
      marketing: preferences.marketing,
      functional: preferences.functional
    });
  };

  const rejectAll = () => {
    const rejected = {
      necessary: true, // Necessary cookies cannot be rejected
      analytics: false,
      marketing: false,
      functional: false,
    };
    setPreferences(rejected);
    localStorage.setItem('cookie-consent', JSON.stringify(rejected));
    localStorage.setItem('cookie-consent-date', new Date().toISOString());
    applyCookieSettings(rejected);
    setShowBanner(false);

    // Track consent event (using necessary cookies only)
    (window as any).gtag?.('event', 'cookie_consent', {
      consent_type: 'reject_all'
    });
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[9998] bg-black/20 backdrop-blur-sm" />

      {/* Cookie Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-[9999] p-4 sm:p-6">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_25px_80px_rgba(0,0,0,0.25)] ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
            {!showDetails ? (
              // Simple View
              <div className="p-6 sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                        <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        We Value Your Privacy
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 lg:text-base">
                      We use cookies and similar technologies to enhance your browsing experience, analyze site traffic,
                      and provide personalized content. Some cookies are essential for the website to function properly,
                      while others help us improve our services and deliver relevant advertisements.
                    </p>
                    <button
                      onClick={() => setShowDetails(true)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      Manage Preferences
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                    <button
                      onClick={acceptAll}
                      className="rounded-full bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
                    >
                      Accept All Cookies
                    </button>
                    <button
                      onClick={rejectAll}
                      className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      Reject Non-Essential
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-4 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <Link href="/legal-documents" className="hover:text-slate-700 dark:hover:text-slate-300">
                    Privacy Policy
                  </Link>
                  <span>•</span>
                  <Link href="/legal-documents" className="hover:text-slate-700 dark:hover:text-slate-300">
                    Cookie Policy
                  </Link>
                  <span>•</span>
                  <span>GDPR Compliant</span>
                </div>
              </div>
            ) : (
              // Detailed View
              <div className="p-6 sm:p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Cookie Preferences
                    </h3>
                    <button
                      onClick={() => setShowDetails(false)}
                      className="text-slate-500 transition hover:text-slate-700 dark:hover:text-slate-300"
                    >
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Necessary Cookies */}
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white">
                            Necessary Cookies
                          </h4>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                            Essential for the website to function. Cannot be disabled.
                          </p>
                        </div>
                        <div className="ml-4">
                          <input
                            type="checkbox"
                            checked={true}
                            disabled
                            className="h-5 w-5 rounded text-emerald-600"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Analytics Cookies */}
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white">
                            Analytics Cookies
                          </h4>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                            Help us understand how visitors interact with our website.
                          </p>
                        </div>
                        <div className="ml-4">
                          <input
                            type="checkbox"
                            checked={preferences.analytics}
                            onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                            className="h-5 w-5 rounded text-emerald-600"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Marketing Cookies */}
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white">
                            Marketing Cookies
                          </h4>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                            Used to deliver relevant advertisements and track campaigns.
                          </p>
                        </div>
                        <div className="ml-4">
                          <input
                            type="checkbox"
                            checked={preferences.marketing}
                            onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                            className="h-5 w-5 rounded text-emerald-600"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Functional Cookies */}
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white">
                            Functional Cookies
                          </h4>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                            Enable enhanced functionality and personalization.
                          </p>
                        </div>
                        <div className="ml-4">
                          <input
                            type="checkbox"
                            checked={preferences.functional}
                            onChange={(e) => setPreferences({ ...preferences, functional: e.target.checked })}
                            className="h-5 w-5 rounded text-emerald-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      onClick={acceptSelected}
                      className="rounded-full bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
                    >
                      Save Preferences
                    </button>
                    <button
                      onClick={acceptAll}
                      className="rounded-full border border-emerald-500 bg-white px-6 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:bg-slate-800 dark:text-emerald-400 dark:hover:bg-slate-700"
                    >
                      Accept All
                    </button>
                    <button
                      onClick={rejectAll}
                      className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      Reject All
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}