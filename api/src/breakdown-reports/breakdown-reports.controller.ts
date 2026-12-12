import { Controller, Get, Post, Body, UseGuards, Req, Param } from '@nestjs/common';
import { BreakdownReportsService } from './breakdown-reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class BreakdownReportsController {
  constructor(private readonly reportsService: BreakdownReportsService) {}

  @Post()
  create(@Body() dto: CreateReportDto, @Req() req: any) {
    return this.reportsService.create(dto, req.user.userId);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.reportsService.findAll(req.user);
  }

  @Get('my-reports')
  findMyReports(@Req() req: any) {
    return this.reportsService.findMyReports(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportsService.findOne(id);
  }
}
