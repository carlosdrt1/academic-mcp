import z from 'zod';
import { RequestStatus } from '../../../generated/prisma/enums.js';

export const updateRequestStatusSchema = z.strictObject({
  status: z.enum(RequestStatus),
});

export type UpdateRequestStatusDto = z.infer<
  typeof updateRequestStatusSchema
>;
