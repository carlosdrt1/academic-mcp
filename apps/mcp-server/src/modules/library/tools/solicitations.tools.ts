import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import z from 'zod';
import {
  type FindSolicitationsDto,
  findSolicitationsSchema,
} from '../dto/find-solicitations.dto.js';
import {
  type CreateSolicitationDto,
  createSolicitationSchema,
} from '../dto/create-solicitation.dto.js';
import {
  type UpdateSolicitationDto,
  updateSolicitationSchema,
} from '../dto/update-solicitation.dto.js';
import {
  UpdateSolicitationStatusDto,
  updateSolicitationStatusSchema,
} from '../dto/update-solicitation-status.dto.js';
import { LibraryApiClient } from '../library.client.js';
import { getLibraryToolDescription } from './descriptions.js';

@Injectable()
export class SolicitationsTools {
  constructor(private readonly client: LibraryApiClient) {}

  @Tool({
    name: 'library_list_solicitations',
    description: getLibraryToolDescription('library_list_solicitations'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findSolicitationsSchema,
  })
  async listSolicitations(params: FindSolicitationsDto) {
    return this.client.listSolicitations(params);
  }

  @Tool({
    name: 'library_get_solicitation',
    description: getLibraryToolDescription('library_get_solicitation'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the solicitation'),
    }),
  })
  async getSolicitation(params: { id: string }) {
    return this.client.getSolicitationById(params.id);
  }

  @Tool({
    name: 'library_create_solicitation',
    description: getLibraryToolDescription('library_create_solicitation'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createSolicitationSchema,
  })
  async createSolicitation(params: CreateSolicitationDto) {
    return this.client.createSolicitation(params);
  }

  @Tool({
    name: 'library_update_solicitation',
    description: getLibraryToolDescription('library_update_solicitation'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the solicitation to update'),
      ...updateSolicitationSchema.shape,
    }),
  })
  async updateSolicitation(params: UpdateSolicitationDto & { id: string }) {
    const { id, ...input } = params;

    return this.client.updateSolicitation(id, input);
  }

  @Tool({
    name: 'library_update_solicitation_status',
    description: getLibraryToolDescription(
      'library_update_solicitation_status',
    ),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the solicitation to update'),
      ...updateSolicitationStatusSchema.shape,
    }),
  })
  async updateSolicitationStatus(
    params: UpdateSolicitationStatusDto & { id: string },
  ) {
    const { id, ...input } = params;

    return this.client.updateSolicitationStatus(id, input);
  }
}
