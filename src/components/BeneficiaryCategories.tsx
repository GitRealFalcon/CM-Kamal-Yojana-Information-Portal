import Link from 'next/link';
import { Users, ArrowRight, FileText } from 'lucide-react';
import type { BeneficiaryCategory, GovernmentSource, Language } from '@/lib/schemas';
import { VerificationBadge } from './VerificationBadge';

interface BeneficiaryCategoriesProps {
  categories: BeneficiaryCategory[];
  sources: GovernmentSource[];
  language: Language;
  compact?: boolean;
}

export function BeneficiaryCategories({
  categories,
  sources,
  language,
  compact = false,
}: BeneficiaryCategoriesProps) {
  const isHi = language === 'hi';
  const sourceMap = new Map(sources.map((s) => [s.id, s]));

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {categories.map((cat) => {
        const title = isHi ? cat.titleHi : cat.titleEn;
        const description = isHi ? cat.descriptionHi : cat.descriptionEn;
        const eligibility = isHi ? cat.eligibilityHi : cat.eligibilityEn;
        const benefits = isHi ? cat.benefitsHi : cat.benefitsEn;
        const documents = isHi ? cat.documentsHi : cat.documentsEn;
        const relatedSlug = isHi ? cat.relatedArticleHi : cat.relatedArticleEn;
        const catSources = cat.sourceIds
          .map((id) => sourceMap.get(id))
          .filter((s): s is GovernmentSource => Boolean(s));

        return (
          <article
            key={cat.id}
            className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#CBD5E1]"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF3] text-[#14532D]">
                  <Users className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#16324F] leading-snug">
                  {title}
                </h3>
              </div>
              <VerificationBadge status={cat.verificationStatus} language={language} />
            </div>

            <p className="text-sm text-[#475569] mb-4">{description}</p>

            {!compact ? (
              <>
                <div className="mb-3">
                  <h4 className="text-xs font-bold text-[#16324F] mb-1.5">
                    {isHi ? 'संभावित पात्रता शर्तें' : 'Potential eligibility conditions'}
                  </h4>
                  <ul className="space-y-1 text-sm text-[#172033] list-disc pl-5">
                    {eligibility.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mb-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                  <h4 className="text-xs font-bold text-[#14532D] mb-1">
                    {isHi ? 'संभावित लाभ' : 'Potential benefits'}
                  </h4>
                  <p className="text-sm text-[#172033]">{benefits}</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-xs font-bold text-[#16324F] mb-1.5 inline-flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isHi ? 'संभावित दस्तावेज' : 'Indicative documents'}</span>
                  </h4>
                  <p className="text-xs text-[#475569]">{documents.join(', ')}</p>
                </div>
              </>
            ) : (
              <p className="mb-4 text-sm text-[#172033]">
                <strong className="text-[#14532D]">
                  {isHi ? 'लाभ: ' : 'Benefits: '}
                </strong>
                {benefits}
              </p>
            )}

            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-xs">
              <div className="text-[#475569]">
                <span className="font-semibold text-[#16324F]">
                  {isHi ? 'स्रोत: ' : 'Source: '}
                </span>
                {catSources.map((src, idx) => (
                  <span key={src.id}>
                    {idx > 0 ? ', ' : ''}
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#14532D]"
                    >
                      {src.issuingAuthority}
                    </a>
                  </span>
                ))}
              </div>
              {relatedSlug ? (
                <Link
                  href={`/${language}/articles/${relatedSlug}/`}
                  className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:text-[#16324F] hover:underline"
                >
                  <span>{isHi ? 'विस्तार से पढ़ें' : 'Read guide'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
