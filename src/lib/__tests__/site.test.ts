import { describe, it, expect } from 'vitest';
import { getAlternatePath } from '../site';
import { evaluateEligibility } from '../../components/EligibilityChecker';
import { buildMetadata } from '../seo';

describe('getAlternatePath', () => {
  it('maps Hindi guide routes to matching English routes', () => {
    expect(getAlternatePath('/hi/', 'en')).toBe('/en/');
    expect(getAlternatePath('/hi/patrata/', 'en')).toBe('/en/eligibility/');
    expect(getAlternatePath('/hi/labh/', 'en')).toBe('/en/benefits/');
    expect(getAlternatePath('/hi/aavedan-prakriya/', 'en')).toBe('/en/how-to-apply/');
  });

  it('maps English guide routes back to Hindi routes', () => {
    expect(getAlternatePath('/en/scheme/', 'hi')).toBe('/hi/yojana/');
    expect(getAlternatePath('/en/documents/', 'hi')).toBe('/hi/documents/');
    expect(getAlternatePath('/en/faq/', 'hi')).toBe('/hi/faq/');
  });
});

describe('evaluateEligibility', () => {
  it('returns potentially_eligible for baseline matching responses', () => {
    expect(
      evaluateEligibility({
        isUpResident: 'yes',
        isWomanVoter: 'yes',
        ageRange: '18_to_60',
        occupation: 'self_employed_shg',
      }),
    ).toBe('potentially_eligible');
  });

  it('returns potentially_ineligible for excluded criteria', () => {
    expect(
      evaluateEligibility({
        isUpResident: 'no',
        isWomanVoter: 'yes',
        ageRange: '18_to_60',
        occupation: 'other',
      }),
    ).toBe('potentially_ineligible');

    expect(
      evaluateEligibility({
        isUpResident: 'yes',
        isWomanVoter: 'yes',
        ageRange: '18_to_60',
        occupation: 'regular_govt',
      }),
    ).toBe('potentially_ineligible');
  });

  it('returns more_info when voter status is unsure or fields are incomplete', () => {
    expect(
      evaluateEligibility({
        isUpResident: 'yes',
        isWomanVoter: 'unsure',
        ageRange: '18_to_60',
        occupation: 'other',
      }),
    ).toBe('more_info');
  });
});

describe('buildMetadata', () => {
  it('generates canonical URL and reciprocal hreflang alternates', () => {
    const meta = buildMetadata({
      title: 'Test Title',
      description: 'Test description for SEO metadata verification.',
      path: '/hi/yojana/',
      language: 'hi',
      alternateHiPath: '/hi/yojana/',
      alternateEnPath: '/en/scheme/',
    });

    expect(meta.alternates?.canonical).toBe('https://upkamalyojana.online/hi/yojana/');
    expect(meta.alternates?.languages?.['hi-IN']).toBe('https://upkamalyojana.online/hi/yojana/');
    expect(meta.alternates?.languages?.['en-IN']).toBe('https://upkamalyojana.online/en/scheme/');
    expect(meta.alternates?.languages?.['x-default']).toBe('https://upkamalyojana.online/hi/yojana/');
  });
});
