import { Injectable } from '@nestjs/common';
import { NeabiApiClient } from '../neabi.client.js';
import { Tool } from '@nestjs/mcp';
import { getNeabiToolDescription } from './descriptions.js';
import {
  type FindEventsDto,
  findEventsSchema,
} from '../dto/find-events.dto.js';
import z from 'zod';
import {
  type CreateEventDto,
  createEventSchema,
} from '../dto/create-event.dto.js';
import {
  type UpdateEventDto,
  updateEventSchema,
} from '../dto/update-event.dto.js';

@Injectable()
export class EventsTools {
  constructor(private readonly client: NeabiApiClient) {}

  @Tool({
    name: 'neabi_list_events',
    description: getNeabiToolDescription('neabi_list_events'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findEventsSchema,
  })
  async listEvents(params: FindEventsDto) {
    return this.client.listEvents(params);
  }

  @Tool({
    name: 'neabi_get_event',
    description: getNeabiToolDescription('neabi_get_event'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the event'),
    }),
  })
  async getEvent(params: { id: string }) {
    return this.client.getEventById(params.id);
  }

  @Tool({
    name: 'neabi_create_event',
    description: getNeabiToolDescription('neabi_create_event'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createEventSchema,
  })
  async createEvent(params: CreateEventDto) {
    return this.client.createEvent(params);
  }

  @Tool({
    name: 'neabi_update_event',
    description: getNeabiToolDescription('neabi_update_event'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the event to update'),
      ...updateEventSchema.shape,
    }),
  })
  async updateEvent(params: UpdateEventDto & { id: string }) {
    const { id, ...input } = params;

    return this.client.updateEvent(id, input);
  }

  @Tool({
    name: 'neabi_delete_event',
    description: getNeabiToolDescription('neabi_delete_event'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the event to delete'),
    }),
  })
  async deleteEvent(params: { id: string }) {
    await this.client.deleteEvent(params.id);

    return {
      success: true,
      message: 'Event successfully deleted',
      eventId: params.id,
    };
  }
}
