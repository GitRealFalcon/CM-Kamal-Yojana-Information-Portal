'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import type { FaqItem, Language } from '@/lib/schemas';
import { VerificationBadge } from './VerificationBadge';
import { trackFaqExpand } from '@/lib/analytics';

interface FaqAccordionProps {
  items: FaqItem[];
  language: Language;
}

export function FaqAccordion({ items, language }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isHi = language === 'hi';

  return (
    <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => {
                  const nextOpen = isOpen ? null : item.id;
                  if (nextOpen) {
                    trackFaqExpand(item.id, language);
                  }
                  setOpenId(nextOpen);
                }}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8FAFC]"
              >
                <span className="text-base font-semibold text-[#16324F]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#14532D] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen ? (
              <div
                id={`faq-panel-${item.id}`}
                className="px-5 pb-5 text-sm leading-relaxed text-[#172033]"
              >
                <p className="mb-3">{item.answer}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <VerificationBadge status={item.verificationStatus} language={language} />
                  {item.relatedArticleSlug ? (
                    <Link
                      href={`/${language}/articles/${item.relatedArticleSlug}/`}
                      className="text-xs font-semibold text-[#14532D] underline hover:text-[#16324F]"
                    >
                      {isHi ? 'संबंधित गाइड पढ़ें' : 'Read related guide'}
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
