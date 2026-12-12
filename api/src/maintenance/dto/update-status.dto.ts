import { IsEnum, IsString, IsOptional } from 'class-validator';
import { AssignmentStatus } from '@prisma/client';

export class UpdateMaintenanceStatusDto {
  @IsEnum(AssignmentStatus)
  status: AssignmentStatus;

  @IsOptional()
  @IsString()
  message?: string;
}
