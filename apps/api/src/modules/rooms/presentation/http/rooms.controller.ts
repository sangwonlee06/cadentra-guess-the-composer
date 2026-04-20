import { Body, Controller, Get, NotImplementedException, Param, Post } from '@nestjs/common';

import { API_VERSION } from '../../../../common/versioning/api-version';
import { CreateRoomRequestDto } from './dto/create-room.request.dto';
import { JoinRoomRequestDto } from './dto/join-room.request.dto';
import { RoomCodeParamDto } from './dto/room-code-param.dto';

@Controller({
  path: 'rooms',
  version: API_VERSION
})
export class RoomsController {
  @Post()
  createRoom(@Body() _body: CreateRoomRequestDto): never {
    throw new NotImplementedException('Room creation is scaffolded only.');
  }

  @Get(':roomCode')
  getRoom(@Param() _params: RoomCodeParamDto): never {
    throw new NotImplementedException('Room lookup is scaffolded only.');
  }

  @Post(':roomCode/join')
  joinRoom(@Param() _params: RoomCodeParamDto, @Body() _body: JoinRoomRequestDto): never {
    throw new NotImplementedException('Room joins are scaffolded only.');
  }
}
