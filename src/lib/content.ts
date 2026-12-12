import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {
  ArticleFrontmatterSchema,
  BeneficiaryCategorySchema,
  FaqItemSchema,
  FinancialStepSchema,
  GovernmentSourceSchema,
  UpdateItemSchema,
  type Article,
  type BeneficiaryCategory,
  type FaqItem,
  type FinancialStep,
  type GovernmentSource,
  type Language,
  type UpdateItem,
} from './schemas';
import { z } from 'zod';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function readJsonFile<T>(relativePath: string, schema: z.ZodType<T>): T {
  const fullPath = path.join(CONTENT_DIR, relativePath);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  return schema.parse(JSON.parse(raw));
}

export function getSources(): GovernmentSource[] {
  return readJsonFile('sources.json', z.array(GovernmentSourceSchema));
}

export function getSourceById(id: string): GovernmentSource | undefined {
  return getSources().find((s) => s.id === id);
}

export function getSourcesByIds(ids: string[]): GovernmentSource[] {
  const all = getSources();
  return ids.map((id) => all.find((s) => s.id === id)).filter((s): s is GovernmentSource => Boolean(s));
}

export function getUpdates(): UpdateItem[] {
  const items = readJsonFile('updates.json', z.array(UpdateItemSchema));
  return items.sort((a, b) => b.publicationDate.localeCompare(a.publicationDate));
}

export function getFaqs(language?: Language): FaqItem[] {
  const all = readJsonFile('faqs.json', z.array(FaqItemSchema));
  return language ? all.filter((item) => item.language === language) : all;
}

export function getBeneficiaryCategories(): BeneficiaryCategory[] {
  return readJsonFile('categories.json', z.array(BeneficiaryCategorySchema));
}

export function getFinancialSteps(): FinancialStep[] {
  const steps = readJsonFile('financial-steps.json', z.array(FinancialStepSchema));
  return steps.sort((a, b) => a.stepNumber - b.stepNumber);
}

export function getArticles(language?: Language): Article[] {
  const languages: Language[] = language ? [language] : ['hi', 'en'];
  const articles: Article[] = [];

  for (const lang of languages) {
    const dir = path.join(CONTENT_DIR, 'articles', lang);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const { data, content } = matter(raw);
      const parsed = ArticleFrontmatterSchema.parse(data);
      if (parsed.status === 'published' || parsed.status === 'verified') {
        articles.push({ ...parsed, content });
      }
    }
  }

  return articles.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getArticleBySlug(language: Language, slug: string): Article | undefined {
  return getArticles(language).find((a) => a.slug === slug);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return getArticles(article.language)
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => {
      const aSame = a.category === article.category ? 1 : 0;
      const bSame = b.category === article.category ? 1 : 0;
      return bSame - aSame;
    })
    .slice(0, limit);
}

export interface SearchDocument {
  id: string;
  language: Language;
  title: string;
  description: string;
  href: string;
  type: 'page' | 'article' | 'faq';
}

export function getSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [
    { id: 'p-hi-home', language: 'hi', title: 'मुख्यमंत्री कमल योजना — मुख्य पृष्ठ', description: 'योजना का सारांश, लाभ, पात्रता, दस्तावेज और आवेदन प्रक्रिया।', href: '/hi/', type: 'page' },
    { id: 'p-hi-scheme', language: 'hi', title: 'योजना की पूरी जानकारी', description: 'मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना का उद्देश्य और घोषणा पृष्ठभूमि।', href: '/hi/yojana/', type: 'page' },
    { id: 'p-hi-elig', language: 'hi', title: 'पात्रता नियम एवं पात्रता जांच', description: 'आयु, निवास, वोटर रजिस्ट्रेशन और प्राथमिकता श्रेणियां।', href: '/hi/patrata/', type: 'page' },
    { id: 'p-hi-ben', language: 'hi', title: 'लाभ एवं वित्तीय सहायता (अनुदान बनाम ऋण)', description: '₹20,000 संभावित अनुदान और ₹5–10 लाख बैंक ऋण का स्पष्ट अंतर।', href: '/hi/labh/', type: 'page' },
    { id: 'p-hi-docs', language: 'hi', title: 'आवश्यक दस्तावेज सूची (प्रिंट करें)', description: 'आधार, वोटर आईडी, बैंक पासबुक और अन्य संभावित दस्तावेजों की चेकलिस्ट।', href: '/hi/documents/', type: 'page' },
    { id: 'p-hi-apply', language: 'hi', title: 'आवेदन प्रक्रिया और धोखाधड़ी से बचाव', description: 'ग्राम सचिवालय, सीएससी और आधिकारिक पोर्टल से जुड़ी जानकारी।', href: '/hi/aavedan-prakriya/', type: 'page' },
    { id: 'p-hi-upd', language: 'hi', title: 'ताजा अपडेट और अधिसूचनाएं', description: 'रिपोर्ट किए गए और सत्यापित सरकारी अपडेट।', href: '/hi/latest-updates/', type: 'page' },
    { id: 'p-hi-faq', language: 'hi', title: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)', description: 'योजना से जुड़े आम सवालों के स्पष्ट और निष्पक्ष जवाब।', href: '/hi/faq/', type: 'page' },
    { id: 'p-en-home', language: 'en', title: 'CM Kamal Yojana — Home', description: 'Overview of benefits, eligibility, documents, and application process.', href: '/en/', type: 'page' },
    { id: 'p-en-scheme', language: 'en', title: 'Scheme Overview & Background', description: 'Independent summary of Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana.', href: '/en/scheme/', type: 'page' },
    { id: 'p-en-elig', language: 'en', title: 'Eligibility Criteria & Checker', description: 'Reported age, UP residency, voter registration, and category guidance.', href: '/en/eligibility/', type: 'page' },
    { id: 'p-en-ben', language: 'en', title: 'Benefits & Financial Assistance (Grant vs Loan)', description: 'Clear distinction between ₹20,000 reported grant and ₹5–10 lakh bank loan.', href: '/en/benefits/', type: 'page' },
    { id: 'p-en-docs', language: 'en', title: 'Required Documents Checklist (Printable)', description: 'Indicative document checklist awaiting final Government Order.', href: '/en/documents/', type: 'page' },
    { id: 'p-en-apply', language: 'en', title: 'How to Apply & Fraud Safety', description: 'Guidance on reported offline camps at Gram Sachivalayas and CSCs.', href: '/en/how-to-apply/', type: 'page' },
    { id: 'p-en-upd', language: 'en', title: 'Latest Updates & Notices', description: 'Reported and verified updates with source attribution.', href: '/en/latest-updates/', type: 'page' },
    { id: 'p-en-faq', language: 'en', title: 'Frequently Asked Questions', description: 'Honest, source-backed answers to common scheme questions.', href: '/en/faq/', type: 'page' },
  ];

  for (const article of getArticles()) {
    docs.push({
      id: `a-${article.language}-${article.slug}`,
      language: article.language,
      title: article.title,
      description: article.description,
      href: `/${article.language}/articles/${article.slug}/`,
      type: 'article',
    });
  }

  for (const faq of getFaqs()) {
    docs.push({
      id: `f-${faq.id}`,
      language: faq.language,
      title: faq.question,
      description: faq.answer.slice(0, 140),
      href: faq.language === 'hi' ? '/hi/faq/' : '/en/faq/',
      type: 'faq',
    });
  }

  return docs;
}
