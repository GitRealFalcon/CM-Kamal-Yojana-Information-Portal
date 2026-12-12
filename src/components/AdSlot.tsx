import type { Language } from '@/lib/schemas';

interface AdSlotProps {
  slotId: string;
  language: Language;
  format?: 'horizontal' | 'rectangle' | 'sidebar';
}

/**
 * AdSense-ready container.
 * Rules enforced:
 * - Never render inside eligibility checker results.
 * - Never render adjacent to official government links/buttons.
 * - Keep clearly labeled as Advertisement.
 */
export function AdSlot({ slotId, language, format = 'horizontal' }: AdSlotProps) {
  const isEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true';
  if (!isEnabled) {
    return null;
  }

  const heightClass =
    format === 'sidebar' ? 'min-h-[250px]' : format === 'rectangle' ? 'min-h-[250px]' : 'min-h-[90px]';

  return (
    <aside
      aria-label={language === 'hi' ? 'विज्ञापन क्षेत्र' : 'Advertisement'}
      data-ad-slot={slotId}
      className={`my-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-3 text-center no-print ${heightClass}`}
    >
      <span className="text-[11px] font-medium text-[#64748B]">
        {language === 'hi' ? 'विज्ञापन' : 'Advertisement'}
      </span>
    </aside>
  );
}
