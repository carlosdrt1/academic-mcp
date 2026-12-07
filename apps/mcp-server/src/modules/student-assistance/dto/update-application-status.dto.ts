import z from 'zod';
import { ApplicationStatus } from '../types/application.types.js';

export const updateApplicationStatusSchema = z.object({
  status: z.enum(ApplicationStatus),
});

export type UpdateApplicationStatusDto = z.infer<
  typeof updateApplicationStatusSchema
>;
