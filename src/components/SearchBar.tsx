'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import type { Language } from '@/lib/schemas';
import type { SearchDocument } from '@/lib/content';
import { trackSearchInteraction } from '@/lib/analytics';

interface SearchBarProps {
  items: SearchDocument[];
  language: Language;
  compact?: boolean;
}

export function SearchBar({ items, language, compact = false }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    const prioritized = items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.description.toLowerCase().includes(trimmed),
      )
      .sort((a, b) => (a.language === language ? -1 : 1) - (b.language === language ? -1 : 1));
    return prioritized.slice(0, 6);
  }, [items, query, language]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    const timer = window.setTimeout(() => {
      trackSearchInteraction({
        action: 'query',
        language,
        searchTermLength: trimmed.length,
        resultsCount: results.length,
      });
    }, 600);
    return () => window.clearTimeout(timer);
  }, [query, results.length, language]);

  const placeholder =
    language === 'hi'
      ? 'पात्रता, अनुदान, दस्तावेज या प्रश्न खोजें...'
      : 'Search eligibility, grant, documents, or FAQs...';

  const typeLabel = (type: SearchDocument['type']) => {
    if (language === 'hi') {
      if (type === 'article') return 'लेख';
      if (type === 'faq') return 'FAQ';
      return 'मार्गदर्शिका';
    }
    if (type === 'article') return 'Article';
    if (type === 'faq') return 'FAQ';
    return 'Guide';
  };

  return (
    <div className={`relative w-full ${compact ? 'max-w-sm' : 'max-w-2xl mx-auto'}`}>
      <label htmlFor={compact ? 'header-search' : 'hero-search'} className="sr-only">
        {placeholder}
      </label>
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#475569]"
          aria-hidden="true"
        />
        <input
          id={compact ? 'header-search' : 'hero-search'}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className={`w-full rounded-lg border border-[#CBD5E1] bg-white pl-10 pr-9 text-[#172033] placeholder:text-[#64748B] shadow-xs transition-colors focus:border-[#14532D] focus:outline-none ${
            compact ? 'h-10 text-sm' : 'h-12 text-base'
          }`}
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
            }}
            aria-label={language === 'hi' ? 'खोज साफ करें' : 'Clear search'}
            className="absolute right-2.5 rounded p-1 text-[#475569] hover:text-[#172033]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {isOpen && query.trim().length > 0 ? (
        <div
          role="region"
          aria-label={language === 'hi' ? 'खोज परिणाम' : 'Search results'}
          className="absolute left-0 right-0 z-40 mt-2 overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-lg"
        >
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-[#475569]">
              {language === 'hi'
                ? 'कोई मिलता-जुलता परिणाम नहीं मिला।'
                : 'No matching results found.'}
            </p>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      trackSearchInteraction({
                        action: 'result_click',
                        language,
                        searchTermLength: query.trim().length,
                        resultsCount: results.length,
                        resultType: item.type,
                      });
                      setIsOpen(false);
                      setQuery('');
                    }}
                    className="flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#F8FAFC]"
                  >
                    <div className="min-w-0">
                      <span className="mb-0.5 inline-block rounded bg-[#EFF4F9] px-1.5 py-0.5 text-[11px] font-medium text-[#16324F]">
                        {typeLabel(item.type)} · {item.language.toUpperCase()}
                      </span>
                      <p className="truncate text-sm font-semibold text-[#16324F]">
                        {item.title}
                      </p>
                      <p className="line-clamp-1 text-xs text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#14532D]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
