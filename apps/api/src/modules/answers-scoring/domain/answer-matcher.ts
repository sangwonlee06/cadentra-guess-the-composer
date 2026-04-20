import { normalizeGuess } from './answer-normalizer';

export function buildAcceptedAnswers(canonicalAnswer: string, aliases: string[] = []): Set<string> {
  return new Set([canonicalAnswer, ...aliases].map(normalizeGuess).filter(Boolean));
}

export function isAcceptedAnswer(guess: string, acceptedAnswers: Iterable<string>): boolean {
  const normalizedGuess = normalizeGuess(guess);

  if (!normalizedGuess) {
    return false;
  }

  for (const acceptedAnswer of acceptedAnswers) {
    if (acceptedAnswer === normalizedGuess) {
      return true;
    }
  }

  return false;
}
