import { IsUUID } from 'class-validator';

export class AssignTechnicianDto {
  @IsUUID()
  reportId: string;

  @IsUUID()
  technicianId: string;
}
