import { Body, Controller, NotImplementedException, Post } from '@nestjs/common';

import { API_VERSION } from '../../../../common/versioning/api-version';
import { CreateGuestSessionRequestDto } from './dto/create-guest-session.request.dto';

@Controller({
  path: 'guest-sessions',
  version: API_VERSION
})
export class GuestSessionsController {
  @Post()
  createGuestSession(@Body() _body: CreateGuestSessionRequestDto): never {
    throw new NotImplementedException('Guest session issuance is scaffolded only.');
  }
}
