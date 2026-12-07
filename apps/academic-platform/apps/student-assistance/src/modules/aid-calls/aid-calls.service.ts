import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { CreateAidCallDto } from './dto/create-aid-call.dto.js';
import { FindAidCallsDto } from './dto/find-aid-call.dto.js';
import { UpdateAidCallDto } from './dto/update-aid-call.dto.js';

@Injectable()
export class AidCallsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateAidCallDto) {
    return this.prismaService.aidCall.create({
      data: {
        ...dto,
        openAt: new Date(dto.openAt),
        closesAt: new Date(dto.closesAt),
      },
    });
  }

  async findAll(dto: FindAidCallsDto) {
    return this.prismaService.aidCall.findMany({
      where: {
        status: dto?.status,
        modality: dto?.modality,
        title: dto?.title
          ? { contains: dto.title, mode: 'insensitive' }
          : undefined,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const aidCall = await this.prismaService.aidCall.findUnique({
      where: { id },
      include: { _count: { select: { applications: true } } },
    });

    if (!aidCall) throw new NotFoundException('Aid call not found');

    return aidCall;
  }

  async update(id: string, dto: UpdateAidCallDto) {
    const current = await this.findById(id);

    const openAt = dto.openAt ? new Date(dto.openAt) : current.openAt;
    const closesAt = dto.closesAt ? new Date(dto.closesAt) : current.closesAt;

    if (closesAt <= openAt) {
      throw new BadRequestException('closesAt must be after openAt');
    }

    return this.prismaService.aidCall.update({
      where: { id },
      data: {
        ...dto,
        openAt: dto.openAt ? new Date(dto.openAt) : undefined,
        closesAt: dto.closesAt ? new Date(dto.closesAt) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findById(id);
    await this.prismaService.aidCall.delete({ where: { id } });
  }
}
