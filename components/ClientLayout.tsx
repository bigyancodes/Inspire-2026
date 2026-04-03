'use client';

import { ReactNode } from 'react';
import CookieConsent from './CookieConsent';
import ThemeProvider from './ThemeProvider';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <CookieConsent />
    </ThemeProvider>
  );
}