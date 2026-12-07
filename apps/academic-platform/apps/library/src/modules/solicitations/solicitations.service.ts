import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SolicitationStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../../database/prisma.service.js';
import { CreateSolicitationDto } from './dto/create-solicitation.dto.js';
import { FindSolicitationsDto } from './dto/find-solicitations.dto.js';
import { UpdateSolicitationDto } from './dto/update-solicitation.dto.js';

@Injectable()
export class SolicitationsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateSolicitationDto) {
    return this.prismaService.solicitation.create({
      data: dto,
    });
  }

  async findAll(dto: FindSolicitationsDto) {
    return this.prismaService.solicitation.findMany({
      where: {
        status: dto?.status,
        requestingSector: dto?.requestingSector
          ? { contains: dto.requestingSector, mode: 'insensitive' }
          : undefined,
        requesterId: dto?.requesterId,
        campusId: dto?.campusId,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const solicitation = await this.prismaService.solicitation.findUnique({
      where: { id },
    });

    if (!solicitation) {
      throw new NotFoundException('Solicitation not found');
    }

    return solicitation;
  }

  async update(id: string, dto: UpdateSolicitationDto) {
    await this.findById(id);

    return this.prismaService.solicitation.update({
      where: { id },
      data: dto,
    });
  }

  async updateStatus(id: string, status: SolicitationStatus) {
    const solicitation = await this.findById(id);

    const terminalStatuses: SolicitationStatus[] = [
      SolicitationStatus.FULFILLED,
      SolicitationStatus.REJECTED,
      SolicitationStatus.CANCELLED,
    ];

    if (terminalStatuses.includes(solicitation.status)) {
      throw new BadRequestException(
        'A solicitation in a final status cannot be changed',
      );
    }

    return this.prismaService.solicitation.update({
      where: { id },
      data: { status },
    });
  }
}
