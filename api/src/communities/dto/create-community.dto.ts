import { IsString, IsOptional } from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  name: string;

  @IsString()
  county: string;

  @IsOptional()
  @IsString()
  subCounty?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
