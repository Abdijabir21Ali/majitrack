import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AssignTechnicianDto } from './dto/assign-technician.dto';
import { UpdateMaintenanceStatusDto } from './dto/update-status.dto';

@Injectable()
export class MaintenanceService {
  constructor(private prisma: PrismaService) {}

  async assign(dto: AssignTechnicianDto, operatorId: string) {
    // Check if report already has an active assignment
    const existing = await this.prisma.maintenanceAssignment.findFirst({
      where: { reportId: dto.reportId, status: { in: ['ASSIGNED', 'ACCEPTED', 'IN_PROGRESS'] } },
    });
    if (existing) throw new ConflictException('Report already has an active assignment');

    // Update report status to ASSIGNED
    await this.prisma.breakdownReport.update({
      where: { id: dto.reportId },
      data: { status: 'ASSIGNED' },
    });

    return this.prisma.maintenanceAssignment.create({
      data: {
        reportId: dto.reportId,
        technicianId: dto.technicianId,
        assignedById: operatorId,
      },
      include: { technician: { select: { fullName: true } } },
    });
  }

  async getMyJobs(technicianId: string) {
    return this.prisma.maintenanceAssignment.findMany({
      where: { technicianId },
      include: { report: { include: { waterPoint: true } } },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async updateStatus(id: string, dto: UpdateMaintenanceStatusDto, technicianId: string) {
    const assignment = await this.prisma.maintenanceAssignment.findUnique({ where: { id } });
    if (!assignment || assignment.technicianId !== technicianId) {
      throw new NotFoundException('Assignment not found or unauthorized');
    }

    // Transaction to update assignment AND report status
    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.maintenanceAssignment.update({
        where: { id },
        data: { 
          status: dto.status,
          completedAt: dto.status === 'COMPLETED' ? new Date() : null,
          updates: dto.message ? { create: { message: dto.message, authorId: technicianId, status: dto.status } } : undefined
        },
      });

      if (dto.status === 'COMPLETED') {
        await tx.breakdownReport.update({
          where: { id: assignment.reportId },
          data: { status: 'RESOLVED' },
        });
        await tx.waterPoint.update({
          where: { id: (await tx.breakdownReport.findUnique({ where: { id: assignment.reportId } }))!.waterPointId },
          data: { status: 'OPERATIONAL' },
        });
      }

      return updated;
    });
  }

  async getTechnicians() {
    return this.prisma.user.findMany({
      where: { role: 'TECHNICIAN' },
      select: { id: true, fullName: true },
    });
  }
}
