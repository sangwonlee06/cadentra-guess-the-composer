export type RoundAnswerOutcome = 'correct' | 'incorrect' | 'no_answer';

export const MVP_CORRECT_SCORE = 100;

export function scoreMvpRound(outcome: RoundAnswerOutcome): number {
  return outcome === 'correct' ? MVP_CORRECT_SCORE : 0;
}
