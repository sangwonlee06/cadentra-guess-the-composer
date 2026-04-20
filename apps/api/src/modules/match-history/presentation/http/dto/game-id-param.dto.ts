import { IsUUID } from 'class-validator';

export class GameIdParamDto {
  @IsUUID()
  gameId!: string;
}
