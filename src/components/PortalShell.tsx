import type { ReactNode } from 'react';
import type { Language } from '@/lib/schemas';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

interface PortalShellProps {
  language: Language;
  alternateHref?: string;
  children: ReactNode;
}

export function PortalShell({ language, alternateHref, children }: PortalShellProps) {
  return (
    <div lang={language} className={`flex min-h-screen flex-col ${language === 'hi' ? 'font-hindi' : ''}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-[#14532D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {language === 'hi' ? 'मुख्य सामग्री पर जाएं' : 'Skip to main content'}
      </a>
      <SiteHeader language={language} alternateHref={alternateHref} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter language={language} />
    </div>
  );
}
