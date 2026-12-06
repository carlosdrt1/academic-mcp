import z from 'zod';
import { DescriptionType } from '../modules/common/types/descriptions.type.js';

export const configSchema = z.object({
  PORT: z.number().default(3000),
  DESCRIPTION_TYPE: z.enum(DescriptionType).default(DescriptionType.CONCISE),
  LIBRARY_API_URL: z.url(),
  NAPNE_API_URL: z.url(),
  NEABI_API_URL: z.url(),
  ASSISTANCE_API_URL: z.url(),
});
