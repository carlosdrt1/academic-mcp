import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import z from 'zod';
import {
  type FindMaterialsDto,
  findMaterialsSchema,
} from '../dto/find-materials.dto.js';
import { LibraryApiClient } from '../library.client.js';
import { getLibraryToolDescription } from './descriptions.js';
import {
  type CreateMaterialDto,
  createMaterialSchema,
} from '../dto/create-material.dto.js';
import {
  type UpdateMaterialDto,
  updateMaterialSchema,
} from '../dto/update-material.dto.js';

@Injectable()
export class MaterialsTools {
  constructor(private readonly client: LibraryApiClient) {}

  @Tool({
    name: 'library_list_materials',
    description: getLibraryToolDescription('library_list_materials'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: findMaterialsSchema,
  })
  async listMaterials(params: FindMaterialsDto) {
    return this.client.listMaterials(params);
  }

  @Tool({
    name: 'library_get_material',
    description: getLibraryToolDescription('library_get_material'),
    annotations: {
      readOnlyHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the material'),
    }),
  })
  async getMaterial(params: { id: string }) {
    return this.client.getMaterialById(params.id);
  }

  @Tool({
    name: 'library_create_material',
    description: getLibraryToolDescription('library_create_material'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: createMaterialSchema,
  })
  async createMaterial(params: CreateMaterialDto) {
    return this.client.createMaterial(params);
  }

  @Tool({
    name: 'library_update_material',
    description: getLibraryToolDescription('library_update_material'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the material to update'),
      ...updateMaterialSchema.shape,
    }),
  })
  async updateMaterial(params: UpdateMaterialDto & { id: string }) {
    const { id, ...input } = params;

    return this.client.updateMaterial(id, input);
  }

  @Tool({
    name: 'library_delete_material',
    description: getLibraryToolDescription('library_delete_material'),
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
    },
    inputSchema: z.strictObject({
      id: z.uuid().describe('UUID of the material to delete'),
    }),
  })
  async deleteMaterial(params: { id: string }) {
    await this.client.deleteMaterial(params.id);

    return {
      success: true,
      message: 'Material successfully deleted',
      materialId: params.id,
    };
  }
}
