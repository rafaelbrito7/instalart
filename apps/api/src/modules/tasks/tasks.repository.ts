import { PrismaService } from '@/config';
import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    { date, title, description, price, buildingId }: CreateTaskDto,
    installerId: string,
  ) {
    return await this.prismaService.task.create({
      data: {
        date,
        title,
        description,
        price,
        installer: {
          connect: { id: installerId },
        },
        building: {
          connect: { id: buildingId },
        },
      },
    });
  }

  async findAllInstallersTasks(installerId: string) {
    return await this.prismaService.task.findMany({
      where: {
        installerId,
      },
    });
  }

  async findById(id: string) {
    return await this.prismaService.task.findUnique({
      where: {
        id,
      },
    });
  }
}
