import { IsString, IsEnum, IsOptional, IsBoolean, IsNumber } from 'class-validator';
import { SensorType } from '@prisma/client';

export class CreateSensorDto {
  @IsString()
  name: string;

  @IsEnum(SensorType)
  type: SensorType;

  @IsString()
  unit: string;

  @IsOptional()
  @IsNumber()
  value?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  deviceId?: number; // vínculo com o device
}
