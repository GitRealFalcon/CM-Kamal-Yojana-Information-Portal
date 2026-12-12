'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, RotateCcw, ShieldCheck } from 'lucide-react';
import type { Language } from '@/lib/schemas';
import { trackEligibilityInteraction } from '@/lib/analytics';

export type EligibilityOutcome = 'potentially_eligible' | 'potentially_ineligible' | 'more_info';

export interface EligibilityInput {
  isUpResident: 'yes' | 'no' | '';
  isWomanVoter: 'yes' | 'no' | 'unsure' | '';
  ageRange: 'under_18' | '18_to_60' | 'over_60' | '';
  occupation: 'self_employed_shg' | 'pension_beneficiary' | 'contractual' | 'regular_govt' | 'taxpayer' | 'other' | '';
}

export function evaluateEligibility(input: EligibilityInput): EligibilityOutcome {
  if (!input.isUpResident || !input.isWomanVoter || !input.ageRange || !input.occupation) {
    return 'more_info';
  }
  if (
    input.isUpResident === 'no' ||
    input.isWomanVoter === 'no' ||
    input.ageRange === 'under_18' ||
    input.ageRange === 'over_60' ||
    input.occupation === 'regular_govt' ||
    input.occupation === 'taxpayer'
  ) {
    return 'potentially_ineligible';
  }
  if (input.isWomanVoter === 'unsure') {
    return 'more_info';
  }
  return 'potentially_eligible';
}

interface EligibilityCheckerProps {
  language: Language;
}

const INITIAL_STATE: EligibilityInput = {
  isUpResident: '',
  isWomanVoter: '',
  ageRange: '',
  occupation: '',
};

