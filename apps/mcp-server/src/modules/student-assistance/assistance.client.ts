import {
  HttpClient,
  HttpResponseError,
  toHttpException,
} from '@nestjs/http-client';
import { FindAidCallsDto } from './dto/find-aid-call.dto.js';
import { AidCall } from './types/aid-call.types.js';
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAidCallDto } from './dto/create-aid-call.dto.js';
import { UpdateAidCallDto } from './dto/update-aid-call.dto.js';
import { SubmitApplicationDto } from './dto/submit-application.dto.js';
import { Application } from './types/application.types.js';
import { FindApplicationsDto } from './dto/find-applications.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';

@Injectable()
export class AssistanceApiClient {
  constructor(private readonly http: HttpClient) {}

  async listAidCalls(filters?: FindAidCallsDto): Promise<AidCall[]> {
    try {
      const { data } = await this.http.get<AidCall[]>('/aid-calls', {
        query: filters,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getAidCallById(id: string): Promise<AidCall> {
    try {
      const { data } = await this.http.get<AidCall>('/aid-calls/:id', {
        params: { id },
      });

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Aid call not found');
      }

      throw toHttpException(error);
    }
  }

  async createAidCall(input: CreateAidCallDto): Promise<AidCall> {
    try {
      const { data } = await this.http.post<AidCall>('/aid-calls', {
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async updateAidCall(id: string, input: UpdateAidCallDto): Promise<AidCall> {
    try {
      const { data } = await this.http.patch<AidCall>('/aid-calls/:id', {
        params: { id },
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async deleteAidCall(id: string): Promise<void> {
    try {
      await this.http.delete('/aid-calls/:id', { params: { id } });
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async submitApplication(
    callId: string,
    input: SubmitApplicationDto,
  ): Promise<Application> {
    try {
      const { data } = await this.http.post<Application>(
        '/aid-calls/:callId/applications',
        {
          params: { callId },
          json: input,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async listApplicationsByCall(
    callId: string,
    filters?: FindApplicationsDto,
  ): Promise<Application[]> {
    try {
      const { data } = await this.http.get<Application[]>(
        '/aid-calls/:callId/applications',
        {
          params: { callId },
          query: filters,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async listApplicationsByStudent(
    studentId: string,
    filters?: FindApplicationsDto,
  ): Promise<Application[]> {
    try {
      const { data } = await this.http.get<Application[]>(
        '/students/:studentId/applications',
        {
          params: { studentId },
          query: filters,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getApplicationById(id: string): Promise<Application> {
    try {
      const { data } = await this.http.get<Application>('/applications/:id', {
        params: { id },
      });

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Application not found');
      }

      throw toHttpException(error);
    }
  }

  async updateApplicationStatus(
    id: string,
    input: UpdateApplicationStatusDto,
  ): Promise<Application> {
    try {
      const { data } = await this.http.patch<Application>(
        '/applications/:id/status',
        {
          params: { id },
          json: input,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }
}
