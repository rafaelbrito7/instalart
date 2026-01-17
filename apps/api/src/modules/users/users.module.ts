import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UsersRepository } from './repositories/users.repository';
import { InstallersService } from './installers.service';
import { InstallersRepository } from './repositories';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    UsersRepository,
    InstallersService,
    InstallersRepository,
  ],
  exports: [InstallersService],
})
export class UsersModule {}
