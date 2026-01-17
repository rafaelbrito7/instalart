import { Module } from '@nestjs/common';
import { BuildingsService } from './buildings.service';
import { BuildingsController } from './buildings.controller';
import { BuildingsRepository } from './buildings.repository';
import { UsersModule } from '@/modules/users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [BuildingsController],
  providers: [BuildingsService, BuildingsRepository],
})
export class BuildingsModule {}
