import { Module } from '@nestjs/common';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';
import { DescartsModule } from '../descarts/descarts.module';
import { PointsModule } from '../points/points.module';

@Module({
  imports: [DescartsModule, PointsModule],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}