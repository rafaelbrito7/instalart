import { Module } from '@nestjs/common';
import { PrismaModule } from './config/prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { AppConfigModule, AppConfigService } from './config';
import { AuthModule } from './modules/auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { BuildingsModule } from './modules/buildings/buildings.module';

@Module({
  imports: [
    JwtModule.registerAsync({
      global: true,
      imports: [AppConfigModule],
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        secret: config.jwtSecrets.secret,
        signOptions: {
          expiresIn: config.jwtSecrets.expiresIn,
        },
      }),
    }),
    AppConfigModule,
    PrismaModule,
    UsersModule,
    TasksModule,
    AuthModule,
    BuildingsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
