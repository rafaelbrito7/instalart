import { PrismaService } from '@/config';
import { Injectable } from '@nestjs/common';
import { Role } from '@/common/enum';
import { CreateUserDto, UpdateUserDto } from '../dto';

@Injectable()
export class UsersRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async createInstallerUser({
    email,
    password,
    name,
    phoneNumber,
    companyName,
  }: CreateUserDto) {
    return this.prismaService.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: email,
          password: password,
          name: name,
        },
      });

      await tx.userRole.create({
        data: {
          userId: user.id,
          role: Role.INSTALLER,
        },
      });

      await tx.installerProfile.create({
        data: {
          userId: user.id,
          phoneNumber: phoneNumber,
          companyName: companyName,
        },
      });

      return user;
    });
  }

  async update(
    { name, phoneNumber, companyName }: UpdateUserDto,
    userId: string,
  ) {
    return this.prismaService.$transaction(async (tx) => {
      const user = await tx.user.update({
        where: { id: userId },
        data: {
          name: name,
        },
      });

      await tx.installerProfile.update({
        where: { userId: userId },
        data: {
          phoneNumber: phoneNumber,
          companyName: companyName,
        },
      });

      return user;
    });
  }

  async updatePassword(userId: string, newPassword: string) {
    return this.prismaService.user.update({
      where: { id: userId },
      data: {
        password: newPassword,
      },
    });
  }

  async findById(id: string) {
    const user = await this.prismaService.user.findUnique({
      where: { id },
      include: {
        role: true,
      },
    });

    return user;
  }

  async findByEmail(email: string) {
    const user = await this.prismaService.user.findUnique({
      where: { email },
      include: {
        role: true,
      },
    });

    return user;
  }

  async findForAuth(email: string) {
    const user = await this.prismaService.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        role: {
          select: { role: true },
        },
        isActive: true,
      },
    });

    return user;
  }

  async delete(userId: string) {
    return this.prismaService.user.update({
      where: { id: userId },
      data: {
        isActive: false,
      },
    });
  }
}
