import type { Language } from './schemas';
import { SITE_URL } from './site';

export interface DataLayerEvent {
  event: string;
  [key: string]: unknown;
}

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

export function pushDataLayer(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event,
      ...params,
    });
  } catch {
    // Analytics must never interrupt user interactions.
  }
}

function getNormalizedPath(pathname: string): string {
  if (!pathname) return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function trackPageView(pathname: string): void {
  if (typeof window === 'undefined') return;
  const pagePath = getNormalizedPath(pathname);
  pushDataLayer('page_view', {
    page_path: pagePath,
    page_location: `${SITE_URL}${pagePath}`,
    page_title: document.title,
    language: pagePath.startsWith('/hi/') ? 'hi' : pagePath.startsWith('/en/') ? 'en' : 'hi',
  });
}

export function trackLanguageSwitch(
  fromLanguage: Language,
  toLanguage: Language,
  targetPath: string,
): void {
  pushDataLayer('language_switch', {
    from_language: fromLanguage,
    to_language: toLanguage,
    page_path: getNormalizedPath(targetPath),
  });
}

export function trackArticleView(params: {
  slug: string;
  title: string;
  language: Language;
  verificationStatus: string;
}): void {
  pushDataLayer('article_view', {
    article_slug: params.slug,
    article_title: params.title,
    language: params.language,
    verification_status: params.verificationStatus,
  });
}

export function trackSearchInteraction(params: {
  action: 'query' | 'result_click';
  language: Language;
  searchTermLength: number;
  resultsCount: number;
  resultType?: string;
}): void {
  // Intentionally omit raw user query text to avoid sending accidental PII.
  pushDataLayer('search_interaction', {
    search_action: params.action,
    language: params.language,
    search_term_length: params.searchTermLength,
    results_count: params.resultsCount,
    ...(params.resultType ? { result_type: params.resultType } : {}),
  });
}

export function trackFaqExpand(faqId: string, language: Language): void {
  pushDataLayer('faq_expand', {
    faq_id: faqId,
    language,
  });
}

export function trackEligibilityInteraction(params: {
  action: 'submit' | 'reset';
  language: Language;
  outcome?: string;
}): void {
  // Intentionally omit individual eligibility form answers for user privacy.
  pushDataLayer('eligibility_check', {
    check_action: params.action,
    language: params.language,
    ...(params.outcome ? { outcome: params.outcome } : {}),
  });
}

export function trackOfficialSourceClick(params: {
  sourceUrl: string;
  sourceId?: string;
  language: Language;
}): void {
  pushDataLayer('official_source_click', {
    source_url: params.sourceUrl,
    ...(params.sourceId ? { source_id: params.sourceId } : {}),
    language: params.language,
  });
}

export function trackDocumentDownload(params: {
  action: 'print_checklist' | 'file_download';
  documentId: string;
  language: Language;
  completedCount?: number;
}): void {
  pushDataLayer('document_download', {
    download_action: params.action,
    document_id: params.documentId,
    language: params.language,
    ...(typeof params.completedCount === 'number'
      ? { completed_count: params.completedCount }
      : {}),
  });
}
