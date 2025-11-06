import { IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateStationDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  city: string;

  @IsString()
  cep: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  userId?: number; // para vincular ao usuário
}
