import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import {
  AUTHORITATIVE_SOURCE_TYPES,
  ArticleFrontmatterSchema,
  BeneficiaryCategorySchema,
  FaqItemSchema,
  FinancialStepSchema,
  GovernmentSourceSchema,
  UpdateItemSchema,
} from '../src/lib/schemas';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function loadJson<T>(file: string, schema: z.ZodType<T>): T {
  const fullPath = path.join(CONTENT_DIR, file);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  return schema.parse(JSON.parse(raw));
}

function main() {
  const errors: string[] = [];

  const sources = loadJson('sources.json', z.array(GovernmentSourceSchema));
  const sourceMap = new Map(sources.map((s) => [s.id, s]));

  const hasAuthoritativeSource = (ids: string[]) =>
    ids.some((id) => {
      const src = sourceMap.get(id);
      return src && AUTHORITATIVE_SOURCE_TYPES.includes(src.sourceType);
    });

  const updates = loadJson('updates.json', z.array(UpdateItemSchema));
  for (const upd of updates) {
    if (!sourceMap.has(upd.sourceId)) {
      errors.push(`Update "${upd.id}" references unknown sourceId "${upd.sourceId}".`);
    }
    if (upd.verificationStatus === 'verified' && !hasAuthoritativeSource([upd.sourceId])) {
      errors.push(`Update "${upd.id}" is marked "verified" without an authoritative source.`);
    }
  }

  const faqs = loadJson('faqs.json', z.array(FaqItemSchema));
  if (faqs.length === 0) {
    errors.push('faqs.json must contain at least one FAQ.');
  }

  const categories = loadJson('categories.json', z.array(BeneficiaryCategorySchema));
  for (const cat of categories) {
    for (const sid of cat.sourceIds) {
      if (!sourceMap.has(sid)) {
        errors.push(`Category "${cat.id}" references unknown sourceId "${sid}".`);
      }
    }
    if (cat.verificationStatus === 'verified' && !hasAuthoritativeSource(cat.sourceIds)) {
      errors.push(`Category "${cat.id}" is marked "verified" without an authoritative source.`);
    }
  }

  const steps = loadJson('financial-steps.json', z.array(FinancialStepSchema));
  for (const step of steps) {
    for (const sid of step.sourceIds) {
      if (!sourceMap.has(sid)) {
        errors.push(`Financial step "${step.id}" references unknown sourceId "${sid}".`);
      }
    }
    if (step.verificationStatus === 'verified' && !hasAuthoritativeSource(step.sourceIds)) {
      errors.push(`Financial step "${step.id}" is marked "verified" without an authoritative source.`);
    }
  }

  const articlesByLang: Record<'hi' | 'en', Set<string>> = {
    hi: new Set(),
    en: new Set(),
  };
  const articleList: Array<{ lang: 'hi' | 'en'; slug: string; translationSlug?: string | null }> = [];

  for (const lang of ['hi', 'en'] as const) {
    const dir = path.join(CONTENT_DIR, 'articles', lang);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));
    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
      const { data } = matter(raw);
      const parsed = ArticleFrontmatterSchema.safeParse(data);
      if (!parsed.success) {
        errors.push(`Article "${lang}/${file}" frontmatter error: ${parsed.error.message}`);
        continue;
      }
      const fm = parsed.data;
      if (fm.language !== lang) {
        errors.push(`Article "${lang}/${file}" has mismatched language "${fm.language}".`);
      }
      for (const sid of fm.sources) {
        if (!sourceMap.has(sid)) {
          errors.push(`Article "${lang}/${file}" references unknown sourceId "${sid}".`);
        }
      }
      if (fm.verificationStatus === 'verified' && !hasAuthoritativeSource(fm.sources)) {
        errors.push(
          `Article "${lang}/${file}" is marked "verified" without an authoritative government source.`,
        );
      }
      articlesByLang[lang].add(fm.slug);
      articleList.push({ lang, slug: fm.slug, translationSlug: fm.translationSlug });
    }
  }

  for (const art of articleList) {
    if (art.translationSlug) {
      const otherLang = art.lang === 'hi' ? 'en' : 'hi';
      if (!articlesByLang[otherLang].has(art.translationSlug)) {
        errors.push(
          `Article "${art.lang}/${art.slug}" points to missing translationSlug "${otherLang}/${art.translationSlug}".`,
        );
      }
    }
  }

  if (errors.length > 0) {
    console.error('\n❌ Content validation failed:\n');
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `✅ Content validated: ${sources.length} sources, ${updates.length} updates, ${categories.length} categories, ${steps.length} financial steps, ${faqs.length} FAQs, ${articleList.length} articles.`,
  );
}

main();
