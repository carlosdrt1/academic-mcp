import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import z from 'zod';
import {
  type FindLoansDto,
  findLoansSchema,
} from '../dto/find-loans.dto.js';
import {
  type CreateLoanDto,
  createLoanSchema,
} from '../dto/create-loan.dto.js';
import { LibraryApiClient } from '../library.client.js';
import { getLibraryToolDescription } from './descriptions.js';

@Injectable()
export class LoansTools {
  constructor(private readonly client: LibraryApiClient) {}

  @Tool({
    name: 'library_list_loans',
    description: getLibraryToolDescription('library_list_loans'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findLoansSchema,
  })
  async listLoans(params: FindLoansDto) {
    return this.client.listLoans(params);
  }

  @Tool({
    name: 'library_get_loan',
    description: getLibraryToolDescription('library_get_loan'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the loan'),
    }),
  })
  async getLoan(params: { id: string }) {
    return this.client.getLoanById(params.id);
  }

  @Tool({
    name: 'library_create_loan',
    description: getLibraryToolDescription('library_create_loan'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createLoanSchema,
  })
  async createLoan(params: CreateLoanDto) {
    return this.client.createLoan(params);
  }

  @Tool({
    name: 'library_return_loan',
    description: getLibraryToolDescription('library_return_loan'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the loan to return'),
    }),
  })
  async returnLoan(params: { id: string }) {
    return this.client.returnLoan(params.id);
  }

  @Tool({
    name: 'library_cancel_loan',
    description: getLibraryToolDescription('library_cancel_loan'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the loan to cancel'),
    }),
  })
  async cancelLoan(params: { id: string }) {
    return this.client.cancelLoan(params.id);
  }
}
