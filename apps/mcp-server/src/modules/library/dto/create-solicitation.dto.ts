import z from 'zod';

export const createSolicitationSchema = z.strictObject({
  title: z.string().min(3),
  description: z.string().min(3),
  requestingSector: z.string().min(1),
  requesterId: z.string().min(1).optional(),
});

export type CreateSolicitationDto = z.infer<typeof createSolicitationSchema>;
