import z from 'zod';
import { ApplicationStatus } from '../../../generated/prisma/enums.js';

export const findApplicationsSchema = z
  .strictObject({
    status: z.enum(ApplicationStatus),
  })
  .partial()
  .optional();

export type FindApplicationsDto = z.infer<typeof findApplicationsSchema>;
