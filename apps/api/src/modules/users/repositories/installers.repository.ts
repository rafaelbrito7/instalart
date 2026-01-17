import { PrismaService } from '@/config';
import { Injectable } from '@nestjs/common';

@Injectable()
export class InstallersRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async findByUserId(userId: string) {
    const installer = await this.prismaService.installerProfile.findUnique({
      where: {
        userId: userId,
      },
      include: {
        buildings: true,
        tasks: true,
      },
    });

    return installer;
  }
}
