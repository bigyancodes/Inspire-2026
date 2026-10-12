'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import CookieConsent from './CookieConsent';
import ThemeProvider from './ThemeProvider';

export default function ClientLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ThemeProvider>
      <div className={pathname.startsWith('/khuljasimsim') ? undefined : 'professional-site'}>
        {children}
        <CookieConsent />
      </div>
    </ThemeProvider>
  );
}
