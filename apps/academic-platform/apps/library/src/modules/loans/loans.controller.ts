import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { LoansService } from './loans.service.js';
import {
  type CreateLoanDto,
  createLoanSchema,
} from './dto/create-loan.dto.js';
import {
  type FindLoansDto,
  findLoansSchema,
} from './dto/find-loans.dto.js';

@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  async getLoans(@Query({ schema: findLoansSchema }) query: FindLoansDto) {
    return this.loansService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.loansService.findById(id);
  }

  @Post()
  async create(@Body({ schema: createLoanSchema }) data: CreateLoanDto) {
    return this.loansService.create(data);
  }

  @Patch(':id/return')
  @HttpCode(HttpStatus.OK)
  async returnLoan(@Param('id') id: string) {
    return this.loansService.returnLoan(id);
  }

  @Patch(':id/cancel')
  @HttpCode(HttpStatus.OK)
  async cancel(@Param('id') id: string) {
    return this.loansService.cancel(id);
  }
}
