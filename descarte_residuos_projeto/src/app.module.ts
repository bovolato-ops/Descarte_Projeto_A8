import { Module } from '@nestjs/common';
import { PointsModule } from './points/points.module';
import { DescartsModule } from './descarts/descarts.module';
import { ReportModule } from './report/report.module';

@Module({
  imports: [PointsModule, DescartsModule, ReportModule],
})
export class AppModule {}