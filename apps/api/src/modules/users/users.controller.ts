import {
  Controller,
  Post,
  Body,
  HttpStatus,
  HttpCode,
  Patch,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Public } from '@/common/decorators/set-route-as-public';
import { UpdateUserDto, UpdateUserPasswordDto } from './dto';
import { GetCurrentUserId } from '@/common/decorators/get-current-user.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createUserDto: CreateUserDto) {
    return await this.usersService.create(createUserDto);
  }

  @Patch('update')
  async update(
    @Body() updateUserDto: UpdateUserDto,
    @GetCurrentUserId() userId: string,
  ) {
    return this.usersService.update(updateUserDto, userId);
  }

  @Patch('update-password')
  async updatePassword(
    @Body() updateUserPasswordDto: UpdateUserPasswordDto,
    @GetCurrentUserId() userId: string,
  ) {
    return this.usersService.updatePassword(updateUserPasswordDto, userId);
  }

  @Patch('delete')
  async delete(@GetCurrentUserId() id: string) {
    return this.usersService.delete(id);
  }
}
