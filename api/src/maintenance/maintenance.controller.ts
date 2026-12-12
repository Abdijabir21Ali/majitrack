import { Controller, Post, Body, Get, Patch, Param, UseGuards, Req } from '@nestjs/common';
import { MaintenanceService } from './maintenance.service';
import { AssignTechnicianDto } from './dto/assign-technician.dto';
import { UpdateMaintenanceStatusDto } from './dto/update-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('maintenance')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaintenanceController {
  constructor(private readonly maintenanceService: MaintenanceService) {}

  @Post('assign')
  @Roles(UserRole.WATER_OPERATOR, UserRole.COUNTY_COORDINATOR)
  assign(@Body() dto: AssignTechnicianDto, @Req() req: any) {
    return this.maintenanceService.assign(dto, req.user.userId);
  }

  @Get('technicians')
  @Roles(UserRole.WATER_OPERATOR, UserRole.COUNTY_COORDINATOR)
  getTechnicians() {
    return this.maintenanceService.getTechnicians();
  }

  @Get('my-jobs')
  @Roles(UserRole.TECHNICIAN)
  getMyJobs(@Req() req: any) {
    return this.maintenanceService.getMyJobs(req.user.userId);
  }

  @Patch(':id/status')
  @Roles(UserRole.TECHNICIAN)
  updateStatus(@Param('id') id: string, @Body() dto: UpdateMaintenanceStatusDto, @Req() req: any) {
    return this.maintenanceService.updateStatus(id, dto, req.user.userId);
  }
}
