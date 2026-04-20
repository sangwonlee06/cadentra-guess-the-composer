import { Module } from '@nestjs/common';

import { MatchHistoryController } from './presentation/http/match-history.controller';

@Module({
  controllers: [MatchHistoryController]
})
export class MatchHistoryModule {}
