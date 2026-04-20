import { Controller, Get, NotImplementedException, Param } from '@nestjs/common';

import { API_VERSION } from '../../../../common/versioning/api-version';
import { GameIdParamDto } from './dto/game-id-param.dto';

@Controller({
  path: 'matches',
  version: API_VERSION
})
export class MatchHistoryController {
  @Get(':gameId')
  getCompletedMatch(@Param() _params: GameIdParamDto): never {
    throw new NotImplementedException('Match history retrieval is scaffolded only.');
  }
}
