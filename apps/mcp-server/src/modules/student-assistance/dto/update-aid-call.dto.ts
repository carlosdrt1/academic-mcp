import z from 'zod';
import { createAidCallFields } from './create-aid-call.dto.js';

export const updateAidCallSchema = createAidCallFields.partial();

export type UpdateAidCallDto = z.infer<typeof updateAidCallSchema>;
