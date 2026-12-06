import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpClientModule } from '@nestjs/http-client';
import { EventsTools } from './tools/events.tools.js';
import { ProjectsTools } from './tools/projects.tools.js';
import { NeabiApiClient } from './neabi.client.js';

@Module({
  imports: [
    HttpClientModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        baseUrl: configService.getOrThrow('NEABI_API_URL'),
        timeout: '5s',
        retry: false,
      }),
    }),
  ],
  providers: [ProjectsTools, EventsTools, NeabiApiClient],
})
export class NeabiModule {}
