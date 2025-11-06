import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto) {
    const { planId, password, ...rest } = data;

    // 🔒 Criptografa a senha antes de salvar
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Monta o objeto do Prisma
    const prismaData: any = {
      ...rest,
      password: hashedPassword,
      ...(planId ? { plan: { connect: { id: planId } } } : {}),
    };

    return this.prisma.user.create({ data: prismaData });
  }

  async findAll() {
    return this.prisma.user.findMany({
      where: { isActive: true },
      include: { plan: true, stations: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { plan: true, stations: true },
    });
  }

  async update(id: number, data: UpdateUserDto) {
    const { planId, password, ...rest } = data;
    const prismaData: any = { ...rest };

    // 🔒 Se veio nova senha, faz hash novamente
    if (password) {
      const salt = await bcrypt.genSalt(10);
      prismaData.password = await bcrypt.hash(password, salt);
    }

    // Se veio novo plano, conecta
    if (planId) {
      prismaData.plan = { connect: { id: planId } };
    }

    return this.prisma.user.update({
      where: { id },
      data: prismaData,
    });
  }

  async remove(id: number) {
    return this.prisma.user.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
