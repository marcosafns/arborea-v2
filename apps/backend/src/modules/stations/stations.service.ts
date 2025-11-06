import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStationDto } from './dto/create-station.dto';
import { UpdateStationDto } from './dto/update-station.dto';

@Injectable()
export class StationsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateStationDto) {
    const { userId, ...rest } = data;
    const prismaData: any = { ...rest };

    // se veio userId, conecta o usuário
    if (userId) {
      prismaData.user = { connect: { id: userId } };
    }

    return this.prisma.station.create({ data: prismaData });
  }

  async findAll() {
    return this.prisma.station.findMany({
      where: { isActive: true },
      include: { user: true, devices: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.station.findUnique({
      where: { id },
      include: { user: true, devices: true },
    });
  }

  async update(id: number, data: UpdateStationDto) {
    const { userId, ...rest } = data;
    const prismaData: any = { ...rest };

    if (userId) {
      prismaData.user = { connect: { id: userId } };
    }

    return this.prisma.station.update({
      where: { id },
      data: prismaData,
    });
  }

  async remove(id: number) {
    return this.prisma.station.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
