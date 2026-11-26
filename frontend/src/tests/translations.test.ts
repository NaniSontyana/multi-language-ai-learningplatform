import { describe, it, expect } from 'vitest';
import { t } from '../i18n/translations';

describe('i18n Translations System', () => {
  it('returns english translations accurately', () => {
    expect(t('dashboard', 'ENGLISH')).toBe('Dashboard');
    expect(t('lessons', 'ENGLISH')).toBe('Lessons');
    expect(t('aiTutor', 'ENGLISH')).toBe('AI Tutor');
  });

  it('returns telugu translations with valid unicode characters', () => {
    expect(t('dashboard', 'TELUGU')).toBe('డాష్‌బోర్డ్');
    expect(t('lessons', 'TELUGU')).toBe('పాఠాలు');
    expect(t('aiTutor', 'TELUGU')).toBe('AI ట్యూటర్');
  });

  it('interpolates parameters correctly', () => {
    const formatted = t('questionOf', 'ENGLISH', { current: 1, total: 10 });
    expect(formatted).toBe('Question 1 of 10');
  });
});
