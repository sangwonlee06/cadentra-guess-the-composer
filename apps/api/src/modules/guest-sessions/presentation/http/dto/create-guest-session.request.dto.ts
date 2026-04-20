import type { CreateGuestSessionRequest } from '@cadentra/contracts/rest/v1';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class CreateGuestSessionRequestDto implements CreateGuestSessionRequest {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  displayName!: string;
}
