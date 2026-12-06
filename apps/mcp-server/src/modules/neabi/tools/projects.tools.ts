import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import {
  type FindProjectsDto,
  findProjectsSchema,
} from '../dto/find-projects.dto.js';
import { NeabiApiClient } from '../neabi.client.js';
import { getNeabiToolDescription } from './descriptions.js';
import z from 'zod';
import {
  type CreateProjectDto,
  createProjectSchema,
} from '../dto/create-project.dto.js';
import {
  type UpdateProjectDto,
  updateProjectSchema,
} from '../dto/update-project.dto.js';

@Injectable()
export class ProjectsTools {
  constructor(private readonly client: NeabiApiClient) {}

  @Tool({
    name: 'neabi_list_projects',
    description: getNeabiToolDescription('neabi_list_projects'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findProjectsSchema,
  })
  async listProjects(params: FindProjectsDto) {
    return this.client.listProjects(params);
  }

  @Tool({
    name: 'neabi_get_project',
    description: getNeabiToolDescription('neabi_get_project'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.object({
      id: z.uuid().describe('ID of the project'),
    }),
  })
  async getProject(params: { id: string }) {
    return this.client.getProjectById(params.id);
  }

  @Tool({
    name: 'neabi_create_project',
    description: getNeabiToolDescription('neabi_create_project'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createProjectSchema,
  })
  async createProject(params: CreateProjectDto) {
    return this.client.createProject(params);
  }

  @Tool({
    name: 'neabi_update_project',
    description: getNeabiToolDescription('neabi_update_project'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: updateProjectSchema,
  })
  async updateProject(params: UpdateProjectDto & { id: string }) {
    const { id, ...input } = params;

    return this.client.updateProject(id, input);
  }

  @Tool({
    name: 'neabi_delete_project',
    description: getNeabiToolDescription('neabi_delete_project'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
    },
    inputSchema: z.object({
      id: z.uuid().describe('ID of the project to delete'),
    }),
  })
  async deleteProject(params: { id: string }) {
    await this.client.deleteProject(params.id);

    return {
      success: true,
      message: 'Project successfully deleted',
      projectId: params.id,
    };
  }
}
