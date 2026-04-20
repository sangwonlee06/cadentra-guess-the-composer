import { describe, expect, it } from 'vitest';

import { normalizeGuess } from './answer-normalizer';

describe('normalizeGuess', () => {
  it('lowercases and trims input', () => {
    expect(normalizeGuess('  Beethoven  ')).toBe('beethoven');
  });

  it('removes punctuation and collapses whitespace', () => {
    expect(normalizeGuess('Symphony,   No. 5!!!')).toBe('symphony no 5');
  });

  it('preserves non-ascii letters while normalizing punctuation', () => {
    expect(normalizeGuess('Études-Tableaux')).toBe('études tableaux');
  });
});
