import { PrismaService } from '@/config';
import { Injectable } from '@nestjs/common';
import { CreateBuildingDto } from './dto/create-building.dto';

@Injectable()
export class BuildingsRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async createBuilding(
    dto: CreateBuildingDto,
    isCompleted: boolean,
    installerId: string,
  ) {
    const building = await this.prismaService.building.create({
      data: {
        name: dto.name,
        state: dto.state,
        city: dto.city,
        neighborhood: dto.neighborhood,
        street: dto.street,
        number: dto.number,
        complement: dto.complement,
        buildingManager: dto.buildingManager,
        buildingManagerPhone: dto.buildingManagerPhone,
        isCompleted: isCompleted,
        installer: {
          connect: { id: installerId },
        },
      },
    });

    return building;
  }

  // async findByEmail(email: string) {
  //   const user = await this.prismaService.user.findUnique({
  //     where: { email },
  //     include: {
  //       role: true,
  //     },
  //   });

  //   return user;
  // }

  // async findForAuth(email: string) {
  //   const user = await this.prismaService.user.findUnique({
  //     where: { email },
  //     select: {
  //       id: true,
  //       email: true,
  //       password: true,
  //       role: {
  //         select: { role: true },
  //       },
  //       isActive: true,
  //     },
  //   });

  //   return user;
  // }
}
