import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSensorDto } from './dto/create-sensor.dto';
import { UpdateSensorDto } from './dto/update-sensor.dto';

@Injectable()
export class SensorsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateSensorDto) {
    const { deviceId, ...rest } = data;
    const prismaData: any = { ...rest };

    // se veio deviceId, conecta o device
    if (deviceId) {
      prismaData.device = { connect: { id: deviceId } };
    }

    return this.prisma.sensor.create({ data: prismaData });
  }

  async findAll() {
    return this.prisma.sensor.findMany({
      where: { isActive: true },
      include: { device: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.sensor.findUnique({
      where: { id },
      include: { device: true },
    });
  }

  async update(id: number, data: UpdateSensorDto) {
    const { deviceId, ...rest } = data;
    const prismaData: any = { ...rest };

    if (deviceId) {
      prismaData.device = { connect: { id: deviceId } };
    }

    return this.prisma.sensor.update({
      where: { id },
      data: prismaData,
    });
  }

  async remove(id: number) {
    return this.prisma.sensor.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
