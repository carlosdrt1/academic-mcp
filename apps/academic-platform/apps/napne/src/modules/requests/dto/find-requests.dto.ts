import z from 'zod';
import {
  RequestPriority,
  RequestStatus,
} from '../../../generated/prisma/enums.js';

export const findRequestsSchema = z
  .strictObject({
    status: z.enum(RequestStatus),
    priority: z.enum(RequestPriority),
    category: z.string().min(1),
    requesterId: z.string().min(1),
    technologyId: z.uuid(),
    campusId: z.string().min(1),
  })
  .partial()
  .optional();

export type FindRequestsDto = z.infer<typeof findRequestsSchema>;
