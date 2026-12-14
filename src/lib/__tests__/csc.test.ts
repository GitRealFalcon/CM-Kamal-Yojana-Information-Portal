import { describe, expect, it } from 'vitest';
import {
  buildTelLink,
  buildWhatsAppLink,
  DEFAULT_SERVICES,
} from '../business';
import {
  EnquiryCreateSchema,
  sanitizeText,
} from '../csc-schemas';

describe('City Connect CSC business & validation helpers', () => {
  it('builds tel and WhatsApp links using the owner phone number', () => {
    expect(buildTelLink('9760440055')).toBe('tel:+919760440055');
    const wa = buildWhatsAppLink('919760440055', 'Hello City Connect');
    expect(wa).toContain('https://wa.me/919760440055?text=');
    expect(wa).toContain('Hello%20City%20Connect');
  });

  it('validates legitimate enquiries and rejects invalid phone/missing consent/honeypot', () => {
    const ok = EnquiryCreateSchema.safeParse({
      customerName: 'Rahul Kumar',
      phone: '9760440055',
      serviceSlug: 'pan-card-services-moradabad',
      serviceName: 'PAN Card Services',
      preferredContact: 'whatsapp',
      message: 'Need new PAN guidance',
      consentGiven: true,
      website: '',
    });
    expect(ok.success).toBe(true);

    const badPhone = EnquiryCreateSchema.safeParse({
      customerName: 'Rahul',
      phone: '12345',
      serviceSlug: 'pan-card-services-moradabad',
      serviceName: 'PAN',
      consentGiven: true,
    });
    expect(badPhone.success).toBe(false);

    const noConsent = EnquiryCreateSchema.safeParse({
      customerName: 'Rahul',
      phone: '9760440055',
      serviceSlug: 'pan-card-services-moradabad',
      serviceName: 'PAN',
      consentGiven: false,
    });
    expect(noConsent.success).toBe(false);

    const spam = EnquiryCreateSchema.safeParse({
      customerName: 'Bot',
      phone: '9760440055',
      serviceSlug: 'pan-card-services-moradabad',
      serviceName: 'PAN',
      consentGiven: true,
      website: 'http://spam.example',
    });
    expect(spam.success).toBe(false);
  });

  it('strips control characters and keeps default services well-formed', () => {
    expect(sanitizeText('  hi\u0000there  ')).toBe('hithere');
    expect(DEFAULT_SERVICES.length).toBeGreaterThanOrEqual(10);
  });
});
