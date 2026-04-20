import { Module } from '@nestjs/common';

import { GuestSessionsController } from './presentation/http/guest-sessions.controller';

@Module({
  controllers: [GuestSessionsController]
})
export class GuestSessionsModule {}
