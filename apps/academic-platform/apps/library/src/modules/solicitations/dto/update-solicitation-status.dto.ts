import z from 'zod';
import { SolicitationStatus } from '../../../generated/prisma/index.js';

export const updateSolicitationStatusSchema = z.strictObject({
  status: z.enum(SolicitationStatus),
});

export type UpdateSolicitationStatusDto = z.infer<
  typeof updateSolicitationStatusSchema
>;
