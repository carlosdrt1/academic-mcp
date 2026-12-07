import z from 'zod';
import { ApplicationStatus } from '../types/application.types.js';

export const findApplicationsSchema = z
  .strictObject({
    status: z.enum(ApplicationStatus),
  })
  .partial()
  .optional();

export type FindApplicationsDto = z.infer<typeof findApplicationsSchema>;
