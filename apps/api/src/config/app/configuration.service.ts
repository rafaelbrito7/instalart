import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { StringValue } from 'ms';

export interface IDatabaseConfig {
  connectionString: string;
}
export interface IJwtConfig {
  secret: string;
  expiresIn: StringValue;
}

@Injectable()
export class AppConfigService {
  constructor(private configService: ConfigService) {}

  get databaseSecrets(): IDatabaseConfig {
    return this.configService.get<IDatabaseConfig>('secrets.database', {
      infer: true,
    });
  }

  get jwtSecrets(): IJwtConfig {
    return this.configService.get<IJwtConfig>('secrets.jwt');
  }
}
