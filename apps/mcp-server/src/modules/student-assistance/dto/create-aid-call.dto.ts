import z from 'zod';
import { CallStatus } from '../types/aid-call.types.js';

export const createAidCallFields = z.strictObject({
  title: z.string().min(3),
  modality: z.string().min(3),
  status: z.enum(CallStatus).default(CallStatus.OPEN),
  openAt: z.iso.date(),
  closesAt: z.iso.date(),
});

export const createAidCallSchema = createAidCallFields.refine(
  (data) => new Date(data.closesAt) > new Date(data.openAt),
  {
    message: 'closesAt must be after openAt',
    path: ['closesAt'],
  },
);

export type CreateAidCallDto = z.infer<typeof createAidCallSchema>;
