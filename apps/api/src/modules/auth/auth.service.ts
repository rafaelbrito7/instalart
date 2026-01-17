import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UsersRepository } from '../users';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}
  async login(dto: LoginDto) {
    const { email, password } = dto;

    const user = await this.usersRepository.findForAuth(email);

    if (!user) throw new UnauthorizedException('Email or password incorrect');
    if (!user.isActive) throw new NotFoundException('User not found');

    await this.validatePassword(password, user.password);

    const payload = {
      sub: user.id,
      role: user.role,
      email: user.email,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  // async logout(userId: number) {
  //   TODO: implement refresh token when app is matured enough
  //   For now, client deletes the token on logout
  // }

  private async validatePassword(password: string, hashedPassword: string) {
    const match = await compare(password, hashedPassword);

    console.log(match);

    if (!match) throw new UnauthorizedException('Email or Password incorrect');

    return match;
  }
}
