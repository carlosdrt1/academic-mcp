import z from 'zod';

export const submitApplicationSchema = z.strictObject({
  studentId: z.string().min(1),
});

export type SubmitApplicationDto = z.infer<typeof submitApplicationSchema>;
