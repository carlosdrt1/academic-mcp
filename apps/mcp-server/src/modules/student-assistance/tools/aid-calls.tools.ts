import { Injectable } from '@nestjs/common';
import { AssistanceApiClient } from '../assistance.client.js';
import { Tool } from '@nestjs/mcp';
import {
  type FindAidCallsDto,
  findAidCallsSchema,
} from '../dto/find-aid-call.dto.js';
import z from 'zod';
import {
  type CreateAidCallDto,
  createAidCallSchema,
} from '../dto/create-aid-call.dto.js';
import {
  type UpdateAidCallDto,
  updateAidCallSchema,
} from '../dto/update-aid-call.dto.js';
import { getAssistanceToolDescription } from './descriptions.js';

@Injectable()
export class AidCallsTools {
  constructor(private readonly client: AssistanceApiClient) {}

  @Tool({
    name: 'assistance_list_aid_calls',
    description: getAssistanceToolDescription('assistance_list_aid_calls'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findAidCallsSchema,
  })
  async listAidCalls(params: FindAidCallsDto) {
    return this.client.listAidCalls(params);
  }

  @Tool({
    name: 'assistance_get_aid_call',
    description: getAssistanceToolDescription('assistance_get_aid_call'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the aid call'),
    }),
  })
  async getAidCall(params: { id: string }) {
    return this.client.getAidCallById(params.id);
  }

  @Tool({
    name: 'assistance_create_aid_call',
    description: getAssistanceToolDescription('assistance_create_aid_call'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createAidCallSchema,
  })
  async createAidCall(params: CreateAidCallDto) {
    return this.client.createAidCall(params);
  }

  @Tool({
    name: 'assistance_update_aid_call',
    description: getAssistanceToolDescription('assistance_update_aid_call'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the aid call to update'),
      ...updateAidCallSchema.shape,
    }),
  })
  async updateAidCall(params: UpdateAidCallDto & { id: string }) {
    const { id, ...input } = params;

    return this.client.updateAidCall(id, input);
  }

  @Tool({
    name: 'assistance_delete_aid_call',
    description: getAssistanceToolDescription('assistance_delete_aid_call'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the aid call to delete'),
    }),
  })
  async deleteAidCall(params: { id: string }) {
    await this.client.deleteAidCall(params.id);

    return {
      success: true,
      message: 'Aid call successfully deleted',
      aidCallId: params.id,
    };
  }
}
