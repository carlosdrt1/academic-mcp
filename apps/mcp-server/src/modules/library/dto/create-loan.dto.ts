import z from 'zod';

export const createLoanSchema = z.strictObject({
  userId: z.string().min(1),
  materialId: z.uuid(),
  dueDate: z.iso.date(),
});

export type CreateLoanDto = z.infer<typeof createLoanSchema>;
