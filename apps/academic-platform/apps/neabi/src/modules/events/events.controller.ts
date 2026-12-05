import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EventsService } from './events.service.js';
import { type FindEventsDto, findEventsSchema } from './dto/find-events.dto.js';
import {
  type CreateEventDto,
  createEventSchema,
} from './dto/create-event.dto.js';
import {
  type UpdateEventdto,
  updateEventSchema,
} from './dto/update-event.dto.js';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  async getEvents(@Query({ schema: findEventsSchema }) query: FindEventsDto) {
    return this.eventsService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.eventsService.findById(id);
  }

  @Post()
  async create(@Body({ schema: createEventSchema }) data: CreateEventDto) {
    return this.eventsService.create(data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body({ schema: updateEventSchema }) data: UpdateEventdto,
  ) {
    return this.eventsService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.eventsService.remove(id);
  }
}
