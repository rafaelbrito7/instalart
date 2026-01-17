import { Controller, Post, Body } from '@nestjs/common';
import { BuildingsService } from './buildings.service';
import { CreateBuildingDto } from './dto/create-building.dto';
import { GetCurrentUserId } from '@/common/decorators/get-current-user.decorator';

@Controller('buildings')
export class BuildingsController {
  constructor(private readonly buildingsService: BuildingsService) {}

  @Post()
  create(
    @Body() createBuildingDto: CreateBuildingDto,
    @GetCurrentUserId() userId: string,
  ) {
    return this.buildingsService.create(createBuildingDto, userId);
  }
}
