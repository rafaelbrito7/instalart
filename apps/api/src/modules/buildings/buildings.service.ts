import { Injectable } from '@nestjs/common';
import { CreateBuildingDto } from './dto/create-building.dto';
import { BuildingsRepository } from './buildings.repository';
import { InstallersService } from '@/modules/users';

@Injectable()
export class BuildingsService {
  constructor(
    private readonly buildingsRepository: BuildingsRepository,
    private readonly installersService: InstallersService,
  ) {}
  async create(dto: CreateBuildingDto, userId: string) {
    const installer = await this.installersService.getInstallerByUserId(userId);

    const isCompleted = this.isBuildingCompleted(dto);

    const building = await this.buildingsRepository.createBuilding(
      dto,
      isCompleted,
      installer.id,
    );
    return building;
  }

  private isBuildingCompleted(dto: CreateBuildingDto): boolean {
    const requiredFields = [
      dto.name,
      dto.zipCode,
      dto.state,
      dto.city,
      dto.neighborhood,
      dto.street,
      dto.number,
    ];

    return requiredFields.every(
      (field) => typeof field === 'string' && field.trim().length > 0,
    );
  }
}
