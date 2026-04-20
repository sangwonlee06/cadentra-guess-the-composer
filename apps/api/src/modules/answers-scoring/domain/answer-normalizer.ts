const NON_LETTER_NUMBER_PATTERN = /[^\p{L}\p{N}\s]/gu;
const REPEATED_WHITESPACE_PATTERN = /\s+/g;

export function normalizeGuess(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(NON_LETTER_NUMBER_PATTERN, ' ')
    .replace(REPEATED_WHITESPACE_PATTERN, ' ')
    .trim();
}
