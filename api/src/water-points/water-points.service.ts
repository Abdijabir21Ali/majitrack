import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWaterPointDto } from './dto/create-water-point.dto';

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
    // If Operator, only show their community. If Coordinator, show all.
    const where = user.role === 'WATER_OPERATOR' ? { communityId: user.communityId } : {};
    
    return this.prisma.waterPoint.findMany({
      where,
      include: { community: true, manager: { select: { fullName: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
