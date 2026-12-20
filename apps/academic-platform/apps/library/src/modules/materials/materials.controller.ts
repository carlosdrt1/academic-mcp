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
import { MaterialsService } from './materials.service.js';
import {
  type CreateMaterialDto,
  createMaterialSchema,
} from './dto/create-material.dto.js';
import {
  type FindMaterialsDto,
  findMaterialsSchema,
} from './dto/find-materials.dto.js';
import {
  type UpdateMaterialDto,
  updateMaterialSchema,
} from './dto/update-material.dto.js';

@Controller('materials')
export class MaterialsController {
  constructor(private readonly materialsService: MaterialsService) {}

  @Get()
  async getMaterials(
    @Query({ schema: findMaterialsSchema }) query: FindMaterialsDto,
  ) {
    return this.materialsService.findAll(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.materialsService.findById(id);
  }

  @Post()
  async create(
    @Body({ schema: createMaterialSchema }) data: CreateMaterialDto,
  ) {
    return this.materialsService.create(data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body({ schema: updateMaterialSchema }) data: UpdateMaterialDto,
  ) {
    return this.materialsService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.materialsService.remove(id);
  }
}
