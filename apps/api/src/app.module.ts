import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AdminModule } from './modules/admin/admin.module';
import { AnswersScoringModule } from './modules/answers-scoring/answers-scoring.module';
import { AuthModule } from './modules/auth/auth.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { GameEngineModule } from './modules/game-engine/game-engine.module';
import { GuestSessionsModule } from './modules/guest-sessions/guest-sessions.module';
import { HealthModule } from './modules/health/health.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { MatchHistoryModule } from './modules/match-history/match-history.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { UsersModule } from './modules/users/users.module';
import { PrismaModule } from './infrastructure/prisma/prisma.module';
import { QueuesModule } from './infrastructure/queues/queues.module';
import { RedisModule } from './infrastructure/redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: ['.env.local', '.env', '../../.env.local', '../../.env']
    }),
    PrismaModule,
    RedisModule,
    QueuesModule,
    HealthModule,
    AuthModule,
    UsersModule,
    GuestSessionsModule,
    RoomsModule,
    GameEngineModule,
    AnswersScoringModule,
    CatalogModule,
    MatchHistoryModule,
    AdminModule,
    JobsModule
  ]
})
export class AppModule {}
