import { CscHeader } from './CscHeader';
import { CscFooter } from './CscFooter';
import { FloatingActions } from './FloatingActions';
import { CookieConsent } from './CookieConsent';
import { JsonLd } from '@/components/JsonLd';
import { buildLocalBusinessJsonLd } from '@/lib/csc-seo';
import type { SiteSettings } from '@/lib/business';

interface CscShellProps {
  settings: SiteSettings;
  children: React.ReactNode;
}

export function CscShell({ settings, children }: CscShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#172033]">
      <JsonLd data={buildLocalBusinessJsonLd(settings)} />
      <CscHeader settings={settings} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <CscFooter settings={settings} />
      <FloatingActions settings={settings} />
      <CookieConsent />
    </div>
  );
}
