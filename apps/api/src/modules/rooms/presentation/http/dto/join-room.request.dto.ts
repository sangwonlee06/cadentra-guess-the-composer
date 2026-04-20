import type { JoinRoomRequest } from '@cadentra/contracts/rest/v1';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class JoinRoomRequestDto implements JoinRoomRequest {
  @IsString()
  @MinLength(3)
  @MaxLength(64)
  participantId!: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  displayName?: string;
}
