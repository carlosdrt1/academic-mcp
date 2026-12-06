import z from 'zod';
import { ProjectStatus, ProjectType } from '../types/project.types.js';

export const findProjectsSchema = z
  .strictObject({
    title: z.string(),
    status: z.enum(ProjectStatus),
    type: z.enum(ProjectType),
  })
  .partial()
  .optional();

export type FindProjectsDto = z.infer<typeof findProjectsSchema>;
