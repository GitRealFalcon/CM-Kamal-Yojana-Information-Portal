'use client';

import { useEffect, useRef } from 'react';
import type { Language } from '@/lib/schemas';
import { trackArticleView } from '@/lib/analytics';

interface ArticleViewTrackerProps {
  slug: string;
  title: string;
  language: Language;
  verificationStatus: string;
}

export function ArticleViewTracker({
  slug,
  title,
  language,
  verificationStatus,
}: ArticleViewTrackerProps) {
  const lastKey = useRef<string | null>(null);

  useEffect(() => {
    const key = `${language}:${slug}`;
    if (lastKey.current === key) return;
    lastKey.current = key;
    trackArticleView({
      slug,
      title,
      language,
      verificationStatus,
    });
  }, [slug, title, language, verificationStatus]);

  return null;
}
