import z from 'zod';
import { CallStatus } from '../../../generated/prisma/enums.js';

export const findAidCallsSchema = z
  .strictObject({
    title: z.string(),
    status: z.enum(CallStatus),
    modality: z.string(),
  })
  .partial()
  .optional();

export type FindAidCallsDto = z.infer<typeof findAidCallsSchema>;
