import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { McpModule } from '@nestjs/mcp';
import { NeabiModule } from './modules/neabi/neabi.module.js';
import { LoggerModule } from 'nestjs-pino';
import { AssistanceModule } from './modules/student-assistance/assistance.module.js';
import { LibraryModule } from './modules/library/library.module.js';
import { NapneModule } from './modules/napne/napne.module.js';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'academic-mcp',
      version: '1.0.0',
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        pinoHttp: {
          level: configService.get('LOG_LEVEL') ?? 'info',

          transport:
            configService.get('NODE_ENV') !== 'production'
              ? {
                  target: 'pino-pretty',
                  options: {
                    colorize: true,
                    singleLine: true,
                  },
                }
              : undefined,

          redact: {
            paths: [
              'req.headers.authorization',
              'req.headers.cookie',
              'res.headers["set-cookie"]',
              'password',
              'token',
            ],
            censor: '[REDACTED]',
          },
        },
      }),
    }),
    NeabiModule,
    AssistanceModule,
    LibraryModule,
    NapneModule,
  ],
})
export class AppModule {}
