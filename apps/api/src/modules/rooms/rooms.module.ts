import { Module } from '@nestjs/common';

import { RoomsController } from './presentation/http/rooms.controller';
import { RoomsGateway } from './presentation/ws/rooms.gateway';

@Module({
  controllers: [RoomsController],
  providers: [RoomsGateway]
})
export class RoomsModule {}
