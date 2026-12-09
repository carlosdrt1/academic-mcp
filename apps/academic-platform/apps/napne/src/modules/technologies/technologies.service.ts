import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { CreateTechnologyDto } from './dto/create-technology.dto.js';
import { FindTechnologiesDto } from './dto/find-technologies.dto.js';
import { UpdateTechnologyDto } from './dto/update-technology.dto.js';

@Injectable()
export class TechnologiesService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateTechnologyDto) {
    const { availableQuantity, ...data } = dto;
    const quantity = data.quantity ?? 1;
    const available = availableQuantity ?? quantity;

    if (available > quantity) {
      throw new BadRequestException(
        'Available quantity cannot exceed total quantity',
      );
    }

    return this.prismaService.assistiveTechnology.create({
      data: {
        ...data,
        availableQuantity: available,
      },
    });
  }

  async findAll(dto: FindTechnologiesDto) {
    return this.prismaService.assistiveTechnology.findMany({
      where: {
        campusId: dto?.campusId,
        status: dto?.status,
        type: dto?.type,
        name: dto?.name
          ? { contains: dto.name, mode: 'insensitive' }
          : undefined,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const technology = await this.prismaService.assistiveTechnology.findUnique({
      where: { id },
    });

    if (!technology) {
      throw new NotFoundException('Assistive technology not found');
    }

    return technology;
  }

  async update(id: string, dto: UpdateTechnologyDto) {
    const technology = await this.findById(id);
    const nextQuantity = dto.quantity ?? technology.quantity;
    const nextAvailableQuantity =
      dto.availableQuantity ?? technology.availableQuantity;

    if (nextAvailableQuantity > nextQuantity) {
      throw new BadRequestException(
        'Available quantity cannot exceed total quantity',
      );
    }

    return this.prismaService.assistiveTechnology.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findById(id);

    const requestsCount = await this.prismaService.request.count({
      where: { technologyId: id },
    });

    if (requestsCount > 0) {
      throw new ConflictException(
        'Assistive technology cannot be removed because it has linked requests',
      );
    }

    await this.prismaService.assistiveTechnology.delete({ where: { id } });
  }
}
