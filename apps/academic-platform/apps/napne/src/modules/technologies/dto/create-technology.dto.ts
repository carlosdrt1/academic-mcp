import z from 'zod';
import { TechnologyStatus } from '../../../generated/prisma/index.js';

export const createTechnologySchema = z.strictObject({
  name: z.string().min(1),
  description: z.string().min(1),
  type: z.string().min(1),
  quantity: z.number().int().positive().default(1),
  availableQuantity: z.number().int().nonnegative().optional(),
  status: z.enum(TechnologyStatus).default(TechnologyStatus.AVAILABLE),
  campusId: z.string().min(1).default('acopiara'),
});

export type CreateTechnologyDto = z.infer<typeof createTechnologySchema>;
