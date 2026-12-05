import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { WorldService } from './world.service';

@Controller('world')
export class WorldController {
  constructor(private readonly world: WorldService) {}

  @Get('snapshot')
  snapshot() {
    return this.world.snapshot();
  }

  @Get('nations')
  nations() {
    return this.world.nations();
  }

  @Post('nations')
  createNation(@Body() body: { name?: string; leader?: string }) {
    return this.world.createNation(body?.name ?? '', body?.leader ?? 'Unknown');
  }

  @Post('turn')
  advanceTurn() {
    return this.world.advanceTurn();
  }

  @Get('nations/:id')
  nation(@Param('id') id: string) {
    return this.world.nation(id);
  }
}
