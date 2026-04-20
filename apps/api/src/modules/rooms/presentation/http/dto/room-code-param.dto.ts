import { Matches } from 'class-validator';

export class RoomCodeParamDto {
  @Matches(/^[A-Z0-9]{6}$/)
  roomCode!: string;
}
