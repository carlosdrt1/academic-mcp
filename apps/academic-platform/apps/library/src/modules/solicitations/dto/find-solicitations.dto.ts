import z from 'zod';
import { SolicitationStatus } from '../../../generated/prisma/enums.js';

export const findSolicitationsSchema = z
  .strictObject({
    status: z.enum(SolicitationStatus),
    requestingSector: z.string().min(1),
    requesterId: z.string().min(1),
    campusId: z.string().min(1),
  })
  .partial()
  .optional();

export type FindSolicitationsDto = z.infer<typeof findSolicitationsSchema>;
