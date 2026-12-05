import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { WorldController } from './world.controller';
import { WorldService } from './world.service';

@Module({
  controllers: [HealthController, WorldController],
  providers: [WorldService],
})
export class AppModule {}
