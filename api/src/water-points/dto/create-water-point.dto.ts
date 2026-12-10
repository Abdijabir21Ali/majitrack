import { IsString, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { WaterPointType } from '@prisma/client';

export class CreateWaterPointDto {
  @IsString()
  name: string;

  @IsEnum(WaterPointType)
  type: WaterPointType;

  @IsString()
  communityId: string;

  @IsOptional()
  @IsString()
  locationDescription?: string;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;
}
