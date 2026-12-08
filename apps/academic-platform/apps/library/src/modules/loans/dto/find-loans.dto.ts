import z from 'zod';
import { LoanStatus } from '../../../generated/prisma/index.js';

export const findLoansSchema = z
  .strictObject({
    userId: z.string().min(1),
    materialId: z.uuid(),
    status: z.enum(LoanStatus),
    campusId: z.string().min(1),
  })
  .partial()
  .optional();

export type FindLoansDto = z.infer<typeof findLoansSchema>;
