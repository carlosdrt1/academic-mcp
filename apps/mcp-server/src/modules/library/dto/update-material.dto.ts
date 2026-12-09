import z from 'zod';
import { createMaterialSchema } from './create-material.dto.js';

export const updateMaterialSchema = createMaterialSchema
  .omit({ availableQuantity: true })
  .partial();

export type UpdateMaterialDto = z.infer<typeof updateMaterialSchema>;
