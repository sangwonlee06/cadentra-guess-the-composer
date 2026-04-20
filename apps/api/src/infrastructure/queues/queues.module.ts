import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { BACKGROUND_JOBS_QUEUE } from './queues.constants';

function parseRedisConnection(redisUrl: string) {
  const parsed = new URL(redisUrl);

  return {
    host: parsed.hostname,
    port: Number(parsed.port || '6379'),
    username: parsed.username || undefined,
    password: parsed.password || undefined,
    db: parsed.pathname && parsed.pathname !== '/' ? Number(parsed.pathname.slice(1)) : 0
  };
}

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        connection: parseRedisConnection(configService.getOrThrow<string>('REDIS_URL')),
        prefix: configService.get<string>('BULLMQ_PREFIX', 'cadentra')
      })
    }),
    BullModule.registerQueue({
      name: BACKGROUND_JOBS_QUEUE
    })
  ],
  exports: [BullModule]
})
export class QueuesModule {}
