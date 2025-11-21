import { Controller, Get } from '@nestjs/common';
import { ReportService } from './report.service';

@Controller('relatorio')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Get()
  getSummary() {
    return this.reportService.getSummary();
  }
}