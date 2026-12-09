import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import z from 'zod';
import {
  type FindTechnologiesDto,
  findTechnologiesSchema,
} from '../dto/find-technologies.dto.js';
import { NapneApiClient } from '../napne.client.js';
import { getNapneToolDescription } from './descriptions.js';
import {
  type CreateTechnologyDto,
  createTechnologySchema,
} from '../dto/create-technology.dto.js';
import {
  type UpdateTechnologyDto,
  updateTechnologySchema,
} from '../dto/update-technology.dto.js';

@Injectable()
export class TechnologiesTools {
  constructor(private readonly client: NapneApiClient) {}

  @Tool({
    name: 'napne_list_technologies',
    description: getNapneToolDescription('napne_list_technologies'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findTechnologiesSchema,
  })
  async listTechnologies(params: FindTechnologiesDto) {
    return this.client.listTechnologies(params);
  }

  @Tool({
    name: 'napne_get_technology',
    description: getNapneToolDescription('napne_get_technology'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the assistive technology'),
    }),
  })
  async getTechnology(params: { id: string }) {
    return this.client.getTechnologyById(params.id);
  }

  @Tool({
    name: 'napne_create_technology',
    description: getNapneToolDescription('napne_create_technology'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createTechnologySchema,
  })
  async createTechnology(params: CreateTechnologyDto) {
    return this.client.createTechnology(params);
  }

  @Tool({
    name: 'napne_update_technology',
    description: getNapneToolDescription('napne_update_technology'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the assistive technology to update'),
      ...updateTechnologySchema.shape,
    }),
  })
  async updateTechnology(params: UpdateTechnologyDto & { id: string }) {
    const { id, ...input } = params;

    return this.client.updateTechnology(id, input);
  }

  @Tool({
    name: 'napne_delete_technology',
    description: getNapneToolDescription('napne_delete_technology'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the assistive technology to delete'),
    }),
  })
  async deleteTechnology(params: { id: string }) {
    await this.client.deleteTechnology(params.id);

    return {
      success: true,
      message: 'Assistive technology successfully deleted',
      technologyId: params.id,
    };
  }
}
