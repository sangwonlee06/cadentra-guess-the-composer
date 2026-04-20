import { Module } from '@nestjs/common';

import { QueuesModule } from '../../infrastructure/queues/queues.module';

@Module({
  imports: [QueuesModule]
})
export class JobsModule {}
