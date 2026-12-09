import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TechnologiesService } from './technologies.service.js';
import {
  type CreateTechnologyDto,
  createTechnologySchema,
} from './dto/create-technology.dto.js';
import {
  type FindTechnologiesDto,
  findTechnologiesSchema,
} from './dto/find-technologies.dto.js';
import {
  type UpdateTechnologyDto,
  updateTechnologySchema,
} from './dto/update-technology.dto.js';

@Controller('technologies')
export class TechnologiesController {
  constructor(private readonly technologiesService: TechnologiesService) {}

  @Get()
  async getTechnologies(
    @Query({ schema: findTechnologiesSchema }) query: FindTechnologiesDto,
  ) {
    return this.technologiesService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.technologiesService.findById(id);
  }

  @Post()
  async create(
    @Body({ schema: createTechnologySchema }) data: CreateTechnologyDto,
  ) {
    return this.technologiesService.create(data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body({ schema: updateTechnologySchema }) data: UpdateTechnologyDto,
  ) {
    return this.technologiesService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.technologiesService.remove(id);
  }
}
