import { Injectable, ConflictException } from '@nestjs/common';
import { hash, compare } from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';

import { UsersRepository } from './repositories/users.repository';
import { User } from './entities';
import { Role } from '@/common/enum/role';
import { UpdateUserDto, UpdateUserPasswordDto } from './dto';

type CreateUserHandler = (dto: CreateUserDto) => Promise<User>;

@Injectable()
export class UsersService {
  private readonly roleHandlers: Record<Role, CreateUserHandler>;

  constructor(private readonly usersRepository: UsersRepository) {
    this.roleHandlers = {
      [Role.INSTALLER]: this.usersRepository.createInstallerUser.bind(
        this.usersRepository,
      ),
      [Role.ADMIN]: this.usersRepository.createInstallerUser.bind(
        this.usersRepository,
      ),
    };
  }

  async create(dto: CreateUserDto) {
    const { email, password, name } = dto;

    const userExists = await this.usersRepository.findByEmail(email);
    if (userExists) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await this.hashPassword(password);

    return this.usersRepository.createInstallerUser({
      email,
      password: hashedPassword,
      name,
      phoneNumber: dto.phoneNumber,
      companyName: dto.companyName,
    });
  }

  async update(dto: UpdateUserDto, userId: string) {
    return this.usersRepository.update(dto, userId);
  }

  async updatePassword(dto: UpdateUserPasswordDto, userId: string) {
    const { currentPassword, newPassword } = dto;

    const user = await this.usersRepository.findById(userId);

    const oldPasswordMatches = await compare(currentPassword, user.password);

    if (!oldPasswordMatches)
      throw new ConflictException('Current password does not match');

    const hashedPassword = await this.hashPassword(newPassword);

    return this.usersRepository.updatePassword(userId, hashedPassword);
  }

  async findByEmail(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  async delete(userId: string) {
    return this.usersRepository.delete(userId);
  }

  async hashPassword(password: string) {
    return await hash(password, 10);
  }
}
