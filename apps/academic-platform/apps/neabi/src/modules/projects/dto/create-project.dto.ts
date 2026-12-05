import z from 'zod';
import { ProjectType } from '../../../generated/prisma/enums.js';

export const createProjectSchema = z.strictObject({
  title: z.string().min(3),
  description: z.string().min(3),
  type: z.enum(ProjectType),
  startDate: z.iso.datetime({ offset: true }),
  endDate: z.iso.datetime({ offset: true }),
});

export type CreateProjectDto = z.infer<typeof createProjectSchema>;
