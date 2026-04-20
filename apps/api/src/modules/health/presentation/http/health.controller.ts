import { Controller, Get } from '@nestjs/common';

import { API_VERSION } from '../../../../common/versioning/api-version';

@Controller({
  path: 'health',
  version: API_VERSION
})
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      service: '@cadentra/api',
      version: `v${API_VERSION}`,
      phase: 'foundation',
      timestamp: new Date().toISOString()
    };
  }
}
