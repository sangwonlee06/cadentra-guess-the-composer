import { describe, expect, it } from 'vitest';

import { MVP_CORRECT_SCORE, scoreMvpRound } from './scoring-policy';

describe('scoreMvpRound', () => {
  it('awards full points for a correct answer', () => {
    expect(scoreMvpRound('correct')).toBe(MVP_CORRECT_SCORE);
  });

  it('awards zero for incorrect or missing answers', () => {
    expect(scoreMvpRound('incorrect')).toBe(0);
    expect(scoreMvpRound('no_answer')).toBe(0);
  });
});
