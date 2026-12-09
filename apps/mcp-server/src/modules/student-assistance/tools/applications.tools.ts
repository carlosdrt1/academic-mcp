import { Injectable } from '@nestjs/common';
import { AssistanceApiClient } from '../assistance.client.js';
import { getAssistanceToolDescription } from './descriptions.js';
import { Tool } from '@nestjs/mcp';
import z from 'zod';
import {
  SubmitApplicationDto,
  submitApplicationSchema,
} from '../dto/submit-application.dto.js';
import {
  FindApplicationsDto,
  findApplicationsSchema,
} from '../dto/find-applications.dto.js';
import {
  UpdateApplicationStatusDto,
  updateApplicationStatusSchema,
} from '../dto/update-application-status.dto.js';

@Injectable()
export class ApplicationsTools {
  constructor(private readonly client: AssistanceApiClient) {}
  @Tool({
    name: 'assistance_submit_application',
    description: getAssistanceToolDescription('assistance_submit_application'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      callId: z.uuid().describe('UUID of the aid call'),
      ...submitApplicationSchema.shape,
    }),
  })
  async submitApplication(params: SubmitApplicationDto & { callId: string }) {
    const { callId, ...input } = params;

    return this.client.submitApplication(callId, input);
  }

  @Tool({
    name: 'assistance_list_call_applications',
    description: getAssistanceToolDescription(
      'assistance_list_call_applications',
    ),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      callId: z.uuid().describe('UUID of the aid call'),
      ...findApplicationsSchema.unwrap().shape,
    }),
  })
  async listCallApplications(params: FindApplicationsDto & { callId: string }) {
    const { callId, ...filters } = params;

    return this.client.listApplicationsByCall(callId, filters);
  }

  @Tool({
    name: 'assistance_list_student_applications',
    description: getAssistanceToolDescription(
      'assistance_list_student_applications',
    ),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      studentId: z.string().min(1).describe('Student identifier'),
      ...findApplicationsSchema.unwrap().shape,
    }),
  })
  async listStudentApplications(
    params: FindApplicationsDto & { studentId: string },
  ) {
    const { studentId, ...filters } = params;

    return this.client.listApplicationsByStudent(studentId, filters);
  }

  @Tool({
    name: 'assistance_get_application',
    description: getAssistanceToolDescription('assistance_get_application'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the application'),
    }),
  })
  async getApplication(params: { id: string }) {
    return this.client.getApplicationById(params.id);
  }

  @Tool({
    name: 'assistance_update_application_status',
    description: getAssistanceToolDescription(
      'assistance_update_application_status',
    ),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the application to update'),
      ...updateApplicationStatusSchema.shape,
    }),
  })
  async updateApplicationStatus(
    params: UpdateApplicationStatusDto & { id: string },
  ) {
    const { id, ...input } = params;

    return this.client.updateApplicationStatus(id, input);
  }
}
