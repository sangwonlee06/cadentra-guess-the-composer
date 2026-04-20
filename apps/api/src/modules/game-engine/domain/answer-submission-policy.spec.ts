import { describe, expect, it } from 'vitest';

import { evaluateAnswerSubmission } from './answer-submission-policy';

describe('evaluateAnswerSubmission', () => {
  const opensAt = new Date('2026-04-19T12:00:00.000Z');
  const closesAt = new Date('2026-04-19T12:00:15.000Z');

  it('accepts the first answer within the round window', () => {
    expect(
      evaluateAnswerSubmission({
        opensAt,
        closesAt,
        submittedAt: new Date('2026-04-19T12:00:10.000Z'),
        hasSubmitted: false
      })
    ).toEqual({ accepted: true });
  });

  it('rejects duplicate submissions', () => {
    expect(
      evaluateAnswerSubmission({
        opensAt,
        closesAt,
        submittedAt: new Date('2026-04-19T12:00:10.000Z'),
        hasSubmitted: true
      })
    ).toEqual({ accepted: false, reason: 'duplicate_submission' });
  });

  it('rejects late submissions', () => {
    expect(
      evaluateAnswerSubmission({
        opensAt,
        closesAt,
        submittedAt: new Date('2026-04-19T12:00:16.000Z'),
        hasSubmitted: false
      })
    ).toEqual({ accepted: false, reason: 'round_closed' });
  });
});
