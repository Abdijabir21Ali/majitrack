import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReportDto } from './dto/create-report.dto';

@Injectable()
export class BreakdownReportsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateReportDto, userId: string) {
    return this.prisma.breakdownReport.create({
      data: { ...dto, reportedById: userId },
      include: { waterPoint: true },
    });
  }

  async findAll(user: any) {
    // If Operator, only show reports for their community. If Coordinator, show all.
    const where = user.role === 'WATER_OPERATOR' ? { waterPoint: { communityId: user.communityId } } : {};
    
    return this.prisma.breakdownReport.findMany({
      where,
      include: { 
        waterPoint: { include: { community: true } }, 
        reportedBy: { select: { fullName: true, email: true } } 
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findMyReports(userId: string) {
    return this.prisma.breakdownReport.findMany({
      where: { reportedById: userId },
      include: { waterPoint: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
