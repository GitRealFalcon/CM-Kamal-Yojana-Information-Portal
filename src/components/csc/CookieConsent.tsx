'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'cc_cookie_consent';

function subscribeNoop() {
  return () => {};
}

function getClientNeedsBanner(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

function getServerNeedsBanner(): boolean {
  return false;
}

export function CookieConsent() {
  const needsBanner = useSyncExternalStore(
    subscribeNoop,
    getClientNeedsBanner,
    getServerNeedsBanner,
  );
  const [dismissed, setDismissed] = useState(false);

  const choose = (value: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors
    }
    setDismissed(true);
  };

  if (!needsBanner || dismissed) return null;

  return (
    <div className="fixed bottom-20 left-3 right-3 z-50 mx-auto max-w-2xl rounded-xl border border-slate-300 bg-white p-4 shadow-xl lg:bottom-6 lg:left-6 lg:right-auto lg:max-w-md">
      <p className="text-xs text-slate-700 leading-relaxed mb-3">
        हम वेबसाइट अनुभव और सेवा सुधार के लिए वैकल्पिक एनालिटिक्स कुकीज़ का उपयोग कर सकते हैं। कोई भी व्यक्तिगत जानकारी (नाम/फोन) एनालिटिक्स को नहीं भेजी जाती।{' '}
        <Link href="/privacy-policy/" className="font-semibold text-[#0F4C81] underline">
          गोपनीयता नीति
        </Link>
      </p>
      <div className="flex items-center gap-2 justify-end">
        <button
          type="button"
          onClick={() => choose('declined')}
          className="min-h-[36px] rounded-lg border border-slate-300 px-3 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          केवल आवश्यक
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="min-h-[36px] rounded-lg bg-[#0F4C81] px-3.5 text-xs font-semibold text-white hover:bg-[#0B3A63]"
        >
          स्वीकार करें
        </button>
      </div>
    </div>
  );
}
