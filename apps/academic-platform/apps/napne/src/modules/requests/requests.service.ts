import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { RequestStatus } from '../../generated/prisma/enums.js';
import { CreateRequestDto } from './dto/create-request.dto.js';
import { FindRequestsDto } from './dto/find-requests.dto.js';
import { CreateFollowUpDto } from './dto/create-follow-up.dto.js';

@Injectable()
export class RequestsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateRequestDto) {
    if (dto.technologyId) {
      const technology = await this.prismaService.assistiveTechnology.findUnique({
        where: { id: dto.technologyId },
      });

      if (!technology) {
        throw new NotFoundException('Assistive technology not found');
      }

      if (technology.campusId !== dto.campusId) {
        throw new BadRequestException(
          'Assistive technology does not belong to the informed campus',
        );
      }
    }

    return this.prismaService.request.create({
      data: dto,
      include: { technology: true },
    });
  }

  async findAll(dto: FindRequestsDto) {
    return this.prismaService.request.findMany({
      where: {
        campusId: dto?.campusId,
        status: dto?.status,
        priority: dto?.priority,
        category: dto?.category,
        requesterId: dto?.requesterId,
        technologyId: dto?.technologyId,
      },
      include: {
        technology: true,
        _count: { select: { followUps: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const request = await this.prismaService.request.findUnique({
      where: { id },
      include: {
        technology: true,
        followUps: { orderBy: { date: 'desc' } },
      },
    });

    if (!request) throw new NotFoundException('Request not found');

    return request;
  }

  async updateStatus(id: string, status: RequestStatus) {
    const request = await this.findById(id);

    const finalStatuses: RequestStatus[] = [
      RequestStatus.COMPLETED,
      RequestStatus.CANCELLED,
    ];

    if (finalStatuses.includes(request.status)) {
      throw new BadRequestException(
        'A request in a final status cannot be changed',
      );
    }

    return this.prismaService.request.update({
      where: { id },
      data: { status },
      include: { technology: true },
    });
  }

  async createFollowUp(requestId: string, dto: CreateFollowUpDto) {
    await this.findById(requestId);

    const { date, ...data } = dto;

    return this.prismaService.followUp.create({
      data: {
        ...data,
        date: date ? new Date(date) : undefined,
        requestId,
      },
    });
  }

  async findFollowUps(requestId: string) {
    await this.findById(requestId);

    return this.prismaService.followUp.findMany({
      where: { requestId },
      orderBy: { date: 'desc' },
    });
  }
}
