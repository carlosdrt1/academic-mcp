import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { SolicitationsService } from './solicitations.service.js';
import {
  type CreateSolicitationDto,
  createSolicitationSchema,
} from './dto/create-solicitation.dto.js';
import {
  type FindSolicitationsDto,
  findSolicitationsSchema,
} from './dto/find-solicitations.dto.js';
import {
  type UpdateSolicitationDto,
  updateSolicitationSchema,
} from './dto/update-solicitation.dto.js';
import {
  type UpdateSolicitationStatusDto,
  updateSolicitationStatusSchema,
} from './dto/update-solicitation-status.dto.js';

@Controller('solicitations')
export class SolicitationsController {
  constructor(
    private readonly solicitationsService: SolicitationsService,
  ) {}

  @Get()
  async getSolicitations(
    @Query({ schema: findSolicitationsSchema }) query: FindSolicitationsDto,
  ) {
    return this.solicitationsService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.solicitationsService.findById(id);
  }

  @Post()
  async create(
    @Body({ schema: createSolicitationSchema }) data: CreateSolicitationDto,
  ) {
    return this.solicitationsService.create(data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body({ schema: updateSolicitationSchema }) data: UpdateSolicitationDto,
  ) {
    return this.solicitationsService.update(id, data);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body({ schema: updateSolicitationStatusSchema })
    data: UpdateSolicitationStatusDto,
  ) {
    return this.solicitationsService.updateStatus(id, data.status);
  }
}
