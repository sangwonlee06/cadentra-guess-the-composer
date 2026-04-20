import type { LoginUserRequest } from '@cadentra/contracts/rest/v1';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginUserRequestDto implements LoginUserRequest {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password!: string;
}
