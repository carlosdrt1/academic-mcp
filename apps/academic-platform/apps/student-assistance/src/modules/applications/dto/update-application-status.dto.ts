import z from 'zod';
import { ApplicationStatus } from '../../../generated/prisma/enums.js';

export const updateApplicationStatusSchema = z.object({
  status: z.enum(ApplicationStatus),
});

export type UpdateApplicationStatusDto = z.infer<
  typeof updateApplicationStatusSchema
>;
