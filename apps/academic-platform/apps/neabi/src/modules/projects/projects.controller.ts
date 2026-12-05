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
import { ProjectsService } from './projects.service.js';
import {
  type FindProjectsDto,
  findProjectsSchema,
} from './dto/find-projects.dto.js';
import {
  type CreateProjectDto,
  createProjectSchema,
} from './dto/create-project.dto.js';
import {
  type UpdateprojectDto,
  updateProjectSchema,
} from './dto/update-project.dto.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  async getProjects(
    @Query({ schema: findProjectsSchema }) query: FindProjectsDto,
  ) {
    return this.projectsService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.projectsService.findById(id);
  }

  @Post()
  async create(@Body({ schema: createProjectSchema }) data: CreateProjectDto) {
    return this.projectsService.create(data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body({ schema: updateProjectSchema }) data: UpdateprojectDto,
  ) {
    return this.projectsService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.projectsService.remove(id);
  }
}