export function EligibilityChecker({ language }: EligibilityCheckerProps) {
  const isHi = language === 'hi';
  const [form, setForm] = useState<EligibilityInput>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const outcome = evaluateEligibility(form);
  const allAnswered =
    Boolean(form.isUpResident) &&
    Boolean(form.isWomanVoter) &&
    Boolean(form.ageRange) &&
    Boolean(form.occupation);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    trackEligibilityInteraction({
      action: 'submit',
      language,
      outcome: evaluateEligibility(form),
    });
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setSubmitted(false);
    trackEligibilityInteraction({
      action: 'reset',
      language,
    });
  };

  return (
    <section
      aria-labelledby="eligibility-checker-heading"
      className="rounded-xl border border-[#CBD5E1] bg-white p-6"
    >
      <div className="mb-4 flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF4F9] text-[#16324F]">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="eligibility-checker-heading" className="text-xl font-bold text-[#16324F]">
            {isHi
              ? 'प्रारंभिक पात्रता जांच (गोपनीय व सुरक्षित)'
              : 'Preliminary Eligibility Checker (Privacy-First)'}
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            {isHi
              ? 'कोई व्यक्तिगत डेटा सुरक्षित नहीं किया जाता। आधार, बैंक खाता या ओटीपी की आवश्यकता नहीं है।'
              : 'No personal data is stored or sent anywhere. No Aadhaar, bank account, or OTP required.'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Q1 */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#16324F]">
            {isHi
              ? '1. क्या आप उत्तर प्रदेश की स्थायी निवासी हैं?'
              : '1. Are you a permanent resident of Uttar Pradesh?'}
          </legend>
          <div className="flex flex-wrap gap-3">
            {[
              { value: 'yes', label: isHi ? 'हाँ' : 'Yes' },
              { value: 'no', label: isHi ? 'नहीं' : 'No' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors ${
                  form.isUpResident === opt.value
                    ? 'border-[#14532D] bg-[#ECFDF3] text-[#14532D]'
                    : 'border-[#CBD5E1] bg-white text-[#172033] hover:bg-[#F8FAFC]'
                }`}
              >
                <input
                  type="radio"
                  name="isUpResident"
                  value={opt.value}
                  checked={form.isUpResident === opt.value}
                  onChange={() =>
                    setForm((prev) => ({ ...prev, isUpResident: opt.value as 'yes' | 'no' }))
                  }
                  className="accent-[#14532D]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Q2 */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#16324F]">
            {isHi
              ? '2. क्या आपका नाम उत्तर प्रदेश की मतदाता सूची में दर्ज है?'
              : '2. Are you registered as a woman voter in Uttar Pradesh?'}
          </legend>
          <div className="flex flex-wrap gap-3">
            {[
              { value: 'yes', label: isHi ? 'हाँ' : 'Yes' },
              { value: 'no', label: isHi ? 'नहीं' : 'No' },
              { value: 'unsure', label: isHi ? 'निश्चित नहीं' : 'Not sure' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors ${
                  form.isWomanVoter === opt.value
                    ? 'border-[#14532D] bg-[#ECFDF3] text-[#14532D]'
                    : 'border-[#CBD5E1] bg-white text-[#172033] hover:bg-[#F8FAFC]'
                }`}
              >
                <input
                  type="radio"
                  name="isWomanVoter"
                  value={opt.value}
                  checked={form.isWomanVoter === opt.value}
                  onChange={() =>
                    setForm((prev) => ({
                      ...prev,
                      isWomanVoter: opt.value as 'yes' | 'no' | 'unsure',
                    }))
                  }
                  className="accent-[#14532D]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Q3 */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#16324F]">
            {isHi ? '3. आपका आयु वर्ग क्या है?' : '3. What is your age range?'}
          </legend>
          <div className="flex flex-wrap gap-3">
            {[
              { value: 'under_18', label: isHi ? '18 वर्ष से कम' : 'Under 18' },
              { value: '18_to_60', label: isHi ? '18 से 60 वर्ष' : '18 to 60 years' },
              { value: 'over_60', label: isHi ? '60 वर्ष से अधिक' : 'Over 60' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors ${
                  form.ageRange === opt.value
                    ? 'border-[#14532D] bg-[#ECFDF3] text-[#14532D]'
                    : 'border-[#CBD5E1] bg-white text-[#172033] hover:bg-[#F8FAFC]'
                }`}
              >
                <input
                  type="radio"
                  name="ageRange"
                  value={opt.value}
                  checked={form.ageRange === opt.value}
                  onChange={() =>
                    setForm((prev) => ({
                      ...prev,
                      ageRange: opt.value as EligibilityInput['ageRange'],
                    }))
                  }
                  className="accent-[#14532D]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Q4 */}
        <div className="space-y-2">
          <label htmlFor="checker-occupation" className="block text-sm font-semibold text-[#16324F]">
            {isHi ? '4. आपकी वर्तमान कार्य/श्रेणी स्थिति' : '4. Current work / category status'}
          </label>
          <select
            id="checker-occupation"
            value={form.occupation}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                occupation: e.target.value as EligibilityInput['occupation'],
              }))
            }
            className="h-11 w-full max-w-md rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm text-[#172033]"
          >
            <option value="">{isHi ? 'एक विकल्प चुनें...' : 'Select an option...'}</option>
            <option value="self_employed_shg">
              {isHi
                ? 'स्वयं सहायता समूह (SHG) / स्वरोजगार'
                : 'Self-Help Group (SHG) / Self-employed'}
            </option>
            <option value="pension_beneficiary">
              {isHi
                ? 'विधवा / निराश्रित / दिव्यांगजन पेंशन लाभार्थी'
                : 'Widow / destitute / disability pension beneficiary'}
            </option>
            <option value="contractual">
              {isHi
                ? 'संविदा / आउटसोर्सिंग कर्मी'
                : 'Contractual / outsourced worker'}
            </option>
            <option value="other">
              {isHi ? 'गृहिणी / अन्य गैर-सरकारी कार्य' : 'Homemaker / other non-government work'}
            </option>
            <option value="regular_govt">
              {isHi ? 'नियमित स्थायी सरकारी कर्मचारी' : 'Regular permanent government employee'}
            </option>
            <option value="taxpayer">
              {isHi ? 'आयकरदाता (Income-tax payer)' : 'Income-tax payer'}
            </option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={!allAnswered}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0F3F22] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isHi ? 'प्रारंभिक परिणाम देखें' : 'Check preliminary result'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 text-sm font-medium text-[#16324F] hover:bg-[#F8FAFC]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{isHi ? 'रीसेट करें' : 'Reset'}</span>
          </button>
        </div>
      </form>

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 rounded-xl border p-4 ${
            outcome === 'potentially_eligible'
              ? 'border-[#BBF7D0] bg-[#ECFDF3] text-[#14532D]'
              : outcome === 'potentially_ineligible'
                ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                : 'border-[#FDE68A] bg-[#FEF3C7] text-[#92400E]'
          }`}
        >
          <div className="flex items-start gap-3">
            {outcome === 'potentially_eligible' ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : outcome === 'potentially_ineligible' ? (
              <XCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <HelpCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-1.5">
              <p className="font-bold text-base">
                {outcome === 'potentially_eligible'
                  ? isHi
                    ? 'प्रारंभिक आधार पर संभावित रूप से पात्र'
                    : 'Appears potentially eligible'
                  : outcome === 'potentially_ineligible'
                    ? isHi
                      ? 'रिपोर्ट किए गए नियमों के अनुसार संभावित रूप से अपात्र'
                      : 'Appears potentially ineligible'
                    : isHi
                      ? 'अधिक जानकारी की आवश्यकता है'
                      : 'More information needed'}
              </p>
              <p className="text-sm text-[#172033]">
                {outcome === 'potentially_eligible'
                  ? isHi
                    ? 'आपके उत्तर रिपोर्ट की गई बुनियादी शर्तों के अनुरूप हैं। अंतिम पुष्टि के लिए आधिकारिक शासनादेश (GO) की प्रतीक्षा करें।'
                    : 'Your responses align with reported baseline criteria. Wait for the official Government Order (GO) for final confirmation.'
                  : outcome === 'potentially_ineligible'
                    ? isHi
                      ? 'वर्तमान मीडिया रिपोर्टों में दी गई शर्तों (निवास, आयु, मतदाता स्थिति या अपवर्जन) के आधार पर आप इस श्रेणी में फिट नहीं बैठते। फिर भी अंतिम शासनादेश आने पर नियम अवश्य जांचें।'
                      : 'Based on currently reported criteria (residency, age, voter status, or exclusions), you may not qualify. Always review the final Government Order when published.'
                    : isHi
                      ? 'कृपया सभी प्रश्न भरें या मतदाता पंजीकरण की स्थिति की जांच करके दोबारा देखें।'
                      : 'Please confirm your voter registration status and complete all fields.'}
              </p>
              <p className="text-xs font-medium text-[#475569] pt-1">
                {isHi
                  ? 'अस्वीकरण: यह केवल एक सूचनात्मक प्रारंभिक आकलन है, आधिकारिक पात्रता निर्णय नहीं।'
                  : 'This is an informational preliminary assessment, not an official eligibility decision.'}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
