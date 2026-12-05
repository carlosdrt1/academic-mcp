import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { FindProjectsDto } from './dto/find-projects.dto.js';
import { UpdateprojectDto } from './dto/update-project.dto.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateProjectDto) {
    return this.prismaService.project.create({
      data: {
        ...dto,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
      },
    });
  }

  async findAll(dto: FindProjectsDto) {
    return this.prismaService.project.findMany({
      where: {
        status: dto?.status,
        type: dto?.type,
        title: dto?.title
          ? {
              contains: dto?.title,
              mode: 'insensitive',
            }
          : undefined,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: string) {
    const project = await this.prismaService.project.findUnique({
      where: { id },
      include: { events: true },
    });

    if (!project) throw new NotFoundException('Project not found');

    return project;
  }

  async update(id: string, dto: UpdateprojectDto) {
    await this.findById(id);

    return this.prismaService.project.update({
      where: { id },
      data: {
        ...dto,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findById(id);
    await this.prismaService.project.delete({ where: { id } });
  }
}
