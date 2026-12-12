import { Gift, GraduationCap, CheckCircle, Landmark, TrendingUp, AlertCircle } from 'lucide-react';
import type { FinancialStep, Language } from '@/lib/schemas';
import { VerificationBadge } from './VerificationBadge';

interface FinancialTimelineProps {
  steps: FinancialStep[];
  language: Language;
}

const STEP_META = {
  grant: {
    icon: Gift,
    labelHi: 'अनुदान (वापसी नहीं)',
    labelEn: 'Grant (Non-repayable)',
    badgeClass: 'bg-[#ECFDF3] text-[#14532D] border-[#BBF7D0]',
    dotClass: 'bg-[#14532D]',
  },
  training: {
    icon: GraduationCap,
    labelHi: 'प्रशिक्षण चरण',
    labelEn: 'Training Stage',
    badgeClass: 'bg-[#EFF4F9] text-[#16324F] border-[#CBD5E1]',
    dotClass: 'bg-[#16324F]',
  },
  conditional_grant: {
    icon: CheckCircle,
    labelHi: 'शर्त-आधारित अनुदान',
    labelEn: 'Conditional Grant',
    badgeClass: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    dotClass: 'bg-[#F59E0B]',
  },
  loan: {
    icon: Landmark,
    labelHi: 'बैंक ऋण (चुकाना अनिवार्य)',
    labelEn: 'Bank Loan (Repayable)',
    badgeClass: 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]',
    dotClass: 'bg-[#DC2626]',
  },
  expansion: {
    icon: TrendingUp,
    labelHi: 'व्यापार विस्तार',
    labelEn: 'Enterprise Growth',
    badgeClass: 'bg-[#EFF4F9] text-[#16324F] border-[#CBD5E1]',
    dotClass: 'bg-[#16324F]',
  },
};

export function FinancialTimeline({ steps, language }: FinancialTimelineProps) {
  const isHi = language === 'hi';

  return (
    <div className="space-y-6">
      {/* Grant vs Loan distinction notice */}
      <div className="rounded-xl border border-[#FDE68A] bg-[#FEF3C7]/70 p-4 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 shrink-0 text-[#92400E] mt-0.5" aria-hidden="true" />
        <p className="text-sm text-[#172033]">
          <strong className="text-[#92400E]">
            {isHi ? 'महत्वपूर्ण वित्तीय स्पष्टीकरण: ' : 'Important Financial Distinction: '}
          </strong>
          {isHi
            ? 'मीडिया रिपोर्टों में ₹20,000 की संभावित राशि को अनुदान और ₹5–10 लाख की सुविधा को बैंक ऋण बताया गया है। ऋण को कभी भी मुफ्त अनुदान न समझें — ऋण का मूलधन बैंक को चुकाना अनिवार्य होता है।'
            : 'Reports classify the ₹20,000 headline amount as a grant and the ₹5–10 lakh facility as an institutional bank loan. Never treat a loan as free grant money — loan principal must be repaid to the bank.'}
        </p>
      </div>

      {/* Step-by-step timeline */}
      <ol className="relative border-l-2 border-[#CBD5E1] pl-6 space-y-6 ml-3">
        {steps.map((step) => {
          const meta = STEP_META[step.type];
          const Icon = meta.icon;

          return (
            <li key={step.id} className="relative">
              <span
                className={`absolute -left-[33px] top-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ring-4 ring-[#F8FAFC] ${meta.dotClass}`}
                aria-hidden="true"
              >
                {step.stepNumber}
              </span>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isHi ? meta.labelHi : meta.labelEn}</span>
                    </span>
                    <span className="text-sm font-bold text-[#14532D]">
                      {isHi ? step.amountLabelHi : step.amountLabelEn}
                    </span>
                  </div>
                  <VerificationBadge status={step.verificationStatus} language={language} />
                </div>

                <h3 className="text-lg font-bold text-[#16324F] mb-1.5">
                  {isHi ? step.titleHi : step.titleEn}
                </h3>
                <p className="text-sm text-[#172033] mb-2">
                  {isHi ? step.descriptionHi : step.descriptionEn}
                </p>
                <p className="text-xs text-[#475569]">
                  {isHi ? step.noteHi : step.noteEn}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
