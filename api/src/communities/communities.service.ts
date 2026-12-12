import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCommunityDto) {
    return this.prisma.community.create({ data: dto });
  }

  async findAll() {
    return this.prisma.community.findMany({
      include: { _count: { select: { waterPoints: true, users: true } } }
    });
  }
}
