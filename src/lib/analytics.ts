import type { Language } from './schemas';
import { SITE_URL } from './business';

export interface DataLayerEvent {
  event: string;
  [key: string]: unknown;
}

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem('cc_cookie_consent') === 'accepted';
  } catch {
    return false;
  }
}

export function pushDataLayer(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
  } catch {
    // Analytics must never interrupt user interactions.
  }
}

function getNormalizedPath(pathname: string): string {
  if (!pathname) return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

// Conversion events — intentionally omit customer name, phone, email, and message (no PII).
export function trackPhoneClick(source: string): void {
  pushDataLayer('phone_click', { cta_source: source });
  if (hasAnalyticsConsent() && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: 'phone_call' });
  }
}

export function trackWhatsAppClick(source: string, serviceSlug?: string): void {
  pushDataLayer('whatsapp_click', {
    cta_source: source,
    ...(serviceSlug ? { service_slug: serviceSlug } : {}),
  });
  if (hasAnalyticsConsent() && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: 'whatsapp' });
  }
}

export function trackEnquirySubmit(serviceSlug: string, preferredContact: 'whatsapp' | 'call'): void {
  pushDataLayer('enquiry_submit', {
    service_slug: serviceSlug,
    preferred_contact: preferredContact,
  });
  if (hasAnalyticsConsent() && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', { content_category: serviceSlug });
  }
}

export function trackServiceView(serviceSlug: string): void {
  pushDataLayer('service_view', { service_slug: serviceSlug });
}

export function trackContactView(): void {
  pushDataLayer('contact_view', { page_path: '/contact/' });
}

// Legacy exports kept so any existing helper/test imports remain valid.
export function trackPageView(pathname: string): void {
  if (typeof window === 'undefined') return;
  const pagePath = getNormalizedPath(pathname);
  pushDataLayer('page_view', {
    page_path: pagePath,
    page_location: `${SITE_URL}${pagePath}`,
    page_title: document.title,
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
  pushDataLayer('search_interaction', {
    search_action: params.action,
    language: params.language,
    search_term_length: params.searchTermLength,
    results_count: params.resultsCount,
    ...(params.resultType ? { result_type: params.resultType } : {}),
  });
}

export function trackFaqExpand(faqId: string, language: Language): void {
  pushDataLayer('faq_expand', { faq_id: faqId, language });
}

export function trackEligibilityInteraction(params: {
  action: 'submit' | 'reset';
  language: Language;
  outcome?: string;
}): void {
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
