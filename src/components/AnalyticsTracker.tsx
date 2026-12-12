'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type { Language } from '@/lib/schemas';
import {
  trackDocumentDownload,
  trackOfficialSourceClick,
  trackPageView,
} from '@/lib/analytics';

const DOWNLOAD_EXT_PATTERN = /\.(pdf|doc|docx|xls|xlsx|csv|zip)(\?.*)?$/i;
const OFFICIAL_GOV_HOST_PATTERN = /(\.gov\.in|\.nic\.in)$/i;

function inferLanguage(pathname: string): Language {
  return pathname.startsWith('/en/') ? 'en' : 'hi';
}

export function AnalyticsTracker() {
  const pathname = usePathname() || '/';
  const hasMounted = useRef(false);
  const lastTrackedPath = useRef<string | null>(null);

  // Track client-side App Router navigation only after initial load
  // so GTM's built-in All Pages trigger does not double-count initial page_view.
  useEffect(() => {
    const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
    if (!hasMounted.current) {
      hasMounted.current = true;
      lastTrackedPath.current = normalized;
      return;
    }
    if (lastTrackedPath.current === normalized) {
      return;
    }
    lastTrackedPath.current = normalized;
    trackPageView(normalized);
  }, [pathname]);

  // Delegated tracking for official government source links and document downloads.
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref) return;

      const lang = inferLanguage(window.location.pathname || '/');

      if (anchor.hasAttribute('download') || DOWNLOAD_EXT_PATTERN.test(rawHref)) {
        const docId =
          anchor.getAttribute('data-analytics-doc') ||
          rawHref.split('/').pop()?.split('?')[0] ||
          'document';
        trackDocumentDownload({
          action: 'file_download',
          documentId: docId,
          language: lang,
        });
        return;
      }

      if (anchor.hasAttribute('data-analytics-source')) {
        trackOfficialSourceClick({
          sourceUrl: anchor.href,
          sourceId: anchor.getAttribute('data-analytics-source') || undefined,
          language: lang,
        });
        return;
      }

      try {
        const url = new URL(anchor.href, window.location.origin);
        if (
          url.origin !== window.location.origin &&
          OFFICIAL_GOV_HOST_PATTERN.test(url.hostname)
        ) {
          trackOfficialSourceClick({
            sourceUrl: url.href,
            language: lang,
          });
        }
      } catch {
        // Ignore malformed URLs.
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
