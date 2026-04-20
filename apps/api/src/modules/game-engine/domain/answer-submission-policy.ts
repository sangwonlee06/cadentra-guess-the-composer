export type SubmissionRejectionReason = 'round_not_open' | 'round_closed' | 'duplicate_submission';

export interface AnswerSubmissionContext {
  opensAt: Date;
  closesAt: Date;
  submittedAt: Date;
  hasSubmitted: boolean;
}

export type AnswerSubmissionDecision =
  | { accepted: true }
  | { accepted: false; reason: SubmissionRejectionReason };

export function evaluateAnswerSubmission(context: AnswerSubmissionContext): AnswerSubmissionDecision {
  if (context.hasSubmitted) {
    return { accepted: false, reason: 'duplicate_submission' };
  }

  if (context.submittedAt < context.opensAt) {
    return { accepted: false, reason: 'round_not_open' };
  }

  if (context.submittedAt > context.closesAt) {
    return { accepted: false, reason: 'round_closed' };
  }

  return { accepted: true };
}
