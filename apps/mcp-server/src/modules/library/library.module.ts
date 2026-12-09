import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpClientModule } from '@nestjs/http-client';
import { MaterialsTools } from './tools/materials.tools.js';
import { LoansTools } from './tools/loans.tools.js';
import { SolicitationsTools } from './tools/solicitations.tools.js';
import { LibraryApiClient } from './library.client.js';

@Module({
  imports: [
    HttpClientModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        baseUrl: configService.getOrThrow('LIBRARY_API_URL'),
        timeout: '5s',
        retry: false,
      }),
    }),
  ],
  providers: [MaterialsTools, LoansTools, SolicitationsTools, LibraryApiClient],
})
export class LibraryModule {}
