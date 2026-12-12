import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(private prisma: PrismaService) {}

  @Get('stats')
  async getStats(@Req() req: any) {
    const { role, communityId } = req.user;

    // Coordinators and Operators see all or community-scoped stats
    if (role === 'COUNTY_COORDINATOR' || role === 'WATER_OPERATOR') {
      const whereClause = role === 'WATER_OPERATOR' && communityId ? { communityId } : {};
      
      const [totalWaterPoints, operational, openReports, resolvedReports] = await Promise.all([
        this.prisma.waterPoint.count({ where: whereClause }),
        this.prisma.waterPoint.count({ where: { ...whereClause, status: 'OPERATIONAL' } }),
        this.prisma.breakdownReport.count({ 
          where: { 
            status: 'OPEN',
            ...(role === 'WATER_OPERATOR' ? { waterPoint: { communityId } } : {})
          } 
        }),
        this.prisma.breakdownReport.count({ 
          where: { 
            status: 'RESOLVED',
            ...(role === 'WATER_OPERATOR' ? { waterPoint: { communityId } } : {})
          } 
        }),
      ]);
      return { totalWaterPoints, operational, openReports, resolvedReports };
    }

    // Residents see their own reports and their community's water points
    if (role === 'RESIDENT') {
      const [myOpenReports, myResolvedReports, communityWaterPoints] = await Promise.all([
        this.prisma.breakdownReport.count({ where: { reportedById: req.user.userId, status: 'OPEN' } }),
        this.prisma.breakdownReport.count({ where: { reportedById: req.user.userId, status: 'RESOLVED' } }),
        this.prisma.waterPoint.count({ where: { communityId } }),
      ]);
      return { myOpenReports, myResolvedReports, communityWaterPoints };
    }

    // Technicians see their assigned jobs
    if (role === 'TECHNICIAN') {
      const [activeJobs, completedJobs] = await Promise.all([
        this.prisma.maintenanceAssignment.count({ where: { technicianId: req.user.userId, status: { in: ['ASSIGNED', 'IN_PROGRESS'] } } }),
        this.prisma.maintenanceAssignment.count({ where: { technicianId: req.user.userId, status: 'COMPLETED' } }),
      ]);
      return { activeJobs, completedJobs };
    }

    return {};
  }
}
