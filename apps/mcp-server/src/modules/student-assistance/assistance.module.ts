import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpClientModule } from '@nestjs/http-client';
import { AidCallsTools } from './tools/aid-calls.tools.js';
import { AssistanceApiClient } from './assistance.client.js';
import { ApplicationsTools } from './tools/applications.tools.js';

@Module({
  imports: [
    HttpClientModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        baseUrl: configService.getOrThrow('ASSISTANCE_API_URL'),
        timeout: '5s',
        retry: false,
      }),
    }),
  ],
  providers: [AidCallsTools, ApplicationsTools, AssistanceApiClient],
})
export class AssistanceModule {}
