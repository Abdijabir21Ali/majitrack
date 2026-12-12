import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWaterPointDto } from './dto/create-water-point.dto';
import { WaterPointStatus } from '@prisma/client';

@Injectable()
export class WaterPointsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateWaterPointDto, managerId: string) {
    return this.prisma.waterPoint.create({
      data: { ...dto, managerId },
      include: { community: true },
    });
  }

  async findAll(user: any) {
    const where = user.role === 'WATER_OPERATOR' ? { communityId: user.communityId } : {};
    return this.prisma.waterPoint.findMany({
      where,
      include: { community: true, manager: { select: { fullName: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, status: WaterPointStatus) {
    const wp = await this.prisma.waterPoint.findUnique({ where: { id } });
    if (!wp) throw new NotFoundException('Water point not found');
    
    return this.prisma.waterPoint.update({
      where: { id },
      data: { status },
    });
  }
}
