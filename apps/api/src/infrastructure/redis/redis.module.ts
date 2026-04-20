import { Global, Inject, Module, OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

import { REDIS_PUBLISHER, REDIS_SUBSCRIBER } from './redis.tokens';

function createRedisClient(redisUrl: string): Redis {
  return new Redis(redisUrl, {
    lazyConnect: true,
    maxRetriesPerRequest: null
  });
}

class RedisLifecycleService implements OnApplicationShutdown {
  constructor(
    @Inject(REDIS_PUBLISHER) private readonly publisher: Redis,
    @Inject(REDIS_SUBSCRIBER) private readonly subscriber: Redis
  ) {}

  async onApplicationShutdown(): Promise<void> {
    await Promise.allSettled([this.publisher.quit(), this.subscriber.quit()]);
  }
}

@Global()
@Module({
  providers: [
    {
      provide: REDIS_PUBLISHER,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => createRedisClient(configService.getOrThrow<string>('REDIS_URL'))
    },
    {
      provide: REDIS_SUBSCRIBER,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => createRedisClient(configService.getOrThrow<string>('REDIS_URL'))
    },
    RedisLifecycleService
  ],
  exports: [REDIS_PUBLISHER, REDIS_SUBSCRIBER]
})
export class RedisModule {}
