import z from 'zod';
import { EventStatus } from '../types/event.types.js';

export const findEventsSchema = z
  .strictObject({
    title: z.string().min(3),
    location: z.string().min(3),
    status: z.enum(EventStatus),
    projectId: z.uuid(),
  })
  .partial()
  .optional();

export type FindEventsDto = z.infer<typeof findEventsSchema>;
