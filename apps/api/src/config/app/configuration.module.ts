import { Module } from '@nestjs/common';
import { AppConfigService } from './configuration.service';
import { ConfigModule } from '@nestjs/config';
import { secrets } from './configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [secrets],
    }),
  ],
  providers: [AppConfigService],
  exports: [AppConfigService],
})
export class AppConfigModule {}
