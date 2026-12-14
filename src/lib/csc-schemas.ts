import { z } from 'zod';

export function sanitizeText(input: string, maxLen = 600): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export const EnquiryCreateSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name is too long.'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, '').slice(-10))
    .refine((v) => /^[6-9]\d{9}$/.test(v), 'Enter a valid 10-digit Indian mobile number.'),
  serviceSlug: z.string().trim().min(2, 'Please select a service.').max(120),
  serviceName: z.string().trim().min(2).max(160),
  preferredContact: z.enum(['whatsapp', 'call']).default('whatsapp'),
  message: z.string().trim().max(600, 'Message must be 600 characters or fewer.').optional().default(''),
  consentGiven: z.boolean().refine((v) => v === true, 'Please agree to be contacted regarding your enquiry.'),
  sourcePage: z.string().trim().max(120).optional().default('/'),
  // Honeypot field — must stay empty for legitimate users
  website: z.string().max(0, 'Spam detected.').optional().default(''),
});

export type EnquiryCreateInput = z.infer<typeof EnquiryCreateSchema>;

export const EnquiryStatusSchema = z.enum([
  'new',
  'contacted',
  'in_progress',
  'completed',
  'cancelled',
]);

export const EnquiryUpdateSchema = z.object({
  status: EnquiryStatusSchema.optional(),
  internalNotes: z.string().trim().max(1000).optional(),
});

export const ServiceUpsertSchema = z.object({
  id: z.string().trim().min(2).max(80).optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens.'),
  category: z.enum([
    'identity',
    'government_schemes',
    'certificates',
    'jobs_exams',
    'banking_utility',
    'document_services',
  ]),
  titleHi: z.string().trim().min(2).max(160),
  titleEn: z.string().trim().min(2).max(160),
  descriptionHi: z.string().trim().min(5).max(500),
  descriptionEn: z.string().trim().min(5).max(500),
  iconName: z.string().trim().min(2).max(40).default('FileText'),
  requiresAuthorizationNote: z.boolean().default(false),
  authorizationNoteHi: z.string().trim().max(300).optional().default(''),
  authorizationNoteEn: z.string().trim().max(300).optional().default(''),
  isActive: z.boolean().default(true),
  isPopular: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(9999).default(100),
});

export const SettingsUpdateSchema = z.object({
  centreName: z.string().trim().min(2).max(80),
  ownerName: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, '').slice(-10))
    .refine((v) => /^[6-9]\d{9}$/.test(v), 'Enter a valid 10-digit Indian mobile number.'),
  whatsapp: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, ''))
    .refine((v) => v.length >= 10 && v.length <= 13, 'Enter a valid WhatsApp number.'),
  email: z.string().trim().max(120).refine((v) => v === '' || z.string().email().safeParse(v).success, 'Enter a valid email address or leave blank.'),
  websiteUrl: z.string().trim().url('Enter a valid URL starting with https://'),
  addressHi: z.string().trim().min(5).max(300),
  addressEn: z.string().trim().min(5).max(300),
  googleMapsUrl: z.string().trim().max(400).refine((v) => v === '' || /^https:\/\//.test(v), 'Must start with https:// or be blank.'),
  googleBusinessProfileUrl: z.string().trim().max(400).refine((v) => v === '' || /^https:\/\//.test(v), 'Must start with https:// or be blank.'),
  businessHoursHi: z.string().trim().min(3).max(200),
  businessHoursEn: z.string().trim().min(3).max(200),
  heroHeadlineHi: z.string().trim().min(5).max(200),
  heroHeadlineEn: z.string().trim().min(5).max(200),
  heroSubtitleHi: z.string().trim().min(10).max(400),
  heroSubtitleEn: z.string().trim().min(10).max(400),
});

export const AdminLoginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});
