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

  async findAll() {
    return this.prisma.waterPoint.findMany({
      include: { community: true, manager: { select: { fullName: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.waterPoint.findUnique({
      where: { id },
      include: { community: true, reports: true },
    });
  }
}
