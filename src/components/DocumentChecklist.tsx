'use client';

import { useState } from 'react';
import { Printer, CheckSquare, Square } from 'lucide-react';
import type { Language } from '@/lib/schemas';
import { trackDocumentDownload } from '@/lib/analytics';

interface ChecklistItem {
  id: string;
  titleHi: string;
  titleEn: string;
  noteHi: string;
  noteEn: string;
}

const ITEMS: ChecklistItem[] = [
  {
    id: 'aadhaar',
    titleHi: 'आधार कार्ड (पहचान हेतु संभावित)',
    titleEn: 'Aadhaar Card (likely for identity verification)',
    noteHi: 'अपनी प्रति सुरक्षित रखें — किसी अनजान वेबसाइट पर अपलोड न करें।',
    noteEn: 'Keep ready for official offline/verified use — do not upload on unverified websites.',
  },
  {
    id: 'voter-id',
    titleHi: 'उत्तर प्रदेश मतदाता पहचान पत्र (Voter ID)',
    titleEn: 'Uttar Pradesh Voter ID Card',
    noteHi: 'रिपोर्टों में पंजीकृत महिला मतदाता स्थिति का उल्लेख है।',
    noteEn: 'Reports highlight registered UP woman voter status.',
  },
  {
    id: 'bank-passbook',
    titleHi: 'बैंक खाता पासबुक (स्वयं के नाम पर)',
    titleEn: 'Bank Account Passbook (in applicant’s name)',
    noteHi: 'खाता सक्रिय और आधार-सीडेड होना उपयोगी हो सकता है।',
    noteEn: 'An active bank account may be required for direct benefit transfer.',
  },
  {
    id: 'residence-proof',
    titleHi: 'निवास प्रमाण पत्र (यदि मांगा जाए)',
    titleEn: 'Proof of Uttar Pradesh Residence (if requested)',
    noteHi: 'अंतिम शासनादेश में आवश्यक दस्तावेज की पुष्टि होगी।',
    noteEn: 'Exact requirement awaits final Government Order.',
  },
  {
    id: 'photo',
    titleHi: 'पासपोर्ट आकार की हाल की फोटो (2–4)',
    titleEn: 'Recent Passport-Size Photographs (2–4)',
    noteHi: 'ऑफलाइन फॉर्म या स्थानीय शिविर में उपयोगी।',
    noteEn: 'Useful if offline forms are submitted at local camps.',
  },
  {
    id: 'category-proof',
    titleHi: 'श्रेणी प्रमाण (SHG सदस्यता / पेंशन रिकॉर्ड / संविदा पत्र — यदि लागू हो)',
    titleEn: 'Category Record (SHG membership / pension record / engagement letter, if applicable)',
    noteHi: 'केवल संबंधित श्रेणी के आवेदकों के लिए।',
    noteEn: 'Only if applying under a specific reported category.',
  },
];

interface DocumentChecklistProps {
  language: Language;
}

export function DocumentChecklist({ language }: DocumentChecklistProps) {
  const isHi = language === 'hi';
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = ITEMS.filter((item) => checked[item.id]).length;

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E2E8F0]">
        <div>
          <h3 className="text-lg font-bold text-[#16324F]">
            {isHi ? 'प्रिंट करने योग्य दस्तावेज चेकलिस्ट' : 'Printable Document Checklist'}
          </h3>
          <p className="text-xs text-[#475569]">
            {isHi
              ? `संदर्भ सूची (आधिकारिक पुष्टि लंबित) · चयनित: ${completedCount}/${ITEMS.length}`
              : `Indicative list (awaiting official GO) · Checked: ${completedCount}/${ITEMS.length}`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackDocumentDownload({
              action: 'print_checklist',
              documentId: 'document-checklist',
              language,
              completedCount,
            });
            window.print();
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#14532D] bg-[#ECFDF3] px-3.5 text-sm font-semibold text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-white no-print"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>{isHi ? 'चेकलिस्ट प्रिंट करें' : 'Print checklist'}</span>
        </button>
      </div>

      <ul className="divide-y divide-[#E2E8F0]">
        {ITEMS.map((item) => {
          const isChecked = Boolean(checked[item.id]);
          return (
            <li key={item.id} className="py-3">
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-pressed={isChecked}
                className="flex w-full items-start gap-3 text-left"
              >
                {isChecked ? (
                  <CheckSquare
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#64748B]"
                    aria-hidden="true"
                  />
                )}
                <span>
                  <span
                    className={`block text-sm font-semibold ${
                      isChecked ? 'line-through text-[#64748B]' : 'text-[#172033]'
                    }`}
                  >
                    {isHi ? item.titleHi : item.titleEn}
                  </span>
                  <span className="block text-xs text-[#475569]">
                    {isHi ? item.noteHi : item.noteEn}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
