import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { createLoggerConfig } from '@app/common';
import { PrismaModule } from './database/prisma.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { AidCallsModule } from './modules/aid-calls/aid-calls.module.js';
import { ApplicationsModule } from './modules/applications/applications.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'apps/student-assistance/.env',
    }),
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        createLoggerConfig(configService),
    }),
    PrismaModule,
    HealthModule,
    AidCallsModule,
    ApplicationsModule,
  ],
})
export class StudentAssistanceModule {}
