import { Module } from '@nestjs/common';
import { SolicitationsController } from './solicitations.controller.js';
import { SolicitationsService } from './solicitations.service.js';

@Module({
  controllers: [SolicitationsController],
  providers: [SolicitationsService],
})
export class SolicitationsModule {}
