import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { createLoggerConfig } from '@app/common';
import { PrismaModule } from './database/prisma.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { MaterialsModule } from './modules/materials/materials.module.js';
import { SolicitationsModule } from './modules/solicitations/solicitations.module.js';
import { LoansModule } from './modules/loans/loans.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'apps/library/.env',
    }),
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        createLoggerConfig(configService),
    }),
    PrismaModule,
    HealthModule,
    MaterialsModule,
    SolicitationsModule,
    LoansModule,
  ],
})
export class LibraryModule {}
