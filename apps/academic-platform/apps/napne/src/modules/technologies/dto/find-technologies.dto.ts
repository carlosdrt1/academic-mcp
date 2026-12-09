import z from 'zod';
import { TechnologyStatus } from '../../../generated/prisma/index.js';

export const findTechnologiesSchema = z
  .strictObject({
    status: z.enum(TechnologyStatus),
    type: z.string().min(1),
    name: z.string().min(1),
    campusId: z.string().min(1),
  })
  .partial()
  .optional();

export type FindTechnologiesDto = z.infer<typeof findTechnologiesSchema>;
