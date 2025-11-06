import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';

@Injectable()
export class DevicesService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateDeviceDto) {
    const { stationId, ...rest } = data;
    const prismaData: any = { ...rest };

    // se veio stationId, conecta a estação
    if (stationId) {
      prismaData.station = { connect: { id: stationId } };
    }

    return this.prisma.device.create({ data: prismaData });
  }

  async findAll() {
    return this.prisma.device.findMany({
      where: { isActive: true },
      include: { station: true, sensors: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.device.findUnique({
      where: { id },
      include: { station: true, sensors: true },
    });
  }

  async update(id: number, data: UpdateDeviceDto) {
    const { stationId, ...rest } = data;
    const prismaData: any = { ...rest };

    if (stationId) {
      prismaData.station = { connect: { id: stationId } };
    }

    return this.prisma.device.update({
      where: { id },
      data: prismaData,
    });
  }

  async remove(id: number) {
    return this.prisma.device.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
