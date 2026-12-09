import z from 'zod';

export const findMaterialsSchema = z
  .strictObject({
    title: z.string().min(1),
    category: z.string().min(1),
    type: z.string().min(1),
    accessibleFormat: z.string().min(1),
    campusId: z.string().min(1),
  })
  .partial()
  .optional();

export type FindMaterialsDto = z.infer<typeof findMaterialsSchema>;
