import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { RequestsService } from './requests.service.js';
import {
  type CreateRequestDto,
  createRequestSchema,
} from './dto/create-request.dto.js';
import {
  type FindRequestsDto,
  findRequestsSchema,
} from './dto/find-requests.dto.js';
import {
  type UpdateRequestStatusDto,
  updateRequestStatusSchema,
} from './dto/update-request-status.dto.js';
import {
  type CreateFollowUpDto,
  createFollowUpSchema,
} from './dto/create-follow-up.dto.js';

@Controller('requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Get()
  async getRequests(
    @Query({ schema: findRequestsSchema }) query: FindRequestsDto,
  ) {
    return this.requestsService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.requestsService.findById(id);
  }

  @Post()
  async create(@Body({ schema: createRequestSchema }) data: CreateRequestDto) {
    return this.requestsService.create(data);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body({ schema: updateRequestStatusSchema }) data: UpdateRequestStatusDto,
  ) {
    return this.requestsService.updateStatus(id, data.status);
  }

  @Post(':id/follow-ups')
  async createFollowUp(
    @Param('id') id: string,
    @Body({ schema: createFollowUpSchema }) data: CreateFollowUpDto,
  ) {
    return this.requestsService.createFollowUp(id, data);
  }

  @Get(':id/follow-ups')
  async getFollowUps(@Param('id') id: string) {
    return this.requestsService.findFollowUps(id);
  }
}
