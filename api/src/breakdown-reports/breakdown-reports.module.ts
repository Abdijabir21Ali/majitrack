import { Module } from '@nestjs/common';
import { BreakdownReportsController } from './breakdown-reports.controller';
import { BreakdownReportsService } from './breakdown-reports.service';

@Module({
  controllers: [BreakdownReportsController],
  providers: [BreakdownReportsService]
})
export class BreakdownReportsModule {}
