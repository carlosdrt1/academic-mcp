import z from 'zod';
import { ProjectStatus, ProjectType } from '../../../generated/prisma/enums.js';

export const createProjectSchema = z.strictObject({
  title: z.string().min(3),
  description: z.string().min(3),
  type: z.enum(ProjectType),
  status: z.enum(ProjectStatus).default('PLANNING'),
  startDate: z.iso.datetime({ offset: true }),
  endDate: z.iso.datetime({ offset: true }),
});

export type CreateProjectDto = z.infer<typeof createProjectSchema>;
