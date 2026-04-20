import type { RegisterUserRequest } from '@cadentra/contracts/rest/v1';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterUserRequestDto implements RegisterUserRequest {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(50)
  displayName!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password!: string;
}
