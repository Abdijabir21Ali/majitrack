import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { WaterPointsService } from './water-points.service';
import { CreateWaterPointDto } from './dto/create-water-point.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('water-points')
export class WaterPointsController {
  constructor(private readonly waterPointsService: WaterPointsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.WATER_OPERATOR, UserRole.COUNTY_COORDINATOR)
  create(@Body() dto: CreateWaterPointDto, @Req() req: any) {
    return this.waterPointsService.create(dto, req.user.userId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(@Req() req: any) {
    return this.waterPointsService.findAll(req.user);
  }
}
