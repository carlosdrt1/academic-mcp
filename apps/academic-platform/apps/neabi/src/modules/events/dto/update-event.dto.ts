import z from 'zod';
import { createEventSchema } from './create-event.dto.js';

export const updateEventSchema = createEventSchema.partial();

export type UpdateEventdto = z.infer<typeof updateEventSchema>;
