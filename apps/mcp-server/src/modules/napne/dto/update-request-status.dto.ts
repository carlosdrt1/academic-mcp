import z from 'zod';
import { RequestStatus } from '../types/request.types.js';

export const updateRequestStatusSchema = z.strictObject({
  status: z.enum(RequestStatus),
});

export type UpdateRequestStatusDto = z.infer<
  typeof updateRequestStatusSchema
>;
