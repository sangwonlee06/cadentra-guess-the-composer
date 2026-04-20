import { describe, expect, it } from 'vitest';

import { buildAcceptedAnswers, isAcceptedAnswer } from './answer-matcher';

describe('answer matching', () => {
  it('matches canonical answers after normalization', () => {
    const acceptedAnswers = buildAcceptedAnswers('Johann Sebastian Bach');

    expect(isAcceptedAnswer('  johann sebastian bach ', acceptedAnswers)).toBe(true);
  });

  it('matches aliases after normalization', () => {
    const acceptedAnswers = buildAcceptedAnswers('Johann Sebastian Bach', ['J. S. Bach']);

    expect(isAcceptedAnswer('j s bach', acceptedAnswers)).toBe(true);
  });

  it('rejects empty guesses', () => {
    const acceptedAnswers = buildAcceptedAnswers('Claude Debussy');

    expect(isAcceptedAnswer('   ', acceptedAnswers)).toBe(false);
  });
});
