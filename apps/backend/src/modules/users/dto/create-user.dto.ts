import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length, IsInt } from 'class-validator';
import { DocumentType } from '@prisma/client';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @Length(6, 50)
  password: string;

  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEnum(DocumentType)
  documentType: DocumentType;

  @IsString()
  @Length(11, 14)
  documentNumber: string;

  // 👇 adiciona esse campo opcional
  @IsOptional()
  @IsInt()
  planId?: number;
}
