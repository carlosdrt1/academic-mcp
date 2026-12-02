import { NestFactory } from '@nestjs/core';
import { StudentAssistanceModule } from './student-assistance.module.js';
import { Logger } from 'nestjs-pino';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(StudentAssistanceModule, {
    bufferLogs: true,
  });
  app.useLogger(app.get(Logger));

  const configService = app.get(ConfigService);

  await app.listen(configService.get('PORT') || 3004);
}
await bootstrap();
