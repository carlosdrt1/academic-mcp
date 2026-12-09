import { Module } from '@nestjs/common';
import { AidCallsController } from './aid-calls.controller.js';
import { AidCallsService } from './aid-calls.service.js';

@Module({
  controllers: [AidCallsController],
  providers: [AidCallsService],
  exports: [AidCallsService],
})
export class AidCallsModule {}
