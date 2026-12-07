import { describe, it, expect } from 'vitest';
import { normalizeTitle } from '../validation.js';

describe('normalizeTitle (назва проєкту 5–80 символів)', () => {
  it.each([4, 81])('rejects length %i', n => {
    expect(normalizeTitle('a'.repeat(n))).toBeNull();
  });

  it.each([5, 6, 79, 80])('accepts length %i', n => {
    const title = 'a'.repeat(n);
    expect(normalizeTitle(title)).toBe(title);
  });

  it('trims whitespace', () => {
    expect(normalizeTitle('  Сайт кафедри  ')).toBe('Сайт кафедри');
  });

  it('measures length after trim (4 chars + spaces is rejected)', () => {
    expect(normalizeTitle('  abcd  ')).toBeNull();
  });

  it('keeps inner spaces (trim removes only edge spaces)', () => {
    expect(normalizeTitle('Web  App')).toBe('Web  App');
  });

  it('accepts Ukrainian text', () => {
    expect(normalizeTitle('Телеграм-бот')).toBe('Телеграм-бот');
  });

  it.each(['', '   ', null, undefined, 42, {}, []])(
    'rejects invalid input %j', value => {
      expect(normalizeTitle(value)).toBeNull();
    });
});
