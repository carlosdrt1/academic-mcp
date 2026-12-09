import z from 'zod';
import { RequestPriority } from '../../../generated/prisma/enums.js';

export const createRequestSchema = z.strictObject({
  title: z.string().min(3),
  description: z.string().min(3),
  category: z.string().min(1),
  priority: z.enum(RequestPriority).default(RequestPriority.MEDIUM),
  campusId: z.string().min(1).default('acopiara'),
  requesterId: z.string().min(1).optional(),
  technologyId: z.uuid().optional(),
});

export type CreateRequestDto = z.infer<typeof createRequestSchema>;
