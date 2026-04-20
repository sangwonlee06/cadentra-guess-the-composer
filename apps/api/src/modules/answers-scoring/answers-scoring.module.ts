import { Module } from '@nestjs/common';

import { ScoringService } from './application/scoring.service';

@Module({
  providers: [ScoringService],
  exports: [ScoringService]
})
export class AnswersScoringModule {}
