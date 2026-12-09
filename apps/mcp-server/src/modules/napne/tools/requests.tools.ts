import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import z from 'zod';
import {
  type FindRequestsDto,
  findRequestsSchema,
} from '../dto/find-requests.dto.js';
import {
  type CreateRequestDto,
  createRequestSchema,
} from '../dto/create-request.dto.js';
import {
  type UpdateRequestStatusDto,
  updateRequestStatusSchema,
} from '../dto/update-request-status.dto.js';
import {
  type CreateFollowUpDto,
  createFollowUpSchema,
} from '../dto/create-follow-up.dto.js';
import { NapneApiClient } from '../napne.client.js';
import { getNapneToolDescription } from './descriptions.js';

@Injectable()
export class RequestsTools {
  constructor(private readonly client: NapneApiClient) {}

  @Tool({
    name: 'napne_list_requests',
    description: getNapneToolDescription('napne_list_requests'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findRequestsSchema,
  })
  async listRequests(params: FindRequestsDto) {
    return this.client.listRequests(params);
  }

  @Tool({
    name: 'napne_get_request',
    description: getNapneToolDescription('napne_get_request'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the request'),
    }),
  })
  async getRequest(params: { id: string }) {
    return this.client.getRequestById(params.id);
  }

  @Tool({
    name: 'napne_create_request',
    description: getNapneToolDescription('napne_create_request'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createRequestSchema,
  })
  async createRequest(params: CreateRequestDto) {
    return this.client.createRequest(params);
  }

  @Tool({
    name: 'napne_update_request_status',
    description: getNapneToolDescription('napne_update_request_status'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the request to update'),
      ...updateRequestStatusSchema.shape,
    }),
  })
  async updateRequestStatus(
    params: UpdateRequestStatusDto & { id: string },
  ) {
    const { id, ...input } = params;

    return this.client.updateRequestStatus(id, input);
  }

  @Tool({
    name: 'napne_create_follow_up',
    description: getNapneToolDescription('napne_create_follow_up'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      requestId: z.uuid().describe('UUID of the request'),
      ...createFollowUpSchema.shape,
    }),
  })
  async createFollowUp(params: CreateFollowUpDto & { requestId: string }) {
    const { requestId, ...input } = params;

    return this.client.createFollowUp(requestId, input);
  }

  @Tool({
    name: 'napne_list_follow_ups',
    description: getNapneToolDescription('napne_list_follow_ups'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      requestId: z.uuid().describe('UUID of the request'),
    }),
  })
  async listFollowUps(params: { requestId: string }) {
    return this.client.listFollowUps(params.requestId);
  }
}
