import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { CreateMaterialDto } from './dto/create-material.dto.js';
import { FindMaterialsDto } from './dto/find-materials.dto.js';
import { UpdateMaterialDto } from './dto/update-material.dto.js';

@Injectable()
export class MaterialsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateMaterialDto) {
    const { availableQuantity, ...data } = dto;

    return this.prismaService.material.create({
      data: {
        ...data,
        availableQuantity: availableQuantity ?? data.totalQuantity,
      },
    });
  }

  async findAll(dto: FindMaterialsDto) {
    return this.prismaService.material.findMany({
      where: {
        campusId: dto?.campusId,
        category: dto?.category,
        type: dto?.type,
        accessibleFormat: dto?.accessibleFormat,
        title: dto?.title
          ? { contains: dto.title, mode: 'insensitive' }
          : undefined,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const material = await this.prismaService.material.findUnique({
      where: { id },
    });

    if (!material) throw new NotFoundException('Material not found');

    return material;
  }

  async update(id: string, dto: UpdateMaterialDto) {
    await this.findById(id);

    return this.prismaService.material.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findById(id);

    const loansCount = await this.prismaService.loan.count({
      where: { materialId: id },
    });

    if (loansCount > 0) {
      throw new ConflictException(
        'Material cannot be removed because it has loan records',
      );
    }

    await this.prismaService.material.delete({ where: { id } });
  }
}
