import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Phone,
  ShieldCheck,
  BookOpen,
  Calendar,
  FileDown,
  Globe,
} from 'lucide-react';
import {
  getArticles,
  getBeneficiaryCategories,
  getFaqs,
  getFinancialSteps,
  getSources,
  getUpdates,
} from '@/lib/content';
import { buildTelLink, buildWhatsAppLink } from '@/lib/business';
import { getPublicSettings } from '@/lib/csc-data';
import { buildCscMetadata } from '@/lib/csc-seo';
import { VERIFICATION_LABELS } from '@/lib/site';
import { CscShell } from '@/components/csc/CscShell';

export const dynamic = 'force-static';

export const metadata = buildCscMetadata({
  title: 'APPLY CM KAMAL YOJANA — जानकारी, स्रोत एवं आवेदन सहायता | City Connect CSC',
  description:
    'Apply CM Kamal Yojana guidance & structured data as of 14 Dec 2026: cmkamal.up.gov.in portal launch, dates, ₹20,000 grant vs ₹5–10 lakh loan, eligibility categories, sources, updates, and bilingual guides.',
  path: '/up-kamal-yojana/',
  lang: 'hi',
});

export default async function UpKamalYojanaDataPage() {
  const settings = await getPublicSettings();
  const sources = getSources();
  const updates = getUpdates();
  const categories = getBeneficiaryCategories();
  const financialSteps = getFinancialSteps();
  const hiFaqs = getFaqs('hi');
  const hiArticles = getArticles('hi');
  const enArticles = getArticles('en');

  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'नमस्ते City Connect! मुझे UP CM Kamal Yojana (मुख्यमंत्री कमल योजना) से जुड़ी जानकारी व आवेदन सहायता चाहिए।',
  );

  return (
    <CscShell settings={settings}>
      {/* Hero Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0F2A44] via-[#16324F] to-[#14532D] text-white">
        <div className="container-editorial py-10 md:py-14">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-amber-200">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>डेटा अद्यतन: 14 दिसंबर 2026 · Independent Data Hub</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
              APPLY CM KAMAL YOJANA — संपूर्ण जानकारी एवं आवेदन सहायता
            </h1>
            <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
              उत्तर प्रदेश मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना (सीएम कमल योजना) के सभी
              स्रोत, ताजा अपडेट, वित्तीय चरण, पात्रता श्रेणियां, दस्तावेज़ व द्विभाषी लेख — एक ही स्थान पर।
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://cmkamal.up.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F59E0B] px-5 text-sm font-bold text-[#0F2A44] hover:bg-amber-400"
              >
                <span>आधिकारिक पोर्टल: cmkamal.up.gov.in</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/hi/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20"
              >
                <span>CM KAMAL YOJANA अपनी पात्रता जानें</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/en/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20"
              >
                <span>CM KAMAL YOJANA Know Your Eligibility</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container-editorial py-10 space-y-12">
        {/* Official Portal Registration Start Notice (from cmkamal.up.gov.in screenshot) */}
        <section className="rounded-2xl border-2 border-[#0F4C81] bg-white p-6 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] border border-blue-200 px-3 py-1 text-xs font-bold text-[#0F4C81] mb-2">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>आवश्यक सूचना · Official Portal Notice (14 Dec 2026)</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44]">
                ऑनलाइन पंजीकरण कब शुरू होगा? — 15 दिसंबर 2026, सुबह 11:30 बजे
              </h2>
            </div>
            <a
              href="https://cmkamal.up.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0F4C81] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#0B3A63]"
            >
              <span>cmkamal.up.gov.in खोलें</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-xl border border-amber-300 bg-[#FEF3C7] p-4 text-sm text-[#78350F]">
            <p className="font-bold mb-1">आधिकारिक पोर्टल पर प्रदर्शित सूचना:</p>
            <p className="text-base font-semibold text-[#0F2A44]">
              &ldquo;आवश्यक सूचना — इस योजना के लिए पंजीकरण दिनांक 15 दिसंबर 2026, पूर्वाह्न 11:30 से प्रारम्भ होगा।&rdquo;
            </p>
            <p className="mt-1 text-xs text-slate-700">
              Registration opens on <strong>15 December 2026 at 11:30 AM</strong> exclusively on the official portal{' '}
              <strong>https://cmkamal.up.gov.in/</strong>.
            </p>
          </div>

          {/* Online Form & Offline PDF Download Buttons */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="https://cmkamal.up.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0F3F22]"
            >
              <Globe className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>ऑनलाइन फॉर्म भरें (cmkamal.up.gov.in)</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/downloads/cm-kamal-yojana-form.pdf"
              download="cm-kamal-yojana-form.pdf"
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl border-2 border-[#0F4C81] bg-[#EFF6FF] px-5 py-3 text-sm font-bold text-[#0F4C81] transition-colors hover:bg-blue-100"
            >
              <FileDown className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>ऑफलाइन PDF फॉर्म डाउनलोड करें (2.3 MB)</span>
            </a>
          </div>
          <p className="text-xs text-slate-600">
            <strong>नोट:</strong> आवेदन जमा करने से पहले आवश्यक दस्तावेज़ों की{' '}
            <Link href="/hi/documents/" className="font-semibold text-[#0F4C81] underline">
              प्रिंट करने योग्य दस्तावेज़ चेकलिस्ट
            </Link>{' '}
            अवश्य देख लें और फॉर्म भरने से पहले विवरण की पुष्टि अपने ग्राम पंचायत सचिवालय, CSC या{' '}
            <strong>cmkamal.up.gov.in</strong> से करें।
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <h3 className="text-base font-bold text-[#0F2A44]">
                आधिकारिक पोर्टल पर उपलब्ध आवेदन विकल्प
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                <li>
                  <strong>स्वयं आवेदन करना है:</strong> पात्र आवेदक आधिकारिक पोर्टल पर निर्धारित समय के बाद सीधे अपना पंजीकरण कर सकती हैं।
                </li>
                <li>
                  <strong>किसी अन्य की सहायता से आवेदन:</strong> सहायता केंद्र (ग्राम पंचायत सचिवालय, CSC या नगर निकाय केंद्र) के माध्यम से भी प्रक्रिया उपलब्ध बताई गई है।
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <h3 className="text-base font-bold text-[#0F2A44]">
                आधिकारिक पोर्टल पर प्रदर्शित 4 चरण (Phases)
              </h3>
              <ol className="space-y-1.5 text-sm text-slate-700 list-decimal pl-5">
                <li><strong>चरण 01 — प्रारंभिक सहायता:</strong> वित्तीय सहायता / अनुदान। ₹10,000 की एकमुश्त सहायता (DBT के माध्यम से वितरण)।</li>
                <li><strong>चरण 02 — प्रशिक्षण व सहायता:</strong> कौशल प्रशिक्षण एवं विस्तार सहायता (आधिकारिक पोर्टल के अनुसार)।</li>
                <li><strong>चरण 03 — व्यवसाय प्रारंभ:</strong> नया छोटा व्यवसाय शुरू करने से संबंधित सहायता।</li>
                <li><strong>चरण 04 — व्यवसाय विस्तार:</strong> उद्यम आगे बढ़ाने से संबंधित सहायता।</li>
              </ol>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <h3 className="text-sm font-bold text-[#14532D] mb-2">
              ऑनलाइन फॉर्म भरने से पहले तैयारी निर्देश (Instructions Before Applying)
            </h3>
            <ol className="space-y-1.5 text-sm text-slate-800 list-decimal pl-5">
              <li>केवल <strong>https://cmkamal.up.gov.in/</strong> डोमेन की जांच करें — किसी निजी वेबसाइट या व्हाट्सऐप लिंक पर आधार/OTP न डालें।</li>
              <li><strong>15 दिसंबर 2026 सुबह 11:30 बजे</strong> से पंजीकरण खुलने पर आवश्यक दस्तावेज़ तैयार रखें: आधार कार्ड, वोटर आईडी (या नाम लंबित होने पर फॉर्म-6 रसीद), DBT-सक्रिय बैंक पासबुक, पासपोर्ट फोटो और सक्रिय मोबाइल नंबर।</li>
              <li>फॉर्म जमा करने से पहले नाम, जन्मतिथि, मोबाइल नंबर और बैंक खाता विवरण ध्यान से मिला लें।</li>
              <li>सबमिट करने के बाद प्राप्त <strong>पंजीकरण संख्या / पावती रसीद</strong> सुरक्षित रखें।</li>
              <li>यदि स्वयं फॉर्म भरने में कठिनाई हो, तो अपने नजदीकी ग्राम पंचायत सचिवालय, अधिकृत CSC (जैसे City Connect CSC, मुरादाबाद — 9760440055) या नगर निकाय केंद्र पर सहायता लें।</li>
            </ol>
          </div>
        </section>

        {/* Independent Disclaimer */}
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-sm text-amber-950">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          <p>
            <strong>महत्वपूर्ण सूचना:</strong> यह पृष्ठ स्वतंत्र सूचना संकलन है — कोई आधिकारिक सरकारी वेबसाइट नहीं।
            इस वेबसाइट पर कोई आधार नंबर, OTP या बैंक विवरण नहीं लिया जाता। साइबर ठगी की स्थिति में तुरंत <strong>1930</strong> पर कॉल करें।
          </p>
        </div>

        {/* Dataset Counts */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-4">
            संकलित डेटा सारांश / Dataset Snapshot
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'स्रोत (Sources)', value: sources.length, color: 'text-[#0F4C81]' },
              { label: 'ताजा अपडेट (Updates)', value: updates.length, color: 'text-amber-700' },
              { label: 'पात्रता श्रेणियां', value: categories.length, color: 'text-[#14532D]' },
              { label: 'वित्तीय चरण', value: financialSteps.length, color: 'text-purple-700' },
              { label: 'कुल लेख (HI + EN)', value: hiArticles.length + enArticles.length, color: 'text-[#0F2A44]' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
                <p className={`mt-1 text-2xl font-bold ${item.color}`}>{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Financial Steps: Grant vs Loan */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-2">
            वित्तीय सहायता चरण (अनुदान बनाम बैंक ऋण)
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            केवल ₹20,000 (₹10,000 + ₹10,000) संभावित अनुदान है। ₹5–10 लाख संस्थागत बैंक ऋण है जिसे चुकाना अनिवार्य है।
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">चरण</th>
                  <th className="px-4 py-3">शीर्षक</th>
                  <th className="px-4 py-3">राशि / प्रकार</th>
                  <th className="px-4 py-3">नोट</th>
                  <th className="px-4 py-3">स्थिति</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {financialSteps.map((step) => {
                  const badge = VERIFICATION_LABELS[step.verificationStatus];
                  return (
                    <tr key={step.id}>
                      <td className="px-4 py-3 font-bold text-[#0F4C81]">#{step.stepNumber}</td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#0F2A44]">{step.titleHi}</p>
                        <p className="text-xs text-slate-500">{step.titleEn}</p>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-800">{step.amountLabelHi}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">{step.noteHi}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}>
                          {badge.hi}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Beneficiary Categories */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-4">
            संभावित लाभार्थी श्रेणियां ({categories.length})
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const badge = VERIFICATION_LABELS[cat.verificationStatus];
              return (
                <div key={cat.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F2A44]">{cat.titleHi}</h3>
                    <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badge.className}`}>
                      {badge.hi}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{cat.titleEn}</p>
                  <p className="text-sm text-slate-700 mb-3 flex-1">{cat.descriptionHi}</p>
                  <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                    <strong>संभावित दस्तावेज़:</strong> {cat.documentsHi.join(' · ')}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Latest Updates */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-4">
            ताजा अपडेट टाइमलाइन ({updates.length})
          </h2>
          <div className="space-y-3">
            {updates.map((upd) => {
              const badge = VERIFICATION_LABELS[upd.verificationStatus];
              return (
                <article key={upd.id} className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}>
                      {badge.hi}
                    </span>
                    <span className="text-xs text-slate-500">
                      {upd.publicationDate} · {upd.sourceAuthority}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F2A44] mb-1">{upd.title}</h3>
                  <p className="text-sm text-slate-700">{upd.summary}</p>
                  {upd.articleSlugHi ? (
                    <Link
                      href={`/hi/articles/${upd.articleSlugHi}/`}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
                    >
                      <span>विस्तृत लेख पढ़ें</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        {/* Verified & Reported Sources Table */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-4">
            स्रोत व सत्यापन सूची ({sources.length})
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[700px] text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">स्रोत शीर्षक</th>
                  <th className="px-4 py-3">संस्था / अथॉरिटी</th>
                  <th className="px-4 py-3">तिथि</th>
                  <th className="px-4 py-3">स्थिति</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {sources.map((src) => {
                  const badge = VERIFICATION_LABELS[src.verificationStatus];
                  return (
                    <tr key={src.id}>
                      <td className="px-4 py-3">
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0F4C81] hover:underline"
                        >
                          <span>{src.titleHi || src.title}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                        {src.notesHi ? (
                          <p className="mt-1 text-xs text-slate-500">{src.notesHi}</p>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">{src.issuingAuthority}</td>
                      <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{src.publishedAt}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}>
                          {badge.hi}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* All Bilingual Articles */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-4">
            सभी हिंदी एवं अंग्रेजी लेख ({hiArticles.length + enArticles.length})
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-[#14532D] mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>हिंदी लेख ({hiArticles.length})</span>
              </h3>
              <ul className="space-y-2.5 text-sm">
                {hiArticles.map((art) => (
                  <li key={art.slug} className="border-b border-slate-100 pb-2 last:border-b-0 last:pb-0">
                    <Link
                      href={`/hi/articles/${art.slug}/`}
                      className="font-medium text-[#0F2A44] hover:text-[#14532D] hover:underline"
                    >
                      {art.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-[#0F4C81] mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>English Articles ({enArticles.length})</span>
              </h3>
              <ul className="space-y-2.5 text-sm">
                {enArticles.map((art) => (
                  <li key={art.slug} className="border-b border-slate-100 pb-2 last:border-b-0 last:pb-0">
                    <Link
                      href={`/en/articles/${art.slug}/`}
                      className="font-medium text-[#0F2A44] hover:text-[#0F4C81] hover:underline"
                    >
                      {art.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-4">
            प्रमुख प्रश्न (FAQs — {hiFaqs.length})
          </h2>
          <div className="space-y-2.5">
            {hiFaqs.slice(0, 8).map((faq) => (
              <details key={faq.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-sm sm:text-base text-[#0F2A44]">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* City Connect CSC Assistance CTA */}
        <section className="rounded-2xl border-2 border-[#0F4C81] bg-[#EFF6FF] p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F4C81] mb-1">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>City Connect CSC · Moradabad Assistance</span>
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-2">
              मुरादाबाद में आवेदन मार्गदर्शन या दस्तावेज़ सहायता चाहिए?
            </h2>
            <p className="text-sm text-slate-700">
              संचालक <strong>{settings.ownerName}</strong> से सीधे संपर्क करें या ऑनलाइन सेवा पूछताछ भेजें।
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={telHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0F4C81] px-5 text-sm font-semibold text-white hover:bg-[#0B3A63]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>कॉल: {settings.phone}</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#15803D] px-5 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/enquiry/"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#0F4C81] bg-white px-5 text-sm font-semibold text-[#0F4C81] hover:bg-blue-50"
            >
              <span>पूछताछ फॉर्म</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </CscShell>
  );
}
