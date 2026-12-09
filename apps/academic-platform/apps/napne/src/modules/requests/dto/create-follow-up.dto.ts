import z from 'zod';

export const createFollowUpSchema = z.strictObject({
  description: z.string().min(3),
  outcome: z.string().optional(),
  date: z.iso.datetime({ offset: true }).optional(),
  responsibleId: z.string().min(1).optional(),
  status: z.string().min(1).default('RECORDED'),
});

export type CreateFollowUpDto = z.infer<typeof createFollowUpSchema>;
