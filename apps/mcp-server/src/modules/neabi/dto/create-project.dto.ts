import z from 'zod';
import { ProjectStatus, ProjectType } from '../types/project.types.js';

export const createProjectSchema = z.strictObject({
  title: z.string().min(3),
  description: z.string().min(3),
  type: z.enum(ProjectType),
  status: z.enum(ProjectStatus).default(ProjectStatus.PLANNING),
  startDate: z.iso.date(),
  endDate: z.iso.date(),
});

export type CreateProjectDto = z.infer<typeof createProjectSchema>;
