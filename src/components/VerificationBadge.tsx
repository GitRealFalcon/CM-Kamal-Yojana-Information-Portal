import { CheckCircle2, Clock, AlertTriangle, Archive } from 'lucide-react';
import type { Language, VerificationStatus } from '@/lib/schemas';
import { VERIFICATION_LABELS } from '@/lib/site';

interface VerificationBadgeProps {
  status: VerificationStatus;
  language: Language;
  showTooltipText?: boolean;
}

const ICONS = {
  verified: CheckCircle2,
  reported: AlertTriangle,
  awaiting_confirmation: Clock,
  outdated: Archive,
};

export function VerificationBadge({
  status,
  language,
  showTooltipText = false,
}: VerificationBadgeProps) {
  const meta = VERIFICATION_LABELS[status];
  const Icon = ICONS[status];
  const label = language === 'hi' ? meta.hi : meta.en;
  const desc = language === 'hi' ? meta.descHi : meta.descEn;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-tight whitespace-nowrap ${meta.className}`}
      title={desc}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      {showTooltipText ? <span className="sr-only"> — {desc}</span> : null}
    </span>
  );
}
