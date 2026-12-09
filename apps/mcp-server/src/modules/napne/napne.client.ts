import { Injectable, NotFoundException } from '@nestjs/common';
import {
  HttpClient,
  HttpResponseError,
  toHttpException,
} from '@nestjs/http-client';
import { NapneTechnology } from './types/technology.types.js';
import {
  NapneFollowUp,
  NapneRequest,
  NapneRequestWithFollowUps,
} from './types/request.types.js';
import { CreateTechnologyDto } from './dto/create-technology.dto.js';
import { FindTechnologiesDto } from './dto/find-technologies.dto.js';
import { UpdateTechnologyDto } from './dto/update-technology.dto.js';
import { CreateRequestDto } from './dto/create-request.dto.js';
import { FindRequestsDto } from './dto/find-requests.dto.js';
import { UpdateRequestStatusDto } from './dto/update-request-status.dto.js';
import { CreateFollowUpDto } from './dto/create-follow-up.dto.js';

@Injectable()
export class NapneApiClient {
  constructor(private readonly http: HttpClient) {}

  async listTechnologies(
    filters?: FindTechnologiesDto,
  ): Promise<NapneTechnology[]> {
    try {
      const { data } = await this.http.get<NapneTechnology[]>(
        '/technologies',
        {
          query: filters,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getTechnologyById(id: string): Promise<NapneTechnology> {
    try {
      const { data } = await this.http.get<NapneTechnology>(
        '/technologies/:id',
        {
          params: { id },
        },
      );

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Assistive technology not found');
      }

      throw toHttpException(error);
    }
  }

  async createTechnology(
    input: CreateTechnologyDto,
  ): Promise<NapneTechnology> {
    try {
      const { data } = await this.http.post<NapneTechnology>(
        '/technologies',
        {
          json: input,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async updateTechnology(
    id: string,
    input: UpdateTechnologyDto,
  ): Promise<NapneTechnology> {
    try {
      const { data } = await this.http.patch<NapneTechnology>(
        '/technologies/:id',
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

  async deleteTechnology(id: string): Promise<void> {
    try {
      await this.http.delete('/technologies/:id', { params: { id } });
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async listRequests(filters?: FindRequestsDto): Promise<NapneRequest[]> {
    try {
      const { data } = await this.http.get<NapneRequest[]>('/requests', {
        query: filters,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getRequestById(id: string): Promise<NapneRequestWithFollowUps> {
    try {
      const { data } = await this.http.get<NapneRequestWithFollowUps>(
        '/requests/:id',
        {
          params: { id },
        },
      );

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Request not found');
      }

      throw toHttpException(error);
    }
  }

  async createRequest(input: CreateRequestDto): Promise<NapneRequest> {
    try {
      const { data } = await this.http.post<NapneRequest>('/requests', {
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async updateRequestStatus(
    id: string,
    input: UpdateRequestStatusDto,
  ): Promise<NapneRequest> {
    try {
      const { data } = await this.http.patch<NapneRequest>(
        '/requests/:id/status',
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

  async createFollowUp(
    requestId: string,
    input: CreateFollowUpDto,
  ): Promise<NapneFollowUp> {
    try {
      const { data } = await this.http.post<NapneFollowUp>(
        '/requests/:id/follow-ups',
        {
          params: { id: requestId },
          json: input,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async listFollowUps(requestId: string): Promise<NapneFollowUp[]> {
    try {
      const { data } = await this.http.get<NapneFollowUp[]>(
        '/requests/:id/follow-ups',
        {
          params: { id: requestId },
        },
      );

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Request not found');
      }

      throw toHttpException(error);
    }
  }
}
