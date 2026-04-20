import { Injectable } from '@nestjs/common';

import { buildAcceptedAnswers, isAcceptedAnswer } from '../domain/answer-matcher';
import { RoundAnswerOutcome, scoreMvpRound } from '../domain/scoring-policy';

@Injectable()
export class ScoringService {
  buildAcceptedAnswers(canonicalAnswer: string, aliases: string[] = []): Set<string> {
    return buildAcceptedAnswers(canonicalAnswer, aliases);
  }

  isAcceptedAnswer(guess: string, acceptedAnswers: Iterable<string>): boolean {
    return isAcceptedAnswer(guess, acceptedAnswers);
  }

  scoreRound(outcome: RoundAnswerOutcome): number {
    return scoreMvpRound(outcome);
  }
}
