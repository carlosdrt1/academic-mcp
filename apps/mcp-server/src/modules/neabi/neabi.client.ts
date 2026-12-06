import { Injectable, NotFoundException } from '@nestjs/common';
import {
  HttpClient,
  HttpResponseError,
  toHttpException,
} from '@nestjs/http-client';
import {
  NeabiProject,
  ProjectStatus,
  ProjectType,
} from './types/project.types.js';
import { NeabiEvent } from './types/event.types.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';
import { FindEventsDto } from './dto/find-events.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { CreateEventDto } from './dto/create-event.dto.js';

@Injectable()
export class NeabiApiClient {
  constructor(private readonly http: HttpClient) {}

  async listProjects(filters?: {
    title?: string;
    status?: ProjectStatus;
    type?: ProjectType;
  }): Promise<NeabiProject[]> {
    try {
      const { data } = await this.http.get<NeabiProject[]>('/projects', {
        query: filters,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getProjectById(
    id: string,
  ): Promise<NeabiProject & { events: NeabiEvent[] }> {
    try {
      const { data } = await this.http.get<
        NeabiProject & { events: NeabiEvent[] }
      >('/projects/:id', {
        params: { id },
      });

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Project not found');
      }

      throw toHttpException(error);
    }
  }

  async createProject(input: CreateProjectDto) {
    try {
      const { data } = await this.http.post<NeabiProject>('/projects', {
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async updateProject(id: string, input: UpdateProjectDto) {
    try {
      const { data } = await this.http.patch<NeabiProject>('/projects/:id', {
        params: { id },
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async deleteProject(id: string) {
    try {
      await this.http.delete('/projects/:id', { params: { id } });
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async listEvents(filters: FindEventsDto) {
    try {
      const { data } = await this.http.get<NeabiEvent[]>('/events', {
        query: filters,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getEventById(id: string) {
    try {
      const { data } = await this.http.get<NeabiEvent>('/events/:id', {
        params: { id },
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async createEvent(input: CreateEventDto) {
    try {
      const { data } = await this.http.post<NeabiEvent>('/events', {
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async updateEvent(id: string, input: UpdateEventDto) {
    try {
      const { data } = await this.http.patch<NeabiEvent>('/events/:id', {
        params: { id },
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async deleteEvent(id: string) {
    try {
      await this.http.delete('/events/:id', { params: { id } });
    } catch (error) {
      throw toHttpException(error);
    }
  }
}
