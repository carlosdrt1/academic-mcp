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
import { AidCallsService } from './aid-calls.service.js';
import {
  type FindAidCallsDto,
  findAidCallsSchema,
} from './dto/find-aid-call.dto.js';
import {
  type CreateAidCallDto,
  createAidCallSchema,
} from './dto/create-aid-call.dto.js';
import {
  type UpdateAidCallDto,
  updateAidCallSchema,
} from './dto/update-aid-call.dto.js';

@Controller('aid-calls')
export class AidCallsController {
  constructor(private readonly aidCallsService: AidCallsService) {}

  @Get()
  async getAidCalls(
    @Query({ schema: findAidCallsSchema }) query: FindAidCallsDto,
  ) {
    return this.aidCallsService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.aidCallsService.findById(id);
  }

  @Post()
  async create(@Body({ schema: createAidCallSchema }) data: CreateAidCallDto) {
    return this.aidCallsService.create(data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body({ schema: updateAidCallSchema }) data: UpdateAidCallDto,
  ) {
    return this.aidCallsService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.aidCallsService.remove(id);
  }
}
