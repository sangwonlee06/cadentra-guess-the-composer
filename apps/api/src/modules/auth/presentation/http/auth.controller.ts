import { Body, Controller, NotImplementedException, Post } from '@nestjs/common';

import { API_VERSION } from '../../../../common/versioning/api-version';
import { LoginUserRequestDto } from './dto/login-user.request.dto';
import { RegisterUserRequestDto } from './dto/register-user.request.dto';

@Controller({
  path: 'auth',
  version: API_VERSION
})
export class AuthController {
  @Post('register')
  register(@Body() _body: RegisterUserRequestDto): never {
    throw new NotImplementedException('Registration is intentionally deferred to Phase 1.');
  }

  @Post('login')
  login(@Body() _body: LoginUserRequestDto): never {
    throw new NotImplementedException('Login is intentionally deferred to Phase 1.');
  }
}
