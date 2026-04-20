import { Module } from '@nestjs/common';

import { AnswersScoringModule } from '../answers-scoring/answers-scoring.module';
import { GameGateway } from './presentation/ws/game.gateway';

@Module({
  imports: [AnswersScoringModule],
  providers: [GameGateway]
})
export class GameEngineModule {}
