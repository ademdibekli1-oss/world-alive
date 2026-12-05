import { Controller, Get } from '@nestjs/common';
import { WorldService } from './world.service';

@Controller('health')
export class HealthController {
  constructor(private readonly world: WorldService) {}

  @Get()
  async check() {
    return { status: 'ok', service: 'world-alive-api', database: await this.world.databaseStatus() };
  }
}
