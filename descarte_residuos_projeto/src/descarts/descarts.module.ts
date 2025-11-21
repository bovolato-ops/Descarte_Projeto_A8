import { Module } from '@nestjs/common';
import { DescartsController } from './descarts.controller';
import { DescartsService } from './descarts.service';
import { PointsModule } from '../points/points.module';

@Module({
  imports: [PointsModule],
  controllers: [DescartsController],
  providers: [DescartsService],
  exports: [DescartsService],
})
export class DescartsModule {}