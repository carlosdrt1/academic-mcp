import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpClientModule } from '@nestjs/http-client';
import { TechnologiesTools } from './tools/technologies.tools.js';
import { RequestsTools } from './tools/requests.tools.js';
import { NapneApiClient } from './napne.client.js';

@Module({
  imports: [
    HttpClientModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        baseUrl: configService.getOrThrow('NAPNE_API_URL'),
        timeout: '5s',
        retry: false,
      }),
    }),
  ],
  providers: [TechnologiesTools, RequestsTools, NapneApiClient],
})
export class NapneModule {}
