import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3090),
  PGHOST: z.string().min(1).default('supabase-db'),
  PGPORT: z.coerce.number().int().default(5432),
  PGDATABASE: z.string().min(1).default('supabase'),
  PGUSER: z.string().min(1).default('postgres'),
  PGPASSWORD: z.string().min(1),
  PUBLIC_BASE_URL: z.string().url().default('https://tilepress.app/'),
  MAX_PAYLOAD_LEN: z.coerce.number().int().min(1024).default(22000000),
  RATE_LIMIT_PER_MIN: z.coerce.number().int().min(5).default(40)
});

export const config = envSchema.parse(process.env);
