import z from 'zod';
import { EventStatus } from '../../../generated/prisma/enums.js';

export const createEventSchema = z.strictObject({
  projectId: z.uuid().optional(),
  title: z.string().min(3),
  description: z.string().min(3),
  location: z.string().min(3),
  status: z.enum(EventStatus).default('PLANNED'),
  startDate: z.iso.datetime({ offset: true }),
  endDate: z.iso.datetime({ offset: true }),
});

export type CreateEventDto = z.infer<typeof createEventSchema>;
