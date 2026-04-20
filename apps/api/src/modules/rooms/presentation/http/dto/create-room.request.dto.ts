import type { CreateRoomRequest } from '@cadentra/contracts/rest/v1';
import { IsBoolean, IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreateRoomRequestDto implements CreateRoomRequest {
  @IsString()
  @MinLength(3)
  @MaxLength(64)
  requesterId!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(50)
  displayName!: string;

  @IsOptional()
  @IsBoolean()
  allowGuests?: boolean;

  @IsOptional()
  @IsInt()
  @Min(2)
  @Max(16)
  maxPlayers?: number;
}
