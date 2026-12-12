import { IsString, IsEnum, IsUUID, MinLength } from 'class-validator';
import { ReportCategory, ReportSeverity } from '@prisma/client';

export class CreateReportDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsString()
  @MinLength(10)
  description: string;

  @IsEnum(ReportCategory)
  category: ReportCategory;

  @IsEnum(ReportSeverity)
  severity: ReportSeverity;

  @IsUUID()
  waterPointId: string;
}
