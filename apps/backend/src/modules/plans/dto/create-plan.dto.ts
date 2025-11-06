import { IsString, IsNumber, IsBoolean, IsOptional } from 'class-validator';

export class CreatePlanDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  price: number;

  @IsNumber()
  maxStations: number;

  @IsNumber()
  maxDevicesPerStation: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
