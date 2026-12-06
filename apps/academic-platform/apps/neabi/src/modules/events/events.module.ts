import { Module } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { ProjectsModule } from '../projects/projects.module.js';
import { EventsController } from './events.controller.js';

@Module({
  imports: [ProjectsModule],
  controllers: [EventsController],
  providers: [EventsService],
})
export class EventsModule {}
