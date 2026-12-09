import z from 'zod';

export const updateLoanStatusSchema = z.strictObject({
  reason: z.string().optional(),
});

export type UpdateLoanStatusDto = z.infer<typeof updateLoanStatusSchema>;
