import { ConfigService } from '@nestjs/config';
import { Params } from 'nestjs-pino';

export function createLoggerConfig(configService: ConfigService): Params {
  return {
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
  };
}
