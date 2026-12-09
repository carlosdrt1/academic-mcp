import { Injectable, NotFoundException } from '@nestjs/common';
import {
  HttpClient,
  HttpResponseError,
  toHttpException,
} from '@nestjs/http-client';
import { LibraryMaterial } from './types/material.types.js';
import { LibraryLoan } from './types/loan.types.js';
import { LibrarySolicitation } from './types/solicitation.types.js';
import { CreateMaterialDto } from './dto/create-material.dto.js';
import { FindMaterialsDto } from './dto/find-materials.dto.js';
import { UpdateMaterialDto } from './dto/update-material.dto.js';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { FindLoansDto } from './dto/find-loans.dto.js';
import { CreateSolicitationDto } from './dto/create-solicitation.dto.js';
import { FindSolicitationsDto } from './dto/find-solicitations.dto.js';
import { UpdateSolicitationDto } from './dto/update-solicitation.dto.js';
import { UpdateSolicitationStatusDto } from './dto/update-solicitation-status.dto.js';

@Injectable()
export class LibraryApiClient {
  constructor(private readonly http: HttpClient) {}

  // Materials

  async listMaterials(filters?: FindMaterialsDto): Promise<LibraryMaterial[]> {
    try {
      const { data } = await this.http.get<LibraryMaterial[]>('/materials', {
        query: filters,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getMaterialById(id: string): Promise<LibraryMaterial> {
    try {
      const { data } = await this.http.get<LibraryMaterial>(
        '/materials/:id',
        {
          params: { id },
        },
      );

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Material not found');
      }

      throw toHttpException(error);
    }
  }

  async createMaterial(input: CreateMaterialDto): Promise<LibraryMaterial> {
    try {
      const { data } = await this.http.post<LibraryMaterial>('/materials', {
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async updateMaterial(
    id: string,
    input: UpdateMaterialDto,
  ): Promise<LibraryMaterial> {
    try {
      const { data } = await this.http.patch<LibraryMaterial>(
        '/materials/:id',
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

  async deleteMaterial(id: string): Promise<void> {
    try {
      await this.http.delete('/materials/:id', { params: { id } });
    } catch (error) {
      throw toHttpException(error);
    }
  }

  // Loans

  async listLoans(filters?: FindLoansDto): Promise<LibraryLoan[]> {
    try {
      const { data } = await this.http.get<LibraryLoan[]>('/loans', {
        query: filters,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getLoanById(id: string): Promise<LibraryLoan> {
    try {
      const { data } = await this.http.get<LibraryLoan>('/loans/:id', {
        params: { id },
      });

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Loan not found');
      }

      throw toHttpException(error);
    }
  }

  async createLoan(input: CreateLoanDto): Promise<LibraryLoan> {
    try {
      const { data } = await this.http.post<LibraryLoan>('/loans', {
        json: input,
      });

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async returnLoan(id: string): Promise<LibraryLoan> {
    try {
      const { data } = await this.http.patch<LibraryLoan>(
        '/loans/:id/return',
        {
          params: { id },
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async cancelLoan(id: string): Promise<LibraryLoan> {
    try {
      const { data } = await this.http.patch<LibraryLoan>(
        '/loans/:id/cancel',
        {
          params: { id },
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  // Solicitations

  async listSolicitations(
    filters?: FindSolicitationsDto,
  ): Promise<LibrarySolicitation[]> {
    try {
      const { data } = await this.http.get<LibrarySolicitation[]>(
        '/solicitations',
        {
          query: filters,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async getSolicitationById(id: string): Promise<LibrarySolicitation> {
    try {
      const { data } = await this.http.get<LibrarySolicitation>(
        '/solicitations/:id',
        {
          params: { id },
        },
      );

      return data;
    } catch (error) {
      if (error instanceof HttpResponseError && error.status === 404) {
        throw new NotFoundException('Solicitation not found');
      }

      throw toHttpException(error);
    }
  }

  async createSolicitation(
    input: CreateSolicitationDto,
  ): Promise<LibrarySolicitation> {
    try {
      const { data } = await this.http.post<LibrarySolicitation>(
        '/solicitations',
        {
          json: input,
        },
      );

      return data;
    } catch (error) {
      throw toHttpException(error);
    }
  }

  async updateSolicitation(
    id: string,
    input: UpdateSolicitationDto,
  ): Promise<LibrarySolicitation> {
    try {
      const { data } = await this.http.patch<LibrarySolicitation>(
        '/solicitations/:id',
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

  async updateSolicitationStatus(
    id: string,
    input: UpdateSolicitationStatusDto,
  ): Promise<LibrarySolicitation> {
    try {
      const { data } = await this.http.patch<LibrarySolicitation>(
        '/solicitations/:id/status',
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
