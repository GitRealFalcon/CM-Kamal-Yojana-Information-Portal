import { z } from 'zod';

export const LanguageSchema = z.enum(['hi', 'en']);
export type Language = z.infer<typeof LanguageSchema>;

export const VerificationStatusSchema = z.enum([
  'verified',
  'reported',
  'awaiting_confirmation',
  'outdated',
]);
export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;

export const EditorialStatusSchema = z.enum([
  'draft',
  'review',
  'verified',
  'published',
  'archived',
]);
export type EditorialStatus = z.infer<typeof EditorialStatusSchema>;

export const SourceTypeSchema = z.enum([
  'government_order',
  'official_portal',
  'cm_office',
  'department_notice',
  'press_release',
  'news_report',
]);
export type SourceType = z.infer<typeof SourceTypeSchema>;

export const GovernmentSourceSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(5),
  titleHi: z.string().min(5).optional(),
  issuingAuthority: z.string().min(3),
  sourceType: SourceTypeSchema,
  url: z.string().url(),
  documentNumber: z.string().nullable().optional(),
  publishedAt: z.string().min(4),
  accessedAt: z.string().min(4),
  verificationStatus: VerificationStatusSchema,
  notes: z.string().optional(),
  notesHi: z.string().optional(),
});
export type GovernmentSource = z.infer<typeof GovernmentSourceSchema>;

export const ArticleCategorySchema = z.enum([
  'scheme-info',
  'eligibility',
  'application',
  'documents',
  'installments',
  'loan-info',
  'latest-updates',
  'notifications',
  'fraud-awareness',
  'faq',
]);
export type ArticleCategory = z.infer<typeof ArticleCategorySchema>;

export const ArticleFrontmatterSchema = z.object({
  id: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  title: z.string().min(5),
  description: z.string().min(20).max(240),
  language: LanguageSchema,
  category: ArticleCategorySchema,
  author: z.string().min(2),
  reviewer: z.string().optional(),
  status: EditorialStatusSchema,
  verificationStatus: VerificationStatusSchema,
  createdAt: z.string().min(4),
  updatedAt: z.string().min(4),
  publishedAt: z.string().min(4),
  verifiedAt: z.string().nullable().optional(),
  sources: z.array(z.string()).min(1),
  translationSlug: z.string().min(2).nullable().optional(),
  readingTimeMinutes: z.number().int().min(1).max(60).default(4),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  keywords: z.array(z.string()).optional(),
});
export type ArticleFrontmatter = z.infer<typeof ArticleFrontmatterSchema>;

export interface Article extends ArticleFrontmatter {
  content: string;
}

export const UpdateItemSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(5),
  titleEn: z.string().min(5),
  summary: z.string().min(15),
  summaryEn: z.string().min(15),
  publicationDate: z.string().min(4),
  sourceId: z.string().min(2),
  sourceAuthority: z.string().min(3),
  verificationStatus: VerificationStatusSchema,
  articleSlugHi: z.string().optional(),
  articleSlugEn: z.string().optional(),
});
export type UpdateItem = z.infer<typeof UpdateItemSchema>;

export const FaqItemSchema = z.object({
  id: z.string().min(2),
  language: LanguageSchema,
  question: z.string().min(8),
  answer: z.string().min(15),
  verificationStatus: VerificationStatusSchema,
  relatedArticleSlug: z.string().optional(),
  category: z.string().optional(),
});
export type FaqItem = z.infer<typeof FaqItemSchema>;

export const BeneficiaryCategorySchema = z.object({
  id: z.string().min(2),
  titleHi: z.string().min(3),
  titleEn: z.string().min(3),
  descriptionHi: z.string().min(10),
  descriptionEn: z.string().min(10),
  eligibilityHi: z.array(z.string()).min(1),
  eligibilityEn: z.array(z.string()).min(1),
  benefitsHi: z.string().min(5),
  benefitsEn: z.string().min(5),
  documentsHi: z.array(z.string()).min(1),
  documentsEn: z.array(z.string()).min(1),
  verificationStatus: VerificationStatusSchema,
  sourceIds: z.array(z.string()).min(1),
  relatedArticleHi: z.string().optional(),
  relatedArticleEn: z.string().optional(),
});
export type BeneficiaryCategory = z.infer<typeof BeneficiaryCategorySchema>;

export const FinancialStepSchema = z.object({
  id: z.string().min(2),
  stepNumber: z.number().int().min(1),
  type: z.enum(['grant', 'conditional_grant', 'training', 'loan', 'expansion']),
  amountLabelHi: z.string(),
  amountLabelEn: z.string(),
  titleHi: z.string(),
  titleEn: z.string(),
  descriptionHi: z.string(),
  descriptionEn: z.string(),
  noteHi: z.string(),
  noteEn: z.string(),
  verificationStatus: VerificationStatusSchema,
  sourceIds: z.array(z.string()).min(1),
});
export type FinancialStep = z.infer<typeof FinancialStepSchema>;

export const AUTHORITATIVE_SOURCE_TYPES: readonly SourceType[] = [
  'government_order',
  'official_portal',
  'cm_office',
  'department_notice',
  'press_release',
];
