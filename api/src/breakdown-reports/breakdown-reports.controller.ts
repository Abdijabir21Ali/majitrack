import { Controller, Get, Post, Patch, Body, UseGuards, Req, Param, Query } from '@nestjs/common';
import { BreakdownReportsService } from './breakdown-reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BreakdownReportsController {
  constructor(private readonly reportsService: BreakdownReportsService) {}

  @Post()
  create(@Body() dto: CreateReportDto, @Req() req: any) {
    return this.reportsService.create(dto, req.user.userId);
  }

  @Get()
  findAll(@Req() req: any, @Query('search') search?: string, @Query('status') status?: string) {
    return this.reportsService.findAll(req.user, search, status);
  }

  @Get('my-reports')
  findMyReports(@Req() req: any) {
    return this.reportsService.findMyReports(req.user.userId);
  }

  @Patch(':id/reject')
  @Roles(UserRole.WATER_OPERATOR, UserRole.COUNTY_COORDINATOR)
  reject(@Param('id') id: string) {
    return this.reportsService.reject(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportsService.findOne(id);
  }
}
