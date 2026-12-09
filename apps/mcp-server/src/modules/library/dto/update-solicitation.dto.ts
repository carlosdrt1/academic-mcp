import z from 'zod';
import { createSolicitationSchema } from './create-solicitation.dto.js';

export const updateSolicitationSchema = createSolicitationSchema
  .omit({ campusId: true })
  .partial();

export type UpdateSolicitationDto = z.infer<typeof updateSolicitationSchema>;
