import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InstallersRepository } from './repositories/installers.repository';

@Injectable()
export class InstallersService {
  constructor(private readonly installersRepository: InstallersRepository) {}

  async getInstallerByUserId(userId: string) {
    const installer = await this.installersRepository.findByUserId(userId);

    if (!installer) {
      throw new UnauthorizedException('User is not an installer');
    }

    return installer;
  }
}
