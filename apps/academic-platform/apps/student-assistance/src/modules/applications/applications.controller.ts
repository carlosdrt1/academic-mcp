import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApplicationsService } from './applications.service.js';
import {
  type SubmitApplicationDto,
  submitApplicationSchema,
} from './dto/submit-application.dto.js';
import {
  type FindApplicationsDto,
  findApplicationsSchema,
} from './dto/find-applications.dto.js';
import {
  type UpdateApplicationStatusDto,
  updateApplicationStatusSchema,
} from './dto/update-application-status.dto.js';

@Controller()
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post('aid-calls/:callId/applications')
  async submit(
    @Param('callId') callId: string,
    @Body({ schema: submitApplicationSchema }) data: SubmitApplicationDto,
  ) {
    return this.applicationsService.submit(callId, data);
  }

  @Get('aid-calls/:callId/applications')
  async listByCall(
    @Param('callId') callId: string,
    @Query({ schema: findApplicationsSchema }) query: FindApplicationsDto,
  ) {
    return this.applicationsService.findByCall(callId, query);
  }

  @Get('students/:studentId/applications')
  async listByStudent(
    @Param('studentId') studentId: string,
    @Query({ schema: findApplicationsSchema }) query: FindApplicationsDto,
  ) {
    return this.applicationsService.findByStudentId(studentId, query);
  }

  @Get('applications/:id')
  async getById(@Param('id') id: string) {
    return this.applicationsService.findById(id);
  }

  @Patch('applications/:id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body({ schema: updateApplicationStatusSchema })
    data: UpdateApplicationStatusDto,
  ) {
    return this.applicationsService.updateStatus(id, data);
  }
}
