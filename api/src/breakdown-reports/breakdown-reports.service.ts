import { Injectable, NotFoundException } from '@nestjs/common';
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
    const where = user.role === 'WATER_OPERATOR' ? { waterPoint: { communityId: user.communityId } } : {};
    return this.prisma.breakdownReport.findMany({
      where,
      include: { waterPoint: true, reportedBy: { select: { fullName: true } } },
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

  // NEW: Fetch one report with full assignment history
  async findOne(id: string) {
    const report = await this.prisma.breakdownReport.findUnique({
      where: { id },
      include: {
        waterPoint: { include: { community: true } },
        reportedBy: { select: { fullName: true, email: true } },
        assignments: {
          include: {
            technician: { select: { fullName: true } },
            updates: { orderBy: { createdAt: 'desc' } }
          }
        }
      }
    });
    if (!report) throw new NotFoundException('Report not found');
    return report;
  }
}
