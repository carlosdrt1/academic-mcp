import z from 'zod';
import { createTechnologySchema } from './create-technology.dto.js';

export const updateTechnologySchema = createTechnologySchema
  .omit({ campusId: true })
  .partial();

export type UpdateTechnologyDto = z.infer<typeof updateTechnologySchema>;
