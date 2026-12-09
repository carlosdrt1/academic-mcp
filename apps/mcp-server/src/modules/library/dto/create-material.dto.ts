import z from 'zod';

export const createMaterialSchema = z.strictObject({
  title: z.string().min(1),
  author: z.string().optional(),
  category: z.string().min(1),
  type: z.string().optional(),
  description: z.string().optional(),
  accessibleFormat: z.string().optional(),
  totalQuantity: z.number().int().positive().default(1),
  availableQuantity: z.number().int().nonnegative().optional(),
  campusId: z.string().min(1).default('acopiara'),
});

export type CreateMaterialDto = z.infer<typeof createMaterialSchema>;
