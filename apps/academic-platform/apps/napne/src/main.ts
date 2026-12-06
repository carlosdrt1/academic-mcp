import { NestFactory } from '@nestjs/core';
import { NapneModule } from './napne.module.js';
import { Logger } from 'nestjs-pino';
import { ConfigService } from '@nestjs/config';
import { StandardSchemaValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(NapneModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));

  app.useGlobalPipes(new StandardSchemaValidationPipe());

  const configService = app.get(ConfigService);

  await app.listen(configService.get('PORT') || 3002);
}
await bootstrap();
